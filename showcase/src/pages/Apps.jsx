import { useParams, Navigate, Link } from 'react-router-dom'
import LandingWall from '../lib/LandingWall.jsx'
import { Table } from '@kolkrabbi/kol-component'
import HomeDoc from '../lib/HomeDoc.jsx'
import { DocSection } from '@kolkrabbi/kol-workshop'
import CompositionDiagram from '../lib/CompositionDiagram.jsx'

/**
 * Apps — the door to the apps tier (docs/operations/07-apps-tier), GROUPED BY LAYER (apps review
 * 2026-09-29 — the user: *"instead of just an incoherent dump of all apps without a single tier
 * indicator"*). The layer table is the app anatomy's (docs/documentation/04-compositions/
 * 16-app-anatomy.md); every app has a home at `/app/<name>` with its spec — never `/apps/<name>/`,
 * which is the app itself (its own Vite build in this site's output, a full page load).
 */

export const LAYERS = [
  { id: 'engine', label: 'Engine', what: 'Plain JS, no UI — parse, index, rank. Its app is a lab: input in, what the engine reads out.', lives: 'kol-markdown, kol-search and kol-growth' },
  { id: 'shell', label: 'Shell', what: 'The frame — the rail, the layout root, the nav keys, the phone bar.', lives: 'kol-shell AppShell + NavRail · kol-workshop ShellLayout' },
  { id: 'hub', label: 'Hub', what: 'The standard pages around the work — Home, Settings, the shortcuts sheet, the walkthrough. Opt-in, page by page. The Studio is the Hub plus the workstation pages — Library · Create · Use.', lives: 'kol-shell AppHub · AppStudio' },
  { id: 'catalog', label: 'Catalog', what: 'The ContentFilters page — masthead, filter + search, views, LIST · GRID, the cards.', lives: 'kol-shell CatalogPage' },
  { id: 'tool', label: 'Tool', what: 'The work itself. <tool> is the tool alone; <tool>-hub is Shell + Hub + the same tool.', lives: 'each tool’s own package' },
  { id: 'fixture', label: 'Fixture', what: 'Fake, mutable data and the wiring hooks the apps share — no page of their own; apps/fixtures shows every one as data.', lives: 'apps/media-fixture · apps/workshop-fixture · apps/layouts-fixture · apps/fixtures' },
]

const PWA = 'a web manifest with display: standalone + the Apple meta tags (public/apps/<name>.webmanifest)'

/* layers = what the app is built from; packages = the KOL packages it takes; optIns = the
 * features it turns on; consumer = what a repo sets to ship the same thing. `run` and `open` (2026-12-05, plan-2026-12-05-brand-side-leaves-foundry-retires
 * W3): the hubs and rails joined apps/layouts and the engine labs and catalog joined apps/tools, so their page is a route
 * there; the brand apps left for kol-branding. */
export const APPS = [
  { name: 'markdown', layer: 'engine', port: 5184, run: 'tools', open: '/apps/tools/markdown', what: 'The markdown engine alone — a doc beside what kol-markdown reads from it: rendered, frontmatter, structure, tags, inventory.',
    layers: ['Engine'], packages: ['kol-markdown', 'kol-workshop'], optIns: ['fixture: workshop-fixture'], consumer: 'Depend on @kolkrabbi/kol-markdown; it is plain ESM — no Vite, no React needed.' },
  { name: 'search', layer: 'engine', port: 5184, run: 'tools', open: '/apps/tools/search', what: 'Everything search — the ⌘K search modal, the results page with reasons and facets, / focus, and the tag graph.',
    layers: ['Engine', 'Tool frame'], packages: ['kol-search', 'kol-component (ShellSearchOverlay)', 'kol-workshop (TagGraph)'], optIns: ['search engine', 'tag system', 'node graph', 'fixture: workshop-fixture'], consumer: 'Depend on @kolkrabbi/kol-search; index your items with createIndex, query with search, graph with tagGraph.' },
  { name: 'growth', layer: 'engine', port: 5184, run: 'tools', open: '/apps/tools/growth', what: 'The growing line alone — one closed line growing into the orb and into an SVG path; the pointer pushes it, a press blasts it.',
    layers: ['Engine', 'Hub'], packages: ['kol-growth', 'kol-component (GrowthLineStage)', 'kol-shell'], optIns: [], consumer: 'GrowthLineStage from @kolkrabbi/kol-component with a shape; or run @kolkrabbi/kol-growth Growth in your own loop.' },
  { name: 'studio-hub', layer: 'hub', port: 5212, run: 'layouts', open: '/apps/layouts/app/studio', what: 'The Studio hub — the workstation shape around a studio: Home, Library, Create, Studio, Media, Sign in and Settings. The review surface for the apps that share this shape (fxr, mirror, monitor). Dark by default, installable to a phone\u2019s home screen.',
    layers: ['Shell', 'Hub', 'Catalog (Home, Library, Create)', 'Tool (the studio canvas)'], packages: ['kol-shell', 'kol-component'], optIns: ['home (the data contract)', 'library', 'create (StudioCreate)', 'use (CanvasStudio)', 'pages', 'media', 'signIn', 'settings', 'walkthrough', 'phone bar', 'PWA'],
    consumer: 'AppStudio with app, home (files and handlers), library, create, use, media, signIn, settings; each slot renames with { path, label, icon }. Mono unless masthead="display".',
    routes: [
      { path: '#/', what: 'Home, the data contract: your files, New, Walkthrough (HubHome)' },
      { path: '#/library', what: 'Library, the saved files and the parts (CatalogPage)' },
      { path: '#/create', what: 'Create, a catalog of parts beside the case on the studio canvas (StudioCreate)' },
      { path: '#/studio', what: 'Studio, the canvas full-bleed, no wash (CanvasStudio)' },
      { path: '#/chrome/…', what: 'Chrome, a section that enters to Editor, Labs, Randomiser and Morph; Labs enters its fields, every row full size (the rail shape proposed for fxr, as a dummy)' },
      { path: '#/settings', what: 'Settings (HubSettings)' },
    ] },
  { name: 'catalog', layer: 'catalog', port: 5184, run: 'tools', open: '/apps/tools/catalog', what: 'The Catalog alone — the ContentFilters page on the kol-search engine, with the masthead option.',
    layers: ['Catalog'], packages: ['kol-shell', 'kol-component', 'kol-search'], optIns: ['search engine', 'masthead: display | mono'], consumer: 'CatalogPage with items + toCard; outside a Shell pass header.masthead.' },
  { name: 'media-hub', layer: 'tool', port: 5212, run: 'layouts', open: '/apps/layouts/app/media', what: 'Media as it ships — Shell + Hub + the media tool. One settings place; the phone bar.',
    layers: ['Shell', 'Hub (Settings)', 'Tool'], packages: ['kol-shell', 'kol-component', 'kol-media-client', 'kol-search'], optIns: ['search engine', 'settings', 'phone bar', 'PWA', 'fixture: media-fixture'], consumer: `AppHub around MediaLibrary with onOpenSettings → your settings route; ${PWA}.` },
  { name: 'note-hub', layer: 'tool', port: 5212, run: 'layouts', open: '/apps/layouts/app/notes', what: 'Notes on the Hub — Write (a blank note) and Notes (the list) on one rail.',
    layers: ['Shell', 'Hub', 'Tool'], packages: ['kol-shell', 'kol-notes'], optIns: ['phone bar', 'PWA', 'fixture: media-fixture'], consumer: `AppHub around Notes; ${PWA}.` },
  { name: 'site-hub', layer: 'tool', port: 5212, run: 'layouts', open: '/apps/layouts/site/hub', what: 'The sites\u2019 reference on VOYAGER — kol-framework\u2019s SiteLayout with the site rail (Home, Brand, Assets, Research), as studio-hub is the Studio\u2019s.',
    layers: ['Site frame (SiteLayout)'], packages: ['kol-framework (SiteLayout)', 'kol-component (NavRail variant="site")'], optIns: [], consumer: 'A site is SiteLayout + a tree + routes (04-compositions/18-site-frame).' },
  { name: 'rails', layer: 'tool', port: 5212, run: 'layouts', open: '/apps/layouts/rails', what: 'The rails reference — every rail on one frame: the nav rail (app or site on the Variants button), the Hub\u2019s settings rail on comma, and on each page the patch rail on P, the page settings on H and the bottom rail on E, stacking.',
    layers: ['Shell', 'Hub (Settings, Dev)', 'Tool (Stage, Rack)'], packages: ['kol-shell (AppHub)', 'kol-framework (SiteLayout)', 'kol-component (Rail role · the rail kit · SettingsPanel)', 'kol-theme (the tier tokens)'], optIns: ['settings', 'dev'], consumer: 'Rail role="patch" | "page" | "settings" | "bottom" and useRailKey for the shell and the key, variant for the tier, RailHeader · RailTabs · RailSection · RailRow · RailHint · RailActions · RailFoot for the content; SettingsPanel tier for the settings rail.' },
  { name: 'folio', layer: 'tool', port: 5217, what: 'Folio — kol-website record\u2019s ebook library, reader and editor, copied verbatim onto a fixture corpus behind one data client; its look is its own until the evaluation is ruled.',
    layers: ['Tool'], packages: ['kol-component (FileQuickLook · MediaPlayer)', 'kol-search', 'kol-icons', 'kol-framework (documentLibrary)'], optIns: [],
    consumer: 'Nothing yet — kol-website record runs the original; a package follows only if the evaluation says so.',
    routes: [
      { path: '/', what: 'The shelf — the books as jackets, by shelf' },
      { path: '/:collection/*', what: 'The reader — a book of chapters or a single piece' },
      { path: '/new · /edit/…', what: 'The editor — Markdown, code and rich text' },
      { path: '/mockups/*', what: 'The static mockups of the Figma proposal' },
    ] },
  { name: 'media-fixture', layer: 'fixture', what: 'The fake bucket, the fake D1 (notes, decks, settings) and the wiring hooks every media, notes, deck and brand app shares.',
    layers: ['Fixture'], packages: ['kol-media-client', 'kol-component', 'kol-deck'], optIns: [], consumer: 'Nothing — it stands in for the repo’s own client. Its verbs are the contract the real client meets.' },
  { name: 'workshop-fixture', layer: 'fixture', what: 'An invented corpus — spaces, a component tree, vault docs with frontmatter and tags — for the workshop, markdown and search apps.',
    layers: ['Fixture'], packages: ['kol-markdown', 'kol-search'], optIns: [], consumer: 'Nothing — it stands in for the repo’s own content.' },
]

const layerOf = (id) => LAYERS.find((l) => l.id === id)

const appColumns = [
  { accessor: 'name', header: 'App', render: (r) => <a id={r.name} href={`/app/${r.name}`} className="kol-link underline scroll-mt-20">{r.name}</a> },
  { accessor: 'what', header: 'What it is', className: 'kol-table-cell-meta-strong' },
  { accessor: 'run', header: 'Local', render: (r) => (r.port ? <code>pnpm {r.run ?? r.name}</code> : '—') },
]

/* EVERY APP, FIRST (the showcase review W21, 2026-09-30 — user: "apps: show a table first"): one
 * table of all of them with their layer, before the diagram explains the layers */
const allColumns = [
  { accessor: 'name', header: 'App', render: (r) => <a href={`/app/${r.name}`} className="kol-link underline">{r.name}</a> },
  { accessor: 'layer', header: 'Layer', render: (r) => <Link to={layerHref(r.layer)} className="kol-link underline">{layerOf(r.layer).label}</Link> },
  appColumns[1],
  appColumns[2],
]

/* THE NESTING, drawn (2026-09-30, open questions Round 1 Q5): each box opens its layer's page. */
const layerHref = (id) => `/apps/layer/${id}`
const NESTING = {
  label: 'An app',
  children: [
    { label: 'Hub — Home · Settings · the S sheet · walkthrough (the Studio adds Library · Create · Use)', to: layerHref('hub'), children: [
      { label: 'Shell — rail · layout root · nav keys · phone bar', to: layerHref('shell'), row: true, children: [
        { label: 'Catalog — masthead · filter · views · cards', to: layerHref('catalog') },
        { label: 'Tool — the work itself', to: layerHref('tool') },
      ] },
    ] },
    { label: 'Underneath', row: true, children: [
      { label: 'Engine — plain JS', to: layerHref('engine') },
      { label: 'Fixture — fake data', to: layerHref('fixture') },
    ] },
  ],
}

function LayerApps({ id }) {
  return (
    <Table
      width="column"
      className="mt-4"
      caption={layerOf(id).label}
      columns={appColumns}
      rows={APPS.filter((a) => a.layer === id).map((a) => ({ ...a, id: a.name }))}
    />
  )
}

/* a layer's home — its markdown page, then its apps */
export function AppLayer() {
  const { layer } = useParams()
  if (!LAYERS.some((l) => l.id === layer)) return <Navigate to="/apps" replace />
  return (
    <>
      <HomeDoc key={layer} id={`layer-${layer}`} />
      <div className="mt-10"><DocSection id="apps" title="Apps"><LayerApps id={layer} /></DocSection></div>
    </>
  )
}

export default function Apps() {
  return (
    <>
      <HomeDoc id="apps" />
      <div className="mt-10">
        <DocSection id="all-apps" title="All apps">
          <Table width="column" columns={allColumns} rows={APPS.map((a) => ({ ...a, id: a.name }))} />
        </DocSection>
      </div>
      {/* THE WALL (2026-10-01): every app as a card, the landing's format — after the table, which stays first */}
      <div className="mt-12">
        <DocSection id="wall" title="Every app">
          <LandingWall items={APPS.map((a) => ({ key: a.name, label: `${a.name} · ${layerOf(a.layer).label}`, to: `/app/${a.name}`, node: (
            <div className="flex flex-col gap-3">
              <p className="kol-doc-body text-body">{a.what}</p>
              <p className="kol-helper-10 text-meta">{a.packages.join(' · ')}</p>
            </div>
          ) }))} />
        </DocSection>
      </div>
      <CompositionDiagram className="mt-12" node={NESTING} />
      {LAYERS.map((l) => (
        <section key={l.id} className="mt-12">
          <h2 id={`layer-${l.id}`} className="kol-doc-eyebrow scroll-mt-20">{l.label}</h2>
          <LayerApps id={l.id} />
        </section>
      ))}
    </>
  )
}
