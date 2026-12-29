import { useEffect, useMemo, useState } from 'react'
import { Avatar, Button, ControlGroup, ControlSlider, Input, LabeledControl, MenuDropdown, Switch } from '@kolkrabbi/kol-component'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { MobileBrowse, MobileFileList, MobileFiles, MobileHome, MobileStart, MobileWork, PhoneNav, PhonePage, PhonePress, PhoneSection, PhoneStrip, PhoneValueRow, PhoneWindowRail } from '@kolkrabbi/kol-shell'

const photo = (n) => `/samples/photos/tt-0${n}.jpg`
const FILES = [['Harbour', 1], ['Dawn', 2], ['Small room', 3], ['Shore', 4]].map(([name, n]) => ({ id: name, name, sub: n % 2 ? 'Drafts' : 'Posters', cover: photo(n), glyph: 'image' }))
const LIBRARY = [['North light', 3], ['Low tide', 4], ['Morning', 2]].map(([name, n]) => ({ id: name, name, sub: 'Library', cover: photo(n), glyph: 'image' }))
const FOLDERS = [{ id: 'posters', name: 'Posters', count: 2, files: FILES.slice(0, 2) }, { id: 'studies', name: 'Studies', count: 2, files: FILES.slice(2) }, ...LIBRARY]
const CHROME = [{ label: 'Labs', icon: 'globe', path: '/labs' }, { label: 'Morph', icon: 'swap', path: '/morph' }]
const PLACES = [
  { path: '/', label: 'Home', icon: 'home-nav' },
  { path: '/files', label: 'Files', icon: 'file-nav' },
  { id: 'chrome', label: 'Chrome', icon: 'panels-top-left', menu: CHROME },
  { path: '/docs', label: 'Docs', icon: 'book-open' },
  { path: '/settings', label: 'Settings', icon: 'settings-01' },
]
const CHESS = [
  { path: '/', label: 'Home', icon: 'chess-pawn' },
  { path: '/games', label: 'Games', icon: 'board' },
  { path: '/board', label: 'Board', icon: 'grid' },
  { path: '/docs', label: 'Docs', icon: 'book-open' },
  { path: '/settings', label: 'Settings', icon: 'nav-settings' },
]
const PIECES = { p: '♟', r: '♜', n: '♞', b: '♝', q: '♛', k: '♚' }
const GAMES = [
  { name: 'vs Nóra', line: 'Win, 2 November', fen: '3r4/KPP5/6PP/8/Pnp3P1/8/pp3ppp/k7' },
  { name: 'vs Ari', line: 'Loss, 31 October', fen: 'r2q1r2/1b3pk1/p4npp/1pp3N1/7Q/2P1p3/PPB1N1PP/5RK1' },
  { name: 'vs Hekla', line: 'Win, 30 October', fen: '8/8/2pk4/1pbb3Q/4p2K/8/8/8' },
]
const RATINGS = [['bolt-solid', '1605', 'Blitz'], ['clock-solid', '1431', 'Rapid'], ['fast-forward', '1507', 'Bullet']]
const done = () => {}
const fileMenu = () => [{ rows: [{ label: 'Duplicate', icon: 'copy', run: done }, { label: 'Rename', icon: 'edit', run: done }, { label: 'Delete', icon: 'trash', run: done }] }]

const Range = ({ label, value, onChange, min = 0, max = 100 }) => (
  <ControlGroup className="w-full" aria-label={label} value={value} onChange={onChange} min={min} max={max} readout="text"><ControlSlider /></ControlGroup>
)

function Board({ fen }) {
  const cells = fen.split('/').flatMap((row) => row.replace(/\d/g, (n) => ' '.repeat(n)).split(''))
  return (
    <svg viewBox="0 0 80 80" className="block size-40 rounded-(--kol-radius-4)" aria-hidden="true">
      {cells.map((c, i) => {
        const x = (i % 8) * 10, y = Math.floor(i / 8) * 10
        return (
          <g key={i}>
            <rect x={x} y={y} width="10" height="10" fill={(x + y) % 20 ? '#0a6b2b' : '#fff'} />
            {c !== ' ' && <text x={x + 5} y={y + 8.2} textAnchor="middle" fontSize="9" fill={c === c.toLowerCase() ? '#000' : '#fff'} stroke="#000" strokeWidth="0.3">{PIECES[c.toLowerCase()]}</text>}
          </g>
        )
      })}
    </svg>
  )
}

function Settings({ onClose }) {
  const [on, setOn] = useState({ Notifications: true, 'Reduce motion': false, 'Keep a copy here': true })
  return (
    <PhoneWindowRail title="Settings" onClose={onClose}>
      {Object.keys(on).map((k) => <PhoneValueRow key={k} label={k} value={<Switch size="sm" aria-label={k} checked={on[k]} onChange={(v) => setOn({ ...on, [k]: v })} />} />)}
      <PhoneValueRow label="Version" value="1.4" />
    </PhoneWindowRail>
  )
}

const Start = () => <MobileStart name="Preview" line="Open, mark up and share" icon={photo(1)} files={FOLDERS} menu={fileMenu}
  presses={[{ label: 'New file', icon: 'plus', onClick: done }, { label: 'Scan', icon: 'image', onClick: done }]} />

function Browse({ settings: open = false }) {
  const [bucket, setBucket] = useState('photos')
  const [query, setQuery] = useState('')
  const [settings, setSettings] = useState(open)
  const files = (bucket === 'photos' ? FILES : LIBRARY).filter((f) => f.name.toLowerCase().includes(query.toLowerCase()))
  return (
    <>
      <MobileBrowse title="Media" bleed onSettings={() => setSettings(true)} search={{ value: query, onChange: (e) => setQuery(e.target.value), placeholder: 'Search files' }}
        pick={{ name: 'Buckets', value: bucket, onChange: setBucket, options: [{ value: 'photos', label: 'Photos' }, { value: 'library', label: 'Library' }] }}
        list={{ title: `${files.length} files`, menu: [{ rows: [{ label: 'New folder', icon: 'folder-plus', run: done }, { label: 'Upload', icon: 'upload', run: done }] }] }}>
        <MobileFileList files={files} onOpen={done} menu={fileMenu} empty="No file by that name." />
      </MobileBrowse>
      {settings && <Settings onClose={() => setSettings(false)} />}
    </>
  )
}

function Home() {
  const [path, setPath] = useState('/')
  if (path === '/files') return <Files onNavigate={setPath} />
  return (
    <>
      <MobileHome user={{ name: 'Nóra Berg', picture: photo(1) }} onAvatar={() => setPath('/settings')} sections={[
        { title: 'Start', presses: [{ label: 'New file', icon: 'plus', onClick: done }, { label: 'Chrome', icon: 'panels-top-left', menu: CHROME.map((c) => ({ ...c, run: () => setPath(c.path) })) }] },
        { title: 'Recents', files: FILES, onOpen: done, menu: fileMenu },
      ]} />
      <PhoneNav items={PLACES} currentPath={path} onNavigate={setPath} />
      {path === '/settings' && <Settings onClose={() => setPath('/')} />}
    </>
  )
}

const Files = ({ onNavigate = done }) => (
  <>
    <MobileFiles onOpen={done} menu={fileMenu} tabs={[{ value: 'mine', label: 'My files', files: FILES }, { value: 'library', label: 'Library', files: LIBRARY }]} />
    <PhoneNav items={PLACES} currentPath="/files" onNavigate={onNavigate} />
  </>
)

function Work({ rest: start = 'half', title: page }) {
  const [at, setAt] = useState(0)
  const [tab, setTab] = useState('picture')
  const [rest, setRest] = useState(start)
  const [v, setV] = useState({ Size: 80, Turn: 0, Contrast: 100, Colour: 100 })
  const set = (k) => (n) => setV((o) => ({ ...o, [k]: n }))
  const row = (label, min, max) => ({ label, control: <Range label={label} value={v[label]} onChange={set(label)} min={min} max={max} /> })
  const file = FILES[at]
  const step = (by) => setAt((i) => (i + by + FILES.length) % FILES.length)
  const roll = () => setV({ Size: 40 + Math.round(Math.random() * 60), Turn: Math.round(Math.random() * 90 - 45), Contrast: 50 + Math.round(Math.random() * 100), Colour: Math.round(Math.random() * 200) })
  return (
    <MobileWork zoom title={file.name} sub={page ?? file.sub} onBack={done} onStep={step} primary={{ label: 'Export', icon: 'export', onPress: done }} more={[[{ label: 'Duplicate', run: done }, { label: 'Delete', run: done }]]}
      rail={{
        label: 'Controls', rest, onRest: setRest, tab, onTab: setTab,
        tabs: [{ value: 'picture', label: 'Picture' }, { value: 'colour', label: 'Colour' }],
        tools: [{ icon: 'undo', label: 'Undo', onPress: done }, { icon: 'redo', label: 'Redo', onPress: done }],
        action: { label: 'Roll', icon: 'refresh', onPress: roll },
        rows: tab === 'picture' ? [row('Size', 20, 100), row('Turn', -45, 45)] : [row('Contrast', 0, 200), row('Colour', 0, 200)],
      }}>
      <img src={file.cover} alt={file.name} className="w-full rounded-(--kol-radius-8)" style={{ transform: `scale(${v.Size / 100}) rotate(${v.Turn}deg)`, filter: `contrast(${v.Contrast}%) saturate(${v.Colour}%)` }} />
    </MobileWork>
  )
}

function Sections() {
  const [path, setPath] = useState('/')
  return (
    <>
      <PhonePage title="Home" bleed end={<Avatar initial="NB" size="md" data-type-free />} action={<PhonePress tone="accent" onClick={done}>Play</PhonePress>}>
        <PhoneSection title="Your games" count="214" more="View all" onMore={() => setPath('/games')}>
          <PhoneStrip>{GAMES.map((g) => (
            <button key={g.name} type="button" onClick={done} className="shrink-0 text-left outline-none active:opacity-80">
              <Board fen={g.fen} />
              <span className="mt-2 block text-(length:--kol-phone-text-1) leading-(--kol-phone-text-1-lh) [font-weight:var(--kol-phone-weight-strong)] text-surface-on-primary">{g.name}</span>
              <span className="block text-(length:--kol-phone-text-2) leading-(--kol-phone-text-2-lh) text-oq-64">{g.line}</span>
            </button>
          ))}</PhoneStrip>
        </PhoneSection>
        <PhoneSection title="Ratings">
          <PhoneStrip>{RATINGS.map(([icon, value, label]) => (
            <button key={label} type="button" onClick={done} className="flex h-[100px] w-28 shrink-0 flex-col items-center justify-center gap-1 rounded-(--kol-radius-8) bg-(--kol-ui-field) text-surface-on-primary outline-none active:opacity-80">
              <IconLoader name={icon} size={24} />
              <span className="text-(length:--kol-phone-text-1) leading-(--kol-phone-text-1-lh) [font-weight:var(--kol-phone-weight-strong)]">{value}</span>
              <span className="text-(length:--kol-phone-text-2) leading-(--kol-phone-text-2-lh) text-oq-64">{label}</span>
            </button>
          ))}</PhoneStrip>
        </PhoneSection>
      </PhonePage>
      <PhoneNav items={CHESS} currentPath={path} onNavigate={setPath} />
    </>
  )
}

function List() {
  const [query, setQuery] = useState('')
  const all = useMemo(() => [...FILES, ...LIBRARY], [])
  return (
    <>
      <PhonePage title="Library" bleed>
        <div className="px-(--kol-phone-margin) pb-3"><Input type="search" className="w-full" aria-label="Search" placeholder="Search" value={query} onChange={(e) => setQuery(e.target.value)} /></div>
        <MobileFileList files={all.filter((f) => f.name.toLowerCase().includes(query.toLowerCase()))} onOpen={done} menu={fileMenu} empty="No file by that name." />
      </PhonePage>
      <PhoneNav items={PLACES} currentPath="/files" onNavigate={done} />
    </>
  )
}

function File() {
  const [at, setAt] = useState(0)
  const file = FILES[at]
  return (
    <MobileWork zoom title={file.name} sub={file.sub} onBack={done} onStep={(by) => setAt((i) => (i + by + FILES.length) % FILES.length)} more={[[{ label: 'Rename', run: done }, { label: 'Delete', run: done }]]}
      tools={[{ icon: 'edit', label: 'Edit', onClick: done }, { icon: 'copy', label: 'Copy', onClick: done }, { icon: 'export', label: 'Export', onClick: done }]}>
      <img src={file.cover} alt={file.name} className="w-full rounded-(--kol-radius-8)" />
    </MobileWork>
  )
}

function Form() {
  const [name, setName] = useState('Harbour')
  const [paper, setPaper] = useState('A4')
  const [margin, setMargin] = useState(16)
  const [numbers, setNumbers] = useState(true)
  return (
    <>
      <PhonePage title="Print">
        <div className="flex flex-col gap-4">
          <LabeledControl size="md" label="Title"><Input className="w-full" aria-label="Title" value={name} onChange={(e) => setName(e.target.value)} /></LabeledControl>
          <LabeledControl size="md" label="Paper"><MenuDropdown className="w-full" ariaLabel="Paper" value={paper} onChange={setPaper} options={['A4', 'A5', 'Letter'].map((p) => ({ value: p, label: p }))} /></LabeledControl>
          <LabeledControl size="md" label="Margin"><Range label="Margin" value={margin} onChange={setMargin} max={40} /></LabeledControl>
          <PhoneValueRow label="Page numbers" value={<Switch size="sm" aria-label="Page numbers" checked={numbers} onChange={setNumbers} />} />
          <Button variant="accent" className="w-full" onClick={done}>Save as PDF</Button>
        </div>
      </PhonePage>
      <PhoneNav items={PLACES} currentPath="/docs" onNavigate={done} />
    </>
  )
}

function OpenMenu() {
  const [path, setPath] = useState('/')
  useEffect(() => {
    const press = setTimeout(() => document.querySelector('[data-mobile-tab="Chrome"]')?.click(), 300)
    return () => clearTimeout(press)
  }, [])
  return (
    <>
      <MobileHome sections={[{ title: 'Recents', files: FILES, onOpen: done, menu: fileMenu }]} />
      <PhoneNav items={PLACES} currentPath={path} onNavigate={setPath} />
    </>
  )
}

const VIEWS = { start: Start, browse: Browse, home: Home, files: Files, work: Work, sections: Sections, list: List, file: File, settings: () => <Browse settings />, form: Form, menu: OpenMenu }

export default function App({ variant = 'start' }) {
  const View = VIEWS[variant]
  return <View />
}
