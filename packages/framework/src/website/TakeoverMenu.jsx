import { useEffect, useRef } from 'react'
import { Link, NavLink } from 'react-router-dom'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { Divider } from '@kolkrabbi/kol-component'
import ThemeToggle from '../ThemeToggle.jsx'

gsap.registerPlugin(useGSAP)

/**
 * TakeoverMenu — The site's full-screen navigation menu. the site's ONE navigation surface, extracted from Navbar so
 * other chromes (workshop) can mount the same menu without carrying the top
 * bar. Full-bleed opaque takeover (ref. roscoproduction.com): big logomark
 * top-left, studio block + instagram + theme toggle bottom-left, the seven
 * nav links bottom-right.
 *
 * Controlled: `open` drives the GSAP in/out (the panel stays mounted so the
 * close tween can play; autoAlpha keeps it click-dead when closed), `onClose`
 * fires on Escape and on any link click. The trigger button stays with the
 * caller — Navbar's hamburger, workshop's floating +.
 */

export default function TakeoverMenu({ open, onClose, logomark, name, navItems = [], lines = [], blurb, social }) {
  const menuRef = useRef(null)

  useGSAP(() => {
    if (open) {
      gsap.to(menuRef.current, { autoAlpha: 1, duration: 0.18, ease: 'power2.out', overwrite: 'auto' })
      gsap.fromTo(
        '[data-menu-item]',
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.3, ease: 'power3.out', stagger: 0.025, overwrite: 'auto' }
      )
    } else {
      gsap.to(menuRef.current, { autoAlpha: 0, duration: 0.18, ease: 'power2.in', overwrite: 'auto' })
    }
  }, { dependencies: [open], scope: menuRef })

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    const prevBody = document.body.style.overflow
    const prevHtml = document.documentElement.style.overflow
    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevBody
      document.documentElement.style.overflow = prevHtml
    }
  }, [open])

  return (
    <div
      ref={menuRef}
      className="fixed inset-0 z-40 bg-surface-secondary shadow-[0_0_0_120px_var(--kol-surface-secondary)] flex flex-col justify-between gap-8 overflow-y-auto px-4 md:px-6 lg:px-8 pt-8 pb-8 md:pb-12"
      style={{ visibility: 'hidden', opacity: 0 }}
      aria-hidden={!open}
    >
      <Link to="/" onClick={onClose} className="inline-flex w-fit" aria-label={`${name ?? ''} home`.trim()}>
        <span className="inline-flex h-24 md:h-56 lg:h-72 [&>svg]:h-full [&>svg]:w-auto" role="img" aria-label={name} dangerouslySetInnerHTML={{ __html: logomark ?? '' }} />
      </Link>

      <div className="flex flex-row items-end justify-between gap-8">
        <div className="flex flex-col items-start gap-6" data-menu-item>
          {lines.length > 0 && <p className="hidden md:block kol-sans-heading-02 font-medium max-w-[520px]">
            {lines.map((l) => <span key={l} className="block">{l}</span>)}
          </p>}
          {blurb && <p className="hidden md:block kol-mono-16 max-w-[520px]">
            {blurb}
          </p>}
          {(lines.length > 0 || blurb) && <Divider className="hidden md:block w-full max-w-[520px]" />}
          <div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:gap-8">
            {social && <a
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="kol-mono-14 inline-flex items-center gap-3"
            >
              {social.icon && <IconLoader name={social.icon} size={16} />}
              <span className="kol-link-underline [--kol-link-underline-size:1px] pb-0.5">{social.label}</span>
            </a>}
            <ThemeToggle variant="flush" />
          </div>
        </div>

        <nav aria-label="Primary" className="flex flex-col items-end gap-3 md:gap-4 text-right shrink-0">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className="kol-sans-heading-01 kol-link-underline [--kol-link-underline-size:4px]"
              data-menu-item
              onClick={onClose}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </div>
  )
}
