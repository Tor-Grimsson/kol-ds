/* record's /demo-4 routes, the shelf now at /library behind record's /library front page at the root (2026-11-27);
   /demo-3's mockups under /mockups (kol-website apps/record/src/App.jsx) */
import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import FolioLibrary from './FolioLibrary'
import FolioReader from './FolioReader'
import FolioArticle from './FolioArticle'
import FolioIdentity from './FolioIdentity'
import FolioShelf from './FolioShelf'
import FolioDocument from './FolioDocument'
import FolioWrite from './FolioWrite'
import LibraryFront from './LibraryFront'
import { Frame, Masthead, SearchOverlay, useSearchKey } from './Chrome'

/* the front under Folio's masthead, as record drew it under its shell: one screen, the masthead's shelves lead in */
function FolioFront() {
  const [searching, setSearching] = useState(false)
  useSearchKey(setSearching)
  return (
    <Frame>
      <Masthead shelf="front" onSearch={() => setSearching(true)} />
      <SearchOverlay open={searching} onClose={() => setSearching(false)} />
      <div className="h-[calc(100dvh-88px)]"><LibraryFront /></div>
    </Frame>
  )
}

export default function FolioRoutes() {
  return (
    <Routes>
      <Route path="/mockups" element={<FolioLibrary />} />
      <Route path="/mockups/reader" element={<FolioReader />} />
      <Route path="/mockups/article" element={<FolioArticle />} />
      <Route path="/mockups/identity" element={<FolioIdentity />} />
      <Route path="/" element={<FolioFront />} />
      <Route path="/library" element={<FolioShelf />} />
      <Route path="/new" element={<FolioWrite />} />
      <Route path="/edit/:collection/*" element={<FolioWrite />} />
      <Route path="/:collection/*" element={<FolioDocument />} />
    </Routes>
  )
}
