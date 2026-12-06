import { VOYAGER } from 'layouts-fixture'
import { FRAMES as PLACED } from '../../../showcase/src/nav/placements.js'

/* EACH LAYOUT'S NAV, AS ITS APPS USE IT (LayoutsAppPages, 2026-10-29 — user: *"no pages use section headings? or sub pages
 * to sections"*). The groups are placements.js's; how they show is each frame's: the site rail's categories, a foldernote
 * with its CategoryPage overview, group labels and section rows (`/page#section`, lit by scroll); the app rail's section
 * rows; the shell's spaces and sidebar tree; the website's takeover links. */

/* THE BRAND SIDE'S PAGES LEFT (2026-12-05, plan-2026-12-05-brand-side-leaves-foundry-retires W3): kol-styleguide's,
   kol-resume's and kol-deck's pages are kol-branding's now, so no frame here shows them; a group left empty goes too */
const GONE = new Set(['Brand', 'LayoutGuide', 'DocumentLibrary', 'A4Pages', 'PrintStudio', 'ResumeLibrary', 'ResumeSource', 'ResumeTreatment', 'KitPreview', 'Decks', 'DeckEditor'])
export const FRAMES = PLACED.map((f) => {
  const groups = f.groups.map((g) => ({ ...g, pages: g.pages.filter((p) => !GONE.has(p)) })).filter((g) => g.pages.length)
  return { ...f, groups, pages: groups.flatMap((g) => g.pages) }
})

/* THE APPS FOLDED IN (2026-12-05, plan W3.1 and 3.2): site-hub under the site frame, the studio, media and notes hubs
   and the rails reference under the app shell — each runs whole, in its own frame, at its own prefix */
export const FOLDED = {
  site: [{ to: '/site/hub', label: 'Site hub', icon: 'bookmark' }],
  app: [
    { to: '/app/studio', label: 'Studio', icon: 'nav-create' },
    { to: '/app/media', label: 'Media', icon: 'image' },
    { to: '/app/notes', label: 'Notes', icon: 'journal' },
    { to: '/rails', label: 'Rails', icon: 'columns' },
  ],
}

export const frameOf = (id) => FRAMES.find((x) => x.id === id)
export const first = (f) => `/${f.id}/${f.pages[0]}`
export const groupOf = (f, page) => f.groups.find((g) => g.pages.includes(page))

/* every page by its own glyph — a rail of identical glyphs reads as nothing */
export const PAGE_ICON = {
  HubHome: 'home-01', HubSettings: 'settings-01', HubDev: 'code', StudioCreate: 'nav-create', StudioDetail: 'info',
  CatalogPage: 'grid', SettingsScaffold: 'slider-01', EditorShell: 'edit', MediaLibrary: 'image', Decks: 'desktop',
  Notes: 'journal', DeckEditor: 'layers', PrintStudio: 'file', MetricsDashboard: 'stat-chart-a', ChessAnalysisLayout: 'chess-rook',
  ResumeLibrary: 'library', ResumeSource: 'database', ResumeTreatment: 'columns', KitPreview: 'layout',
  SiteHero: 'home-02', CategoryPage: 'folder', PageHero: 'maximize', SectionText: 'type', PageSection: 'rows', Brand: 'book-open',
  LayoutGuide: 'roadmap', MarkdownPage: 'file', DocumentIndex: 'view-list', A4Pages: 'copy', DocumentationReader: 'book-open',
  SearchPage: 'search', ExhibitOverview: 'grid-3x3', ExhibitPage: 'target', StackHero: 'journal', ArticleHeader: 'type-02',
  StickyNavCard: 'pushpin', ContentCollection: 'grid', FeaturedCarousel: 'video', FeatureSplit: 'columns', NewsletterBand: 'email-01',
  CtaGlobal: 'arrow-upright', ProductDetailLayout: 'tablet', PrintsGrid: 'image',
  TimeSet: 'stopwatch',
}
export const GROUP_ICON = {
  home: 'home-02', brand: 'book-open', pages: 'rows', documents: 'folder', resume: 'library', tools: 'grid', hub: 'home-01',
  studio: 'nav-create', media: 'image', docs: 'book-open', exhibit: 'target', stack: 'journal', prints: 'image',
}

/* the cards a foldernote's overview (CategoryPage) shows for its pages */
const CARDS = {
  MarkdownPage: { eyebrow: 'Document', body: 'A markdown file as a page: Voyager’s Field Manual brief, with its table and notes.' },
  DocumentIndex: { eyebrow: 'Index', body: 'A folder of documents as contents cards.' },
}
const MOOD = VOYAGER.assets.MOOD

/* SiteLayout's tree: Home a link, Documents a foldernote whose overview is CategoryPage, the rest categories of pages,
   then the folded site hub as a link */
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

/* AppShell's rail: a section row per group, its pages under it */
export const appItems = (f) => [
  ...f.groups.map((g) => ({ icon: GROUP_ICON[g.id] ?? 'folder', path: `#${g.id}`, label: g.label, sub: g.pages.map((p) => ({ icon: PAGE_ICON[p] ?? 'file', path: `/${f.id}/${p}`, label: p })) })),
  { icon: 'grid', path: '#apps', label: 'Apps', sub: FOLDED.app.map((x) => ({ icon: x.icon, path: x.to, label: x.label })) },
]

/* ShellLayout: the groups are its spaces (the header's tabs), a group's pages its sidebar */
export const shellRoutes = (f) => f.groups.map((g) => ({ id: g.id, label: g.label, path: `/${f.id}/~${g.id}`, children: g.pages.map((p) => ({ id: p, label: p, path: `/${f.id}/${p}` })) }))
