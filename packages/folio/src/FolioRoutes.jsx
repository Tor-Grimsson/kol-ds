import { isValidElement, lazy, Suspense, useLayoutEffect, useRef } from 'react'
import { Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom'
import FolioShelf from './FolioShelf.jsx'
import FolioDocument from './FolioDocument.jsx'
import FolioWrite from './FolioWrite.jsx'
import LibraryFront from './LibraryFront.jsx'
import FolioLibrary from './FolioLibrary.jsx'
import { Frame } from './Chrome.jsx'
import FolioBrowser from './Browser.jsx'
import { FolioHomePhone, FolioPlacePhone } from './FolioPhone.jsx'
import { hasHero, routedPlaces, trailOf } from './features.js'
import Shell, { useIsDocument, useNarrow } from './Shell.jsx'

const Sheet = lazy(() => import('./FolioSheet.jsx'))

function PlacePage({ place: p }) {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const trail = trailOf(pathname)
  const scroller = useRef(null)
  useLayoutEffect(() => { scroller.current?.scrollTo(0, 0) }, [pathname])
  const narrow = useNarrow()
  const El = p.element
  const page = isValidElement(El) ? El : <El />
  if (p.frame === false) return <div className="h-dvh overflow-hidden" data-folio-browser>{page}</div>
  if (narrow) return <FolioPlacePhone place={p} trail={trail}>{page}</FolioPlacePhone>
  return (
    <FolioBrowser crumbs={trail.map((t, i) => (i < trail.length - 1 && t.element ? { label: t.label, onPress: () => navigate(t.path) } : t.label))}>
      <div ref={scroller} className="flex min-h-0 flex-1 flex-col overflow-y-auto" data-folio-page>
        {page}
      </div>
    </FolioBrowser>
  )
}

function FolioFront() {
  return (
    <Frame>
      <div className="h-dvh"><LibraryFront /></div>
    </Frame>
  )
}

function Home() {
  const { search } = useLocation()
  const narrow = useNarrow()
  if (search) return <FolioShelf />
  if (narrow) return <FolioHomePhone />
  return (
    <FolioBrowser place="all" bar={false}>
      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto" data-folio-page>
        <FolioLibrary />
      </div>
    </FolioBrowser>
  )
}

function ToRoot() {
  const { search } = useLocation()
  return <Navigate to={{ pathname: '/', search }} replace />
}

function ToWorkbox() {
  const { pathname, search } = useLocation()
  return <Navigate to={{ pathname: pathname.replace(/^\/dashboard/, '/workbox'), search }} replace />
}

export default function FolioRoutes() {
  const places = useIsDocument() ? [] : routedPlaces()
  return (
    <Routes>
      {places.some((p) => p.id === 'resume') && <Route path="/sheet/*" element={<Suspense fallback={null}><Sheet /></Suspense>} />}
      <Route element={<Shell />}>
        <Route path="/" element={<Home />} />
        <Route path="/landing" element={hasHero() ? <FolioFront /> : <ToRoot />} />
        <Route path="/library" element={<ToRoot />} />
        {places.map((p) => <Route key={p.path} path={`${p.path}/*`} element={<PlacePage place={p} />} />)}
        {places.some((p) => p.id === 'workbox') && !places.some((p) => p.path === '/dashboard') && <Route path="/dashboard/*" element={<ToWorkbox />} />}
        <Route path="/new" element={<FolioWrite />} />
        <Route path="/edit/:collection/*" element={<FolioWrite />} />
        <Route path="/:collection/*" element={<FolioDocument />} />
      </Route>
    </Routes>
  )
}
