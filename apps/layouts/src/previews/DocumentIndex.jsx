import { DocumentIndex } from '@kolkrabbi/kol-framework'
import { TABS, assetUrl } from 'layouts-fixture/atlas'

export const frame = 800

export const stage = 'full'

const MEDIA = TABS.find((t) => t.id === 'media')
const FILES = [['logomarks-wall.svg', 'Logomarks wall'], ['ref-logomarks-2.jpg', 'Logomarks 2']].map(([f, title]) => ({ id: f, file: assetUrl(MEDIA.file, f), title, ext: f.split('.').pop(), kind: 'image', part: 'Files' }))
const ROWS = [...TABS.filter((t) => t.group === 'Reference' || t.parent).map((t) => ({ id: t.id, to: `#${t.id}`, label: t.parent ? TABS.find((p) => p.id === t.parent)?.title : undefined, title: t.title, part: t.parent ? 'Entries' : 'Pages' })), ...FILES]

export default function DocumentIndexPreview() {
  return (
    <div className="w-full">
      <DocumentIndex rows={ROWS} title="Reference" lede="The client's reading: brief, brand summary, updates and the research papers." onNavigate={() => {}} />
    </div>
  )
}
