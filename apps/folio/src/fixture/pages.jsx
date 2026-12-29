import { Link, Navigate, Route, Routes, useNavigate, useParams } from 'react-router-dom'
import { SectionText, Table, useMobile } from '@kolkrabbi/kol-component'
import { COLLABORATIONS, COMPANIES, OPEN_QUESTIONS } from './data/business-data.js'
import { TIMELINE, TIMELINE_KINDS } from './data/records/index.js'
import { PhoneRow } from '@kolkrabbi/kol-shell'
import CATALOGUE from './data/prints/02-catalogue.md?raw'
import FixtureDashboard from './dashboard.jsx'
import Docs from '../docs/Docs.jsx'

const text = (key, header, width) => ({ key, header, width, render: (r) => <span className="truncate">{r[key]}</span> })

function Page({ eyebrow, headline, body, children }) {
  const phone = useMobile()
  return (
    <main className="flex flex-col gap-8 p-8 md:p-12 max-md:gap-4 max-md:px-(--kol-phone-margin) max-md:py-2" data-host-page={headline}>
      {phone ? <p className="kol-ui-body m-0 text-oq-64">{body}</p> : <SectionText variant="page" eyebrow={eyebrow} headline={headline} body={body} />}
      {children}
    </main>
  )
}

function Rows({ rows, columns, href }) {
  const navigate = useNavigate()
  const phone = useMobile()
  const [first, ...rest] = columns
  if (phone) return <div className="flex flex-col">{rows.map((r, i) => <PhoneRow key={i} title={r[first.key]} sub={rest.map((c) => r[c.key]).filter((v) => v != null).join(', ')} onClick={href && (() => navigate(href(r)))} />)}</div>
  return <Table variant="list" rows={rows.map((r, i) => ({ id: i, ...r }))} columns={columns} linkComponent={Link} rowHref={href} />
}

const About = () => <Page eyebrow="Studio" headline="About" body="The companies the studio has been."><Rows rows={COMPANIES} columns={[text('name', 'Name'), text('role', 'Role', 240), text('years', 'Years', 144), text('status', 'Status', 112)]} /></Page>
const Clients = () => <Page eyebrow="Studio" headline="Clients" body="Every client, newest first."><Rows rows={COLLABORATIONS} columns={[text('client', 'Client'), text('type', 'Work', 240), text('year', 'Year', 96)]} /></Page>

const PRINTS = [...CATALOGUE.matchAll(/^\| `(print-\d+)` \| ([^|]+) \| \[`([^`]+)`\]/gm)].map(([, id, title, slug]) => ({ id, title: title.trim(), slug }))
const PrintsOverview = () => <Page eyebrow="Prints" headline="Overview" body={`${PRINTS.length} prints in the catalogue. The document behind it opens from the Work shelf, at its own address.`}><Rows rows={[{ name: 'The overview document', to: '/prints/01-overview' }, { name: 'The catalogue document', to: '/prints/02-catalogue' }]} columns={[text('name', 'Document')]} href={(r) => r.to} /></Page>
const PrintsCatalogue = () => <Page eyebrow="Prints" headline="Catalogue" body="Every print, by its number."><Rows rows={PRINTS} columns={[text('id', 'Number', 128), text('title', 'Title'), text('slug', 'Address', 200)]} /></Page>

const KINDS = TIMELINE_KINDS.map((k) => ({ ...k, entries: TIMELINE.filter((t) => t.kind === k.key) }))
const RecordsIndex = () => <Page eyebrow="Records" headline="Records" body="One log, a page for each kind."><Rows rows={KINDS.map((k) => ({ label: k.label, count: k.entries.length, to: `/records/${k.key}` }))} columns={[text('label', 'Kind'), text('count', 'Entries', 96)]} href={(r) => r.to} /></Page>
function RecordsKind() {
  const kind = KINDS.find((k) => k.key === useParams().kind)
  if (!kind) return <Navigate to="/records" replace />
  return <Page eyebrow="Records" headline={kind.label} body={`${kind.entries.length} entries.`}><Rows rows={kind.entries} columns={[text('year', 'Year', 96), text('title', 'Title'), text('org', 'Where', 320)]} /></Page>
}
const OpenQuestions = () => <Page eyebrow="Records" headline="Open questions" body="What the log still has to settle."><Rows rows={OPEN_QUESTIONS} columns={[text('topic', 'Topic', 200), text('note', 'Question')]} /></Page>
const Records = () => (
  <Routes>
    <Route index element={<RecordsIndex />} />
    <Route path="open-questions" element={<OpenQuestions />} />
    <Route path=":kind" element={<RecordsKind />} />
  </Routes>
)

const StandIn = ({ headline, body }) => <Page eyebrow="Tools" headline={headline} body={body} />

export const PAGES = [
  { id: 'dashboard', icon: 'layout-dashboard', label: 'Dashboard', path: '/dashboard', element: FixtureDashboard },
  'brand',
  { id: 'studio', icon: 'briefcase', label: 'Studio', children: [
    { label: 'About', path: '/studio/about', element: About },
    { label: 'Clients', path: '/studio/clients', element: Clients },
  ] },
  { id: 'prints', icon: 'image', label: 'Prints', path: '/prints', element: PrintsOverview, children: [
    { label: 'Overview', path: '/prints' },
    { label: 'Catalogue', path: '/prints/catalogue', element: PrintsCatalogue },
  ] },
  { id: 'records', icon: 'list-bullet', label: 'Records', path: '/records', element: Records, children: [
    ...TIMELINE_KINDS.map((k) => ({ label: k.label, path: `/records/${k.key}` })),
    { label: 'Open questions', path: '/records/open-questions' },
  ] },
  { id: 'tools', icon: 'layout', label: 'Tools', children: [
    { label: 'Media', path: '/tools/media', element: <StandIn headline="Media" body="Stands in for the media library: one level under Tools." />, children: [
      { label: 'Browse', path: '/tools/media/browse', element: <StandIn headline="Browse" body="Two levels under Tools." /> },
      { label: 'Local', path: '/tools/media/local', element: <StandIn headline="Local" body="Two levels under Tools." /> },
    ] },
    { label: 'Notes', path: '/tools/notes', element: <StandIn headline="Notes" body="Stands in for the notes app." /> },
  ] },
  { id: 'docs', icon: 'book-open', label: 'Docs', path: '/docs', element: Docs, frame: false },
]
