import { useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { AppClassic, PageShell } from '@kolkrabbi/kol-shell'
import { SiteLayout } from '@kolkrabbi/kol-framework'
import { Button, ButtonGroup, Divider, MenuDropdown, LabeledControl, LabeledControlSection, SectionText, Rail, RailHeader, RailHint, RailNav, SettingsFooter, SettingsPanel, SettingsSections, Table, TabsRow, useRailKey } from '@kolkrabbi/kol-component'
import logomark from '@kolkrabbi/kol-identity/svg/kolkrabbi/kolkrabbi-logomark.svg?url'
import { useSubPath } from '../subpath.js'
import VariantRows from '../VariantRows.jsx'

const BASE = '/rails'
const cap = (v) => v[0].toUpperCase() + v.slice(1)
const opts = (xs) => xs.map((v) => ({ value: v.toLowerCase().replace(/\s+/g, '-'), label: v }))

const APP = {
  name: 'Rails',
  subtitle: 'Every rail on one frame',
  logomark,
  defaultTheme: 'dark',
  about: 'The reference for the rails every tool has: the nav rail on the left, the settings rail on comma, and on each page the patch rail on P, the page settings on H and the bottom rail on E. The pages are placeholders; the rails are the product.',
  links: [{ label: 'Design system', url: 'https://ui.kolkrabbi.io' }],
}

const PAGES = [
  { icon: 'rack-v', path: '/stage', label: 'Stage' },
  { icon: 'desktop', path: '/rack', label: 'Rack' },
]
const pageOf = (path) => PAGES.find((p) => p.path === path) ?? PAGES[0]

const SHORTCUTS = [
  { section: 'Rails', items: [
    { id: 'patch', label: 'Patch table', combo: 'P' },
    { id: 'page', label: 'Page settings', combo: 'H' },
    { id: 'bottom', label: 'Bottom rail', combo: 'E' },
    { id: 'settings', label: 'Settings', combo: ',' },
  ] },
  { section: 'Navigate', items: [
    { id: 'pages', label: 'Pages', combo: '⌥ 1–9' },
    { id: 'rail', label: 'Hide rail', combo: '\\' },
    { id: 'search', label: 'Search', combo: '⌘ K' },
  ] },
  { section: 'Help', items: [{ id: 'sheet', label: 'Every shortcut', combo: 'S' }] },
]

const TYPES = opts(['Scanline', 'Halftone', 'Grain'])
const PRESETS = opts(['Default', 'Spaced drift', 'Tight'])
const MODULES = opts(['Clock', 'LFO', 'Mixer', 'Output', 'Noise'])
const PORTS = opts(['out', 'cv', 'gate'])
const DEFAULTS = { aspect: '4:5', grid: true, autoplay: false }

const CABLE_ROWS = [['Clock', 'out', 'LFO', 'cv'], ['LFO', 'out', 'Mixer', 'cv'], ['Noise', 'out', 'Mixer', 'gate'], ['Mixer', 'out', 'Output', 'cv']]
const CABLE_COLUMNS = [
  { accessor: 'from', header: 'From' },
  { accessor: 'out', header: 'Out' },
  { accessor: 'to', header: 'To' },
  { accessor: 'in', header: 'In' },
  { accessor: 'remove', header: '', className: 'w-8' },
]
function PatchRail({ open, onClose, tier }) {
  const [cables, setCables] = useState(CABLE_ROWS)
  const [add, setAdd] = useState({ from: 'clock', fromPort: 'out', to: 'lfo', toPort: 'cv' })
  const pick = (k) => (v) => setAdd((a) => ({ ...a, [k]: v }))
  const rows = cables.map(([from, out, to, into], i) => ({ id: `${from}-${out}-${to}-${into}-${i}`, from, out, to, in: into, remove: <Button variant="ghost" iconOnly="x" aria-label={`Remove ${from} ${out} to ${to} ${into}`} onClick={() => setCables((cs) => cs.filter((_, j) => j !== i))} /> }))
  return (
    <Rail role="patch" open={open} onClose={onClose} variant={tier} header={<RailHeader title="Patch table" />} footer={<SettingsFooter onReset={() => setCables([])} />}>
      <div className="flex flex-col gap-6">
        <LabeledControlSection label="Patch matrix">
          {cables.length === 0 ? <RailHint>No cables.</RailHint> : <Table variant="simple" compact width="column" columns={CABLE_COLUMNS} rows={rows} className="w-full" />}
        </LabeledControlSection>
        <Divider />
        <LabeledControlSection label="Add a cable">
          <LabeledControl label="From" align="fill" labelWidth="auto">
            <div className="flex w-full gap-2">
              <MenuDropdown size="xs" className="flex-1 min-w-0" options={MODULES} value={add.from} onChange={pick('from')} ariaLabel="From module" />
              <MenuDropdown size="xs" className="w-24" options={PORTS} value={add.fromPort} onChange={pick('fromPort')} ariaLabel="From port" />
            </div>
          </LabeledControl>
          <LabeledControl label="To" align="fill" labelWidth="auto">
            <div className="flex w-full gap-2">
              <MenuDropdown size="xs" className="flex-1 min-w-0" options={MODULES} value={add.to} onChange={pick('to')} ariaLabel="To module" />
              <MenuDropdown size="xs" className="w-24" options={PORTS} value={add.toPort} onChange={pick('toPort')} ariaLabel="To port" />
            </div>
          </LabeledControl>
          <ButtonGroup columns={1} className="mt-2">
            <Button size="xs" onClick={() => setCables((cs) => [...cs, [cap(add.from), add.fromPort, cap(add.to), add.toPort]])}>Add cable</Button>
          </ButtonGroup>
        </LabeledControlSection>
      </div>
    </Rail>
  )
}

const STAGE_PARAMS = [['cells', 'Cells', 0, 64, 0], ['angle', 'Angle', 0, 360, 180], ['scale', 'Scale', 0, 200, 0], ['repeat', 'Repeat', 0, 100, 45], ['speed', 'Speed', 0, 100, 50]]
const MARKS = [
  ['Gen Hifi', ['p1', 'p2', 'p3', 'p4', 'spd', 'amp', 'dty', 'ofs']],
  ['Dither', ['spd', 'size', 'gap', 'scl', 'ctr', 'ang', 'int', 'blur']],
  ['Magneto', ['dryCV', 'spdCV', 'recCV', 'rptCV', 'sclCV', 'ofsCV', 'sprng', 'cutCV', 'wowCV']],
]
const MARKS_ON = new Set(['Dither size', 'Dither scl', 'Dither ang', 'Magneto spdCV', 'Magneto rptCV'])
function PageRail({ open, onClose, tier, title }) {
  const stage = title === 'Stage'
  const [tab, setTab] = useState('stage')
  const PARAM_RESET = Object.fromEntries(STAGE_PARAMS.map(([k, , , , v]) => [k, v]))
  const [params, setParams] = useState(PARAM_RESET)
  const [marks, setMarks] = useState(MARKS_ON)
  const RACK_RESET = { type: 'scanline', preset: 'default', loop: true, mirror: false }
  const [src, setSrc] = useState(RACK_RESET)
  const set = (k) => (v) => setSrc((s) => ({ ...s, [k]: v }))
  const reset = () => { setParams(PARAM_RESET); setMarks(MARKS_ON); setSrc(RACK_RESET) }
  const stageSections = tab === 'stage'
    ? [{ label: 'Parameters', rows: STAGE_PARAMS.map(([k, label, min, max]) => ({ label, type: 'slider', min, max, step: 1, value: params[k], onChange: (v) => setParams((p) => ({ ...p, [k]: v })) })) }]
    : MARKS.map(([mod, keys]) => ({ label: mod, rows: keys.map((k) => ({ label: k, type: 'switch', on: marks.has(`${mod} ${k}`), onChange: (on) => setMarks((m) => { const n = new Set(m); if (on) n.add(`${mod} ${k}`); else n.delete(`${mod} ${k}`); return n }) })) }))
  const rackSections = [
    { label: 'Source', rows: [
      { label: 'Type', type: 'choice', options: TYPES, value: src.type, onChange: set('type') },
      { label: 'Preset', type: 'choice', options: PRESETS, value: src.preset, onChange: set('preset') },
    ] },
    { label: 'Motion', rows: [
      { label: 'Loop', type: 'switch', on: src.loop, onChange: set('loop') },
      { label: 'Mirror', type: 'switch', on: src.mirror, onChange: set('mirror') },
    ] },
  ]
  return (
    <SettingsPanel open={open} onClose={onClose} variant="rail" tier={tier} role="page" title={title} footer={<SettingsFooter onReset={reset} />}>
      {stage && <TabsRow variant="text" size={12} tracked overflow="wrap" className="gap-x-6" tabs={[{ value: 'stage', label: 'Stage' }, { value: 'marks', label: 'Marks' }]} value={tab} onChange={setTab} ariaLabel="Page tabs" />}
      <SettingsSections divided sections={stage ? stageSections : rackSections} />
    </SettingsPanel>
  )
}

const CASE_ROWS = [['Row 1', '1U', '104hp'], ['Row 2', '3U', '96hp'], ['Row 3', '3U', '98hp'], ['Row 4', '3U', '94hp'], ['Row 5', '1U', '88hp']]
const VIEWS = [{ id: 'edit', label: 'Edit', icon: 'edit' }, { id: 'rack', label: 'Rack', icon: 'rack-v' }, { id: 'library', label: 'Library', icon: 'nav-library' }]
function BottomRail({ open, onClose, tier }) {
  const [tab, setTab] = useState('edit')
  const [rows, setRows] = useState(CASE_ROWS)
  const view = VIEWS.find((v) => v.id === tab)
  const columns = [{ accessor: 'name', header: 'Row' }, { accessor: 'u', header: 'Height' }, { accessor: 'hp', header: 'Width' }, { accessor: 'remove', header: '', className: 'w-8' }]
  const caseRows = rows.map(([name, u, hp]) => ({ id: name, name, u, hp, remove: <Button variant="ghost" iconOnly="x" aria-label={`Remove ${name}`} onClick={() => setRows((rs) => rs.filter((r) => r[0] !== name))} /> }))
  return (
    <Rail role="bottom" open={open} onClose={onClose} variant={tier} nav={<RailNav items={VIEWS} value={tab} onChange={setTab} />} header={<RailHeader title={view.label} />}>
      {tab === 'edit' ? (
        <div className="grid min-w-0 grid-cols-1 gap-8 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <LabeledControlSection label="Case">
            <Table variant="simple" compact width="column" columns={columns} rows={caseRows} className="w-full" />
            <div className="flex items-center gap-2">
              <Button size="xs" variant="primary" onClick={() => setRows((rs) => [...rs, [`Row ${rs.length + 1}`, '1U', '104hp']])}>Add 1U row</Button>
              <Button size="xs" variant="primary" onClick={() => setRows((rs) => [...rs, [`Row ${rs.length + 1}`, '3U', '104hp']])}>Add 3U row</Button>
            </div>
          </LabeledControlSection>
          <LabeledControlSection label="Parked">
            <RailHint>Nothing parked. A module sent to the bench waits here until it returns to the rack.</RailHint>
          </LabeledControlSection>
        </div>
      ) : (
        <div className="flex h-full items-center justify-center kol-mono-12 text-meta">{view.label}: the view fills the height</div>
      )}
    </Rail>
  )
}

function Page({ label, open, toggle, variants }) {
  const rows = [['patch', 'Patch table', 'P'], ['page', 'Page settings', 'H'], ['bottom', 'Bottom rail', 'E']]
  return (
    <PageShell mode="fixed" className="gap-10 [--kol-page-header-mb:0]">
      {variants}
      <SectionText level="page" headline={label.toUpperCase()} />
      <div className="flex flex-wrap gap-2">
        {rows.map(([id, text, key]) => (
          <Button key={id} size="xs" variant="primary" aria-expanded={open[id]} onClick={() => toggle(id)}>{text}<span className="ml-2 opacity-50">{key}</span></Button>
        ))}
      </div>
      <div className="flex-1 min-h-0 rounded border border-dashed border-oq-12" />
    </PageShell>
  )
}

function useRails() {
  const [open, setOpen] = useState({ patch: false, page: false, bottom: false, settings: false })
  const toggle = (k) => setOpen((o) => ({ ...o, [k]: !o[k] }))
  const close = (k) => () => setOpen((o) => ({ ...o, [k]: false }))
  useRailKey('patch', () => toggle('patch'))
  useRailKey('page', () => toggle('page'))
  useRailKey('bottom', () => toggle('bottom'))
  return { open, toggle, close }
}

function PageRails({ open, close, tier, label }) {
  return (
    <>
      <PatchRail open={open.patch} onClose={close('patch')} tier={tier} />
      <PageRail open={open.page} onClose={close('page')} tier={tier} title={label} />
      <BottomRail open={open.bottom} onClose={close('bottom')} tier={tier} />
    </>
  )
}

const RAIL_KEY = 'rails:rail'
const loadRail = () => { try { return localStorage.getItem(RAIL_KEY) === 'site' ? 'site' : 'app' } catch { return 'app' } }

function AppFrame({ variants }) {
  const [path, navigate] = useSubPath(BASE)
  const [prefs, setPrefs] = useState(DEFAULTS)
  const set = (k) => (v) => setPrefs((p) => ({ ...p, [k]: v }))
  const { open, toggle, close } = useRails()
  const page = pageOf(path)
  return (
    <>
      <AppClassic
        step="pages"
        app={APP}
        items={PAGES}
        currentPath={path}
        onNavigate={navigate}
        shortcuts={SHORTCUTS}
        dev={{ tabs: [] }}
        settings={{
          sections: [
            { label: 'Defaults', rows: [
              { label: 'Default aspect', type: 'choice', options: ['1:1', '4:5', '16:9'].map((v) => ({ value: v, label: v })), value: prefs.aspect, onChange: set('aspect') },
              { label: 'Show grid', type: 'switch', on: prefs.grid, onChange: set('grid') },
            ] },
            { label: 'Transport', rows: [{ label: 'Autoplay', type: 'switch', on: prefs.autoplay, onChange: set('autoplay') }] },
          ],
          tone: 'secondary',
          themeIn: 'drawer',
          drawer: { onReset: () => setPrefs(DEFAULTS) },
        }}
      >
        <Page label={page.label} open={open} toggle={toggle} variants={variants} />
      </AppClassic>
      <PageRails open={open} close={close} label={page.label} />
    </>
  )
}

const TREE = PAGES.map((p) => ({ id: p.path.slice(1), label: p.label, icon: p.icon, to: `${BASE}${p.path}` }))
function SitePage({ open, toggle, variants }) {
  const [path] = useSubPath(BASE)
  return <Page label={pageOf(path).label} open={open} toggle={toggle} variants={variants} />
}
function SiteFrame({ variants }) {
  const [prefs, setPrefs] = useState(DEFAULTS)
  const set = (k) => (v) => setPrefs((p) => ({ ...p, [k]: v }))
  const { open, toggle, close } = useRails()
  useRailKey('settings', () => toggle('settings'))
  const bottom = [{ id: 'settings', label: 'Settings', icon: 'nav-settings', onSelect: () => toggle('settings'), active: open.settings }]
  const [path] = useSubPath(BASE)
  const label = pageOf(path).label
  return (
    <>
      <Routes>
        <Route element={<SiteLayout navTree={TREE} sideNav={{ bottomItems: bottom }} pageWash="var(--kol-fg-02)" />}>
          {PAGES.map((p) => <Route key={p.path} path={p.path.slice(1)} element={<SitePage open={open} toggle={toggle} variants={variants} />} />)}
          <Route path="*" element={<Navigate to={`${BASE}/stage`} replace />} />
        </Route>
      </Routes>
      <PageRails open={open} close={close} tier="site" label={label} />
      <SettingsPanel open={open.settings} onClose={close('settings')} variant="rail" tier="site" title="Settings" footer={<SettingsFooter onReset={() => setPrefs(DEFAULTS)} />}>
        <SettingsSections divided sections={[
          { label: 'Defaults', rows: [
            { label: 'Default aspect', type: 'choice', options: ['1:1', '4:5', '16:9'].map((v) => ({ value: v, label: v })), value: prefs.aspect, onChange: set('aspect') },
            { label: 'Show grid', type: 'switch', on: prefs.grid, onChange: set('grid') },
          ] },
          { label: 'Transport', rows: [{ label: 'Autoplay', type: 'switch', on: prefs.autoplay, onChange: set('autoplay') }] },
        ]} />
      </SettingsPanel>
    </>
  )
}

export default function App() {
  const [rail, setRailState] = useState(loadRail)
  const setRail = (v) => { setRailState(v); try { localStorage.setItem(RAIL_KEY, v) } catch {   } }
  const variants = <VariantRows axes={[{ key: 'rail', label: 'Rail', options: [{ value: 'app', label: 'App' }, { value: 'site', label: 'Site' }] }]} value={{ rail }} onChange={(_, v) => setRail(v)} />
  return rail === 'site' ? <SiteFrame variants={variants} /> : <AppFrame variants={variants} />
}
