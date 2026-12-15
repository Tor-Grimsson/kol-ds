import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import TakeoverMenu from './TakeoverMenu.jsx'

/**
 * Navbar — ONE top bar, one structure, every route and every breakpoint.
 *
 * Wordmark left; tools slot, theme toggle and menu button right. All nav lives
 * behind the menu button, so there is no desktop link row and no mega-dropdown
 * (2026-08-12: the site was serving four different top bars — a link row, a
 * work-only 8-column grid with no links at all, the workshop shell header, and
 * nothing on four orphan routes).
 *
 * The tools slot is opt-in per route via TOOLS_ROUTES — page-local controls sit
 * next to the theme toggle instead of replacing the navigation.
 */

const tokens = {
  surface: 'var(--kol-surface-primary)',
  onSurface: 'var(--kol-surface-on-primary)'
}

const MenuBars = ({ open }) => (
  <>
    <span
      className="block h-0.5 w-8 transition-all duration-300"
      style={{
        backgroundColor: tokens.onSurface,
        transform: open ? 'translateY(8px) rotate(45deg)' : 'none',
      }}
    />
    <span
      className="block h-0.5 w-8 transition-all duration-300"
      style={{
        backgroundColor: tokens.onSurface,
        opacity: open ? 0 : 1,
      }}
    />
    <span
      className="block h-0.5 w-8 transition-all duration-300"
      style={{
        backgroundColor: tokens.onSurface,
        transform: open ? 'translateY(-8px) rotate(-45deg)' : 'none',
      }}
    />
  </>
)

const Navbar = ({ wordmark, logomark, name, navItems, takeover, tools }) => {
  const TOOLS_ROUTES = tools?.routes ?? []
  const location = useLocation()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [isVisible, setIsVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)

  const showTools = TOOLS_ROUTES.some(
    (route) => location.pathname === route || location.pathname.startsWith(`${route}/`)
  )

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      const viewportMiddle = window.innerHeight / 2

      if (currentScrollY < viewportMiddle) {
        setIsVisible(true)
      } else if (currentScrollY > lastScrollY && currentScrollY > viewportMiddle) {
        setIsVisible(false)
      } else if (currentScrollY < lastScrollY) {
        setIsVisible(true)
      }

      setLastScrollY(currentScrollY)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [lastScrollY])

  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [location])

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => !prev)
  }

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{
          transition: 'transform 300ms ease-in-out, opacity 300ms ease',
          backgroundColor: isMobileMenuOpen ? 'transparent' : 'var(--kol-surface-primary)',
          opacity: isVisible || isHovered || isMobileMenuOpen ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(-100%)',
          color: tokens.onSurface
        }}
      >
        <div className="w-full px-4 py-4 md:px-6 lg:px-8">
          <div className="flex items-center justify-between lg:grid lg:grid-cols-8 lg:gap-0">
            <Link
              to="/"
              className={`mt-[2px] flex items-center transition-opacity hover:opacity-80 lg:col-start-1 ${isMobileMenuOpen ? 'invisible' : ''}`}
              style={{ color: 'inherit' }}
            >
              <span className="inline-flex [&>svg]:h-6 [&>svg]:w-auto" role="img" aria-label={`${name ?? ''} wordmark`.trim()} dangerouslySetInnerHTML={{ __html: wordmark ?? '' }} />
            </Link>

            {showTools && !isMobileMenuOpen && (
              <div className="lg:col-start-7 lg:flex lg:justify-end">
                {tools.node}
              </div>
            )}

            <div className="flex items-center lg:col-start-8 lg:justify-end">
              <button
                className="z-50 w-9 h-9 flex flex-col items-center justify-center gap-1.5"
                onClick={toggleMobileMenu}
                aria-label="Toggle menu"
                aria-expanded={isMobileMenuOpen}
              >
                <MenuBars open={isMobileMenuOpen} />
              </button>
            </div>
          </div>
        </div>
      </header>

      <TakeoverMenu open={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} logomark={logomark} name={name} navItems={navItems} {...takeover} />

    </>
  )
}

export default Navbar
