import { CategoryPage } from '@kolkrabbi/kol-framework'

export const stage = 'full'

const strip = (colors) => <div className="flex size-full">{colors.map((c) => <span key={c} className="flex-1" style={{ background: c }} />)}</div>

const NAV = [
  { id: 'research', label: 'Research', icon: 'bookmark', lede: 'Three shapes of a research page: a comparison, a document, a board gallery.', pages: [
    { to: '#overview', label: 'Overview' },
    { to: '#compare', label: 'Compare', card: { eyebrow: 'Compare', body: 'Three ramps on one stop set, lined up by the page\'s own controls.', meta: '3 ramps', media: strip(['#F8F8F8', '#D9D9D9', '#A3A3A4', '#5B5B5D', '#2E2E30', '#121215']) } },
    { to: '#sheet', label: 'Sheet', card: { eyebrow: 'Document', body: 'The document voice, shown on itself: headings, meta lines, footnotes, the outline.', meta: '6 headings', media: strip(['#F3EADF', '#E8D9C6']) } },
    { to: '#boards', label: 'Boards', card: { eyebrow: 'Gallery', body: 'Every board the brand carries, by set, at its own aspect.', meta: '18 boards', media: strip(['#7A1F2B', '#A3313F', '#C9565F']) } },
  ] },
]

export default function CategoryPagePreview() {
  return (
    <div className="w-full [&_.kol-page-hero]:min-h-0 [&_.kol-page-hero]:py-8">
      <CategoryPage navTree={NAV} id="research" />
    </div>
  )
}
