import { useState } from 'react'
import { CatalogLibrary, CatalogPage } from '@kolkrabbi/kol-shell'

/* A catalog's Library list (kol-fxr's Library, plan-2026-12-09-fxr-forks-home 3.13): every word and file is the host's */
const TABS = [{ id: 'editor', label: 'EDITOR' }, { id: 'labs', label: 'LABS' }, { id: 'morph', label: 'MORPH' }]
const FILES = ['Circle morph', 'Circle morph ember', 'Square ↔ circle', 'Star morph', 'Heptagram', 'Blob'].map((name, i) => ({
  id: String(i), name, group: i < 3 ? 'Simple' : 'Pattern', modified: Date.parse('2026-10-19'), size: `${550 + i} B`,
}))
export default function CatalogLibraryPreview() {
  const [tab, setTab] = useState('labs')
  const [filters, setFilters] = useState(false)
  const [query, setQuery] = useState('')
  const [view, setView] = useState('grid')
  const [picked, setPicked] = useState([])
  const q = query.trim().toLowerCase()
  const files = FILES.filter((f) => (!picked.length || picked.includes(f.group)) && (!q || f.name.toLowerCase().includes(q)))
  return (
    <div className="flex h-[640px] flex-col overflow-hidden">
      <CatalogPage browser>
        <CatalogLibrary title="Library" subtitle="Everything the app ships with, by chrome."
          tabs={TABS} tab={tab} onTab={setTab} label="All Labs"
          filters={filters} onFilters={setFilters} query={query} onQuery={setQuery}
          count={filters && `${files.length} of ${FILES.length}`} view={view} onView={setView}
          groups={{ label: 'Group', options: ['Simple', 'Pattern'], selected: picked, onToggle: (g) => setPicked((p) => (p.includes(g) ? p.filter((x) => x !== g) : [...p, g])) }}
          cards={files} list={<p className="px-8 text-oq-64">The host's list.</p>} />
      </CatalogPage>
    </div>
  )
}
