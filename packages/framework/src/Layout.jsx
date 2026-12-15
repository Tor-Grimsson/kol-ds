import { Link, Outlet, useLocation } from 'react-router-dom'
import ScrollToTop from './ScrollToTop.jsx'
import { ExitPreview } from '@kolkrabbi/kol-component'

const clientSurfacePatterns = [/^\/site/]

export default function Layout() {
  const { pathname } = useLocation()
  const isClientSiteRoute = clientSurfacePatterns.some((re) => re.test(pathname))

  return (
    <div className="min-h-dvh flex flex-col">
      <ScrollToTop />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-modal focus:rounded focus:px-4 focus:py-2 bg-surface-inverse kol-mono-14"
      >
        Skip to content
      </a>
      <main id="main" className="flex-1 min-w-0">
        <Outlet />
      </main>
      {isClientSiteRoute && <ExitPreview linkComponent={Link} />}
    </div>
  )
}
