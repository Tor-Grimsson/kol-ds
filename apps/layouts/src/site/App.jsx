import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation, useSearchParams } from 'react-router-dom'
import { SiteHero, CategoryPage, PageHero, PageSection, SiteLayout } from '@kolkrabbi/kol-framework'
import { PageHeader, useScrollSpy } from '@kolkrabbi/kol-component'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { IconIdentity, KOL_IDENTITY_NAMES } from '@kolkrabbi/kol-identity'
import { VOYAGER } from 'layouts-fixture'
import { Boards, Compare, RESEARCH_CARDS, Sheet } from './research/ResearchPages.jsx'

/* THE SITE HUB — the site-rail shape around a client's brand site, the review surface for the sites that share it
 * (brand.kolkrabbi.io, brand.<client>.*; plan-2026-10-24-site-hub). kol-framework's `PageLayout` with the grouped
 * `NavRail variant="site"` (SideNav) on VOYAGER, the fake client: Home (the landing hero), Brand (the chapter book,
 * its chapters as the rail's sub-rows), Assets (the files), Research (W4: a comparison, a document, a board gallery
 * — the shapes of a research page), and the rest of the rail as rows so the tree reads whole. The layout and a few pages; which rows, in what order, and what every page looks like is his (plan W2).
 * Nothing on screen is drawn here — the rail, the frame, the book and the hero's voices are the packages'.
 *
 * Routing is the browser's, as every site runs, under /site/hub in apps/layouts (2026-12-05): /site/hub is home, then
 * /research, /research/compare, /research/sheet, /research/boards and /<row>. Brand and Assets (kol-styleguide's BrandBook
 * and BrandAssets) left with the brand side for kol-branding the same day. */

const B = '/site/hub'
const { brand, logoSources, assets, business } = VOYAGER

/* a raw SVG mark, sized by its box (apps/brand's Mark) */
const Mark = ({ id, className = 'w-full h-full' }) => (
  <span className={`inline-flex items-center justify-center text-emphasis [&_svg]:max-w-full [&_svg]:max-h-full [&_svg]:w-auto [&_svg]:h-auto ${className}`} dangerouslySetInnerHTML={{ __html: logoSources[id] ?? '' }} />
)

/* TWO LEVELS: a category is a grouping label, a page is a route; Home is the one category that is itself a link.
 * The shape is kol-website apps/brand's NAV_TREE (sidebars.config.js), the rows below Assets as link rows. */
const NAV = [
  { id: 'home', label: 'Home', icon: 'home-01', to: B },
  /* the Research category (W4): three shapes of a research page. THE FOLDERNOTE (user 2026-10-24): `to` on the category
     makes its row a page of its own — CategoryPage, read from this tree, a page row's `card` putting it on the overview —
     and the row discloses on the way in; no Overview sub-row */
  { id: 'research', label: 'Research', icon: 'bookmark', to: `${B}/research`, lede: 'Three shapes of a research page: a comparison, a document, a board gallery.', pages: [
    { to: `${B}/research/compare`, label: 'Compare', card: RESEARCH_CARDS.compare },
    { to: `${B}/research/sheet`, label: 'Sheet', card: RESEARCH_CARDS.sheet },
    { to: `${B}/research/boards`, label: 'Boards', card: RESEARCH_CARDS.boards },
  ] },
  /* THE ROW PROPS (NavRailRowProps, 2026-10-29): the reference for the site rail's per-row seams, on VOYAGER — a page row
     in `upper` beside rows as written, rows with icons beside ones without (the column held, `alignIcons`), a group label
     with an icon, `trailing` counts. Collapsed, the icon pages show under the open category (`collapsedIcons="all"`). */
  { id: 'log', label: 'Mission log', icon: 'flag', eyebrow: 'Voyager', lede: 'The mission as it flew: the plan, the crew, the record it carries, the worlds it passed.', pages: [
    { to: `${B}/log`, label: 'Overview', case: 'upper', trailing: 12 },
    { to: `${B}/log/flight-plan`, label: 'Flight plan', icon: 'globe', lede: 'Launch windows, gravity assists and the long arc out of the plane.' },
    { to: `${B}/log/crew`, label: 'Crew', lede: 'Who flew the mission from the ground, shift by shift.' },
    { to: `${B}/log/golden-record`, label: 'Golden record', icon: 'camera', trailing: 27 },
    { label: 'Encounters', icon: 'star', children: [
      { to: `${B}/log/jupiter`, label: 'Jupiter', icon: 'globe' },
      { to: `${B}/log/saturn`, label: 'Saturn' },
    ] },
  ] },
  /* the rest of the rail — a row each, on a placeholder page, so the tree reads whole; which rows is his (plan W2) */
  { id: 'slide-deck', label: 'Slide deck', icon: 'maximize', to: `${B}/slide-deck` },
  { id: 'library', label: 'Library', icon: 'library', to: `${B}/library` },
  { id: 'notes', label: 'Notes', icon: 'edit', to: `${B}/notes` },
  { id: 'editor', label: 'Editor', icon: 'desktop', to: `${B}/editor` },
  { id: 'monitor', label: 'Monitor', icon: 'monitor', to: `${B}/monitor` },
  { id: 'icons', label: 'Icons', icon: 'grid', to: `${B}/icons` },
]

/* the rail's glyphs: an app's mark (the Monitor row's) from kol-identity, every other glyph your icons */
const RailGlyph = (p) => (KOL_IDENTITY_NAMES.includes(p.name) ? <IconIdentity {...p} /> : <IconLoader {...p} />)

/* ── Home: the landing hero — kol-framework's SiteHero (2026-10-28; kol-website apps/brand's Landing until then, copied
 * here class for class), on VOYAGER's mood and marks ── */
function Home() {
  const mood = assets.MOOD[0]
  return (
    <SiteHero
      image={{ src: mood.url }}
      mark={<Mark id="logomark" />}
      title={brand.meta.name}
      tagline={business.BRAND_INFO.labels.manifesto}
    />
  )
}

/* a rail row whose page is the site's own — the row is on the rail so the tree reads whole */
const Placeholder = ({ label }) => (
  <div className="kol-page">
    <PageHeader title={label} subtitle="A row on the rail. The page is the site's own." size="sm" voice="mono" />
  </div>
)

/* THE OVERVIEW AS A TOC (OverviewTocAndLibraryIcons, kol-website 2026-10-29 — user: *"I think they should just TOC the sub
   pages"*): the Mission log's overview lists every page of the category, none with a card, Encounters as a sub-heading,
   under PageSection's chapter head. `?view=list|cards` and `?head=hero|none` show the same category the other ways. */
function LogOverview() {
  const [q] = useSearchParams()
  return <CategoryPage navTree={NAV} id="log" view={q.get('view') ?? 'toc'} head={q.get('head') ?? 'section'} />
}

/* a page that opens on a head instead of the brand-intro band — Crew on the compact hero, Flight plan on a section head as
   its h1 — beside Research's pages, which keep today's intro hero */
const Crew = () => (
  <div className="kol-page">
    <PageHero size="compact" label="Mission log" title="Crew" lede="Who flew the mission from the ground, shift by shift." className="mx-0 px-0" />
    <p className="kol-sans-body-02 text-body max-w-[64ch]">The flight team ran three shifts through the planetary encounters: navigation, sequencing and the science teams, each handing the spacecraft on to the next.</p>
  </div>
)
const FlightPlan = () => (
  <PageSection level="page" id="flight-plan" label="Mission log" title="Flight plan" body="Launch windows, gravity assists and the long arc out of the plane.">
    <p className="kol-sans-body-02 text-body max-w-[64ch]">A launch in late summer, Jupiter eighteen months later, Saturn two years after that, then out of the plane of the planets for good.</p>
  </PageSection>
)

/* the frame: PageLayout + the rail, with the chapter rows lit by scroll (kol-website apps/brand's BrandLayout, carried) */
function Frame() {
  const { pathname, hash } = useLocation()

  /* every rail row whose `to` is a hash on the current path is an anchor on this page — spy them so the row lights as
     you scroll. Bare-route rows light when no section is in view. */
  const leaves = (rows) => rows.flatMap((r) => (r.children ? leaves(r.children) : [r]))
  const sectionIds = leaves(NAV.flatMap((c) => c.pages ?? [])).map((p) => p.to.split('#')).filter(([path, h]) => path === pathname && h).map(([, h]) => h)
  const activeId = useScrollSpy(sectionIds)
  const isActive = (to) => {
    const [path, h] = to.split('#')
    return path === pathname && (h ? h === activeId : !activeId)
  }

  /* a rail row with an anchor lands on its chapter; a route lands at the top */
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash])

  /* Home is the image page — the hero owns its ground, no wash (the sites' line). No credit box under the rail
     (user 2026-10-24: "I dont think we need the credit below"). */
  return <SiteLayout navTree={NAV} sideNav={{ isActive, footer: false, collapsedIcons: 'all', iconComponent: RailGlyph }} pageWash={pathname === B || pathname === `${B}/` ? undefined : 'var(--kol-fg-02)'} />
}

/* the routes, relative to /site/hub (apps/layouts mounts this at /site/hub/*) */
export default function App() {
  return (
    <Routes>
      <Route element={<Frame />}>
        <Route index element={<Home />} />
        <Route path="research" element={<CategoryPage navTree={NAV} id="research" />} />
        <Route path="research/compare" element={<Compare />} />
        <Route path="research/sheet" element={<Sheet />} />
        <Route path="research/boards" element={<Boards />} />
        {NAV.filter((c) => c.to && c.to !== B).map((c) => <Route key={c.id} path={c.to.slice(B.length + 1)} element={<Placeholder label={c.label} />} />)}
        <Route path="log/crew" element={<Crew />} />
        <Route path="log/flight-plan" element={<FlightPlan />} />
        <Route path="log/*" element={<Placeholder label="Mission log" />} />
        <Route path="log" element={<LogOverview />} />
        <Route path="*" element={<Navigate to={B} replace />} />
      </Route>
    </Routes>
  )
}
