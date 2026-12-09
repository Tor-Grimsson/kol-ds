/* folio's routes: the library at /, a document at /<collection>/<id>, the writer at /new and /edit, the WATERCOOLER
   landing at /landing (plan-2026-12-06-folio-in-kolbox; the /mockups screens retired in W5.2) */
import { isValidElement, useState } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import FolioShelf from './FolioShelf.jsx'
import FolioDocument from './FolioDocument.jsx'
import FolioWrite from './FolioWrite.jsx'
import LibraryFront from './LibraryFront.jsx'
import { Frame, SearchOverlay, useSearchKey } from './Chrome.jsx'
import FolioBrowser from './Browser.jsx'
import { features } from './features.js'

/* a feature's page: Folio's browser, its place lit, the feature's own content (features.js) */
function FeaturePage({ feature: f }) {
  const El = f.element
  return <FolioBrowser place={f.id} crumbs={[f.label]}>{isValidElement(El) ? El : <El />}</FolioBrowser>
}

/* the WATERCOOLER landing, one screen, no masthead (W5.1): folio's own landing, its way in is the library at / */
function FolioFront() {
  const [searching, setSearching] = useState(false)
  useSearchKey(setSearching)
  return (
    <Frame>
      <SearchOverlay open={searching} onClose={() => setSearching(false)} />
      <div className="h-dvh"><LibraryFront /></div>
    </Frame>
  )
}

function ToRoot() {
  const { search } = useLocation()
  return <Navigate to={{ pathname: '/', search }} replace />
}

export default function FolioRoutes() {
  return (
    <Routes>
      <Route path="/" element={<FolioShelf />} />
      {/* the WATERCOOLER one-screen landing, held as a variant (plan-2026-12-06-folio-home W2) */}
      <Route path="/landing" element={<FolioFront />} />
      {/* the library is / since plan-2026-12-06-folio-in-kolbox W2; old links keep their shelf */}
      <Route path="/library" element={<ToRoot />} />
      {features().map((f) => <Route key={f.id} path={`${f.path}/*`} element={<FeaturePage feature={f} />} />)}
      <Route path="/new" element={<FolioWrite />} />
      <Route path="/edit/:collection/*" element={<FolioWrite />} />
      <Route path="/:collection/*" element={<FolioDocument />} />
    </Routes>
  )
}
