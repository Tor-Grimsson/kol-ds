import { VOYAGER } from 'layouts-fixture'
import { FRAMES as PLACED } from '../../../scripts/data/nav/placements.js'

const GONE = new Set(['Brand', 'LayoutGuide', 'DocumentLibrary', 'A4Pages', 'PrintStudio', 'ResumeLibrary', 'ResumeSource', 'ResumeTreatment', 'KitPreview', 'Decks', 'DeckEditor'])
export const FRAMES = PLACED.map((f) => {
  const groups = f.groups.map((g) => ({ ...g, pages: g.pages.filter((p) => !GONE.has(p)) })).filter((g) => g.pages.length)
  return { ...f, groups, pages: groups.flatMap((g) => g.pages) }
})

export const FOLDED = {
  site: [{ to: '/site/hub', label: 'Site hub', icon: 'bookmark' }],
  app: [
    { to: '/app/studio', label: 'Studio', icon: 'nav-create' },
    { to: '/app/media', label: 'Media', icon: 'image' },
    { to: '/app/notes', label: 'Notes', icon: 'journal' },
    { to: '/app/search', label: 'Search', icon: 'search' },
    { to: '/rails', label: 'Rails', icon: 'columns' },
    { to: '/views', label: 'Views', icon: 'grid' },
  ],
  tools: [
    { to: '/tools/markdown', label: 'Markdown', icon: 'file' },
    { to: '/tools/search', label: 'Search', icon: 'search' },
    { to: '/tools/growth', label: 'Growth', icon: 'circle' },
    { to: '/tools/catalog', label: 'Catalog', icon: 'grid' },
  ],
}

export const frameOf = (id) => FRAMES.find((x) => x.id === id)
export const first = (f) => `/${f.id}/${f.pages[0]}`
export const groupOf = (f, page) => f.groups.find((g) => g.pages.includes(page))

export const PAGE_ICON = {
  HubSettings: 'settings-01', HubDev: 'code', StudioCreate: 'nav-create', StudioDetail: 'info',
  CatalogPage: 'grid', SettingsScaffold: 'slider-01', ChassisEditor: 'edit', MediaLibrary: 'image', Decks: 'desktop',
  Notes: 'journal', DeckEditor: 'layers', PrintStudio: 'file',
  ResumeLibrary: 'library', ResumeSource: 'database', ResumeTreatment: 'columns', KitPreview: 'layout',
  SiteHero: 'home-02', CategoryPage: 'folder', PageHero: 'maximize', SectionText: 'type', PageSection: 'rows', Brand: 'book-open',
  LayoutGuide: 'roadmap', MarkdownPage: 'file', DocumentIndex: 'view-list', A4Pages: 'copy', DocumentationReader: 'book-open',
  SearchPage: 'search', ExhibitOverview: 'grid-3x3', ExhibitPage: 'target',
  StickyNavCard: 'pushpin', ContentCollection: 'grid', FeaturedCarousel: 'video', FeatureSplit: 'columns', NewsletterBand: 'email-01',
  CtaGlobal: 'arrow-upright',
  TimeSet: 'stopwatch',
}
export const GROUP_ICON = {
  home: 'home-02', brand: 'book-open', pages: 'rows', documents: 'folder', resume: 'library', tools: 'grid', hub: 'home-01',
  studio: 'nav-create', media: 'image', docs: 'book-open', exhibit: 'target', stack: 'journal', prints: 'image',
}

const CARDS = {
  MarkdownPage: { eyebrow: 'Document', body: 'A markdown file as a page: Voyager’s Field Manual brief, with its table and notes.' },
  DocumentIndex: { eyebrow: 'Index', body: 'A folder of documents as contents cards.' },
}
const MOOD = VOYAGER.assets.MOOD

export function siteTree(f) {
  return f.groups.map((g) => {
    const page = (p) => `/${f.id}/${p}`
    if (g.id === 'home') return { id: g.id, label: g.label, icon: GROUP_ICON.home, to: page(g.pages[0]) }
    if (g.id === 'documents') return {
      id: g.id, label: g.label, icon: GROUP_ICON.documents, to: page('CategoryPage'),
      lede: 'Voyager’s documents, two ways: a page and an index.',
      pages: g.pages.filter((p) => p !== 'CategoryPage').map((p, i) => ({ to: page(p), label: p, card: { ...CARDS[p], media: MOOD[(i + 1) % MOOD.length]?.url } })),
    }
    return { id: g.id, label: g.label, icon: GROUP_ICON[g.id] ?? 'folder', pages: g.pages.map((p) => ({ to: page(p), label: p })) }
  }).concat(FOLDED.site.map((x) => ({ id: x.to, label: x.label, icon: x.icon, to: x.to })))
}

const row = (x) => ({ icon: x.icon, path: x.to, label: x.label })
export const appItems = (f) => [
  ...f.groups.map((g) => ({ icon: GROUP_ICON[g.id] ?? 'folder', path: `#${g.id}`, label: g.label, sub: [...g.pages.map((p) => ({ icon: PAGE_ICON[p] ?? 'file', path: `/${f.id}/${p}`, label: p })), ...(g.id === 'tools' ? FOLDED.tools.map(row) : [])] })),
  { icon: 'grid', path: '#apps', label: 'Apps', sub: FOLDED.app.map(row) },
]

export const shellRoutes = (f) => f.groups.map((g) => ({ id: g.id, label: g.label, path: `/${f.id}/~${g.id}`, children: g.pages.map((p) => ({ id: p, label: p, path: `/${f.id}/${p}` })) }))
