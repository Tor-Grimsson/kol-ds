import { HomeRail, useSearch } from '@kolkrabbi/kol-component'
import { createSearch } from '@kolkrabbi/kol-search'
import { CatalogPage, CatalogSearch } from '@kolkrabbi/kol-shell'

export const frame = 720

const FILES = ['Harbour notes', 'Harbour map', 'Flow study', 'Type specimen', 'Pattern tile', 'Launch card'].map((title, i) => ({
  id: String(i), title, folder: i % 2 ? 'Work' : 'Studio', date: `2026-12-0${9 - i}`,
}))
const model = createSearch({
  given: 'Most recent',
  types: [{ id: 'files', label: 'Files', icon: 'file', items: FILES }, { id: 'folders', label: 'Folders', icon: 'folder', items: [{ id: 'work', title: 'Work' }, { id: 'studio', title: 'Studio' }] }],
  filters: [{ id: 'in', label: 'In', all: 'All folders', hint: 'Filter by folder', field: 'folder' }],
  sorts: [{ id: 'title', label: 'Title', by: (a, b) => a.title.localeCompare(b.title) }],
})

export default function CatalogSearchPreview() {
  const s = useSearch(model, { recent: FILES })
  return (
    <div className="flex h-dvh flex-col overflow-hidden">
      <CatalogPage browser sidebar={<HomeRail {...s.field} />}>
        <CatalogSearch {...s.results} onOpen={() => {}} />
      </CatalogPage>
    </div>
  )
}
