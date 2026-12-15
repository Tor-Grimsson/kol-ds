import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation, useSearchParams } from 'react-router-dom'
import { SiteHero, CategoryPage, PageHero, PageSection, SiteLayout } from '@kolkrabbi/kol-framework'
import { PageHeader, useScrollSpy } from '@kolkrabbi/kol-component'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { IconIdentity, KOL_IDENTITY_NAMES } from '@kolkrabbi/kol-identity'
import { VOYAGER } from 'layouts-fixture'
import { Boards, Compare, RESEARCH_CARDS, Sheet } from './research/ResearchPages.jsx'

const B = '/site/hub'
const { brand, logoSources, assets, business } = VOYAGER

const Mark = ({ id, className = 'w-full h-full' }) => (
  <span className={`inline-flex items-center justify-center text-emphasis [&_svg]:max-w-full [&_svg]:max-h-full [&_svg]:w-auto [&_svg]:h-auto ${className}`} dangerouslySetInnerHTML={{ __html: logoSources[id] ?? '' }} />
)

const NAV = [
  { id: 'home', label: 'Home', icon: 'home-01', to: B },
  { id: 'research', label: 'Research', icon: 'bookmark', to: `${B}/research`, lede: 'Three shapes of a research page: a comparison, a document, a board gallery.', pages: [
    { to: `${B}/research/compare`, label: 'Compare', card: RESEARCH_CARDS.compare },
    { to: `${B}/research/sheet`, label: 'Sheet', card: RESEARCH_CARDS.sheet },
    { to: `${B}/research/boards`, label: 'Boards', card: RESEARCH_CARDS.boards },
  ] },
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
  { id: 'slide-deck', label: 'Slide deck', icon: 'maximize', to: `${B}/slide-deck` },
  { id: 'library', label: 'Library', icon: 'library', to: `${B}/library` },
  { id: 'notes', label: 'Notes', icon: 'edit', to: `${B}/notes` },
  { id: 'editor', label: 'Editor', icon: 'desktop', to: `${B}/editor` },
  { id: 'monitor', label: 'Monitor', icon: 'monitor', to: `${B}/monitor` },
  { id: 'icons', label: 'Icons', icon: 'grid', to: `${B}/icons` },
]

const RailGlyph = (p) => (KOL_IDENTITY_NAMES.includes(p.name) ? <IconIdentity {...p} /> : <IconLoader {...p} />)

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

const Placeholder = ({ label }) => (
  <div className="kol-page">
    <PageHeader title={label} subtitle="A row on the rail. The page is the site's own." size="sm" voice="mono" />
  </div>
)

function LogOverview() {
  const [q] = useSearchParams()
  return <CategoryPage navTree={NAV} id="log" view={q.get('view') ?? 'toc'} head={q.get('head') ?? 'section'} />
}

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

function Frame() {
  const { pathname, hash } = useLocation()

  const leaves = (rows) => rows.flatMap((r) => (r.children ? leaves(r.children) : [r]))
  const sectionIds = leaves(NAV.flatMap((c) => c.pages ?? [])).map((p) => p.to.split('#')).filter(([path, h]) => path === pathname && h).map(([, h]) => h)
  const activeId = useScrollSpy(sectionIds)
  const isActive = (to) => {
    const [path, h] = to.split('#')
    return path === pathname && (h ? h === activeId : !activeId)
  }

  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash])

  return <SiteLayout navTree={NAV} sideNav={{ isActive, footer: false, collapsedIcons: 'all', iconComponent: RailGlyph }} pageWash={pathname === B || pathname === `${B}/` ? undefined : 'var(--kol-fg-02)'} />
}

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
