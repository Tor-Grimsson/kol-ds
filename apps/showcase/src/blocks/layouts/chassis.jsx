import { useRef, useState } from 'react'
import { Button, ChassisEditor, HomeRail, LeftRail, Menu, RailSwitcher, RailTweaks, useMobile } from '@kolkrabbi/kol-component'
import { BrowserTopBar, ChassisHome, EditorRightRail, PhoneLayout, PhoneListRow, ToolRail } from '@kolkrabbi/kol-shell'

const HOUR = 3600000
const file = (id, name, photo, hours) => ({ id, name, thumb: `/samples/photos/${photo}.jpg`, modified: Date.now() - hours * HOUR, created: Date.now() - hours * 9 * HOUR })
const FILES = [file('harbour', 'Harbour', 'tt-01', 2), file('dawn', 'Dawn', 'tt-02', 26), file('small-room', 'Small room', 'tt-03', 75), { ...file('shore', 'Shore', 'tt-04', 190), media: <img src="/samples/photos/tt-04.jpg" alt="" className="size-full object-cover" /> }]

const PLACES = [
  { path: '/recents', icon: 'clock', label: 'Recents', files: FILES.slice(0, 2) },
  { path: '/files', icon: 'folder', label: 'Files', files: FILES },
]
const LAYERS = [{ id: 'picture', icon: 'image', label: 'Picture' }, { id: 'ground', icon: 'frame', label: 'Ground' }]
const TOOLS = [{ id: 'select', icon: 'pointer-node', label: 'Select', kbd: 'V' }, { id: 'hand', icon: 'hand', label: 'Hand', kbd: 'H' }, { id: 'text', icon: 'font', label: 'Text', kbd: 'T' }]
const SETTINGS = {
  Size: { section: 'Picture', editor: 'range', min: 20, max: 100, default: 80, unit: '%' },
  Opacity: { section: 'Picture', editor: 'range', min: 0, max: 100, default: 100, unit: '%' },
}

const sectionsOf = (onOpen, onPlace) => [
  { title: 'Start', presses: [{ label: 'Open the latest', icon: 'image', accent: true, onClick: () => onOpen(FILES[0]) }, { label: 'Recents', icon: 'clock', onClick: () => onPlace('/recents') }] },
  { title: 'Pictures', count: FILES.length, more: { onClick: () => onPlace('/files') }, cards: FILES.slice(0, 3).map((f) => ({ id: f.id, name: f.name, src: f.thumb, onClick: () => onOpen(f) })) },
]

function Home({ place, onPlace, onOpen }) {
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(new Set())
  const files = place.files.filter((f) => f.name.toLowerCase().includes(query.toLowerCase()))
  return (
    <div className="h-dvh">
      <ChassisHome title={place.label} sections={sectionsOf(onOpen, onPlace)} cards={files} cardProps={{ onOpen }}
        selected={selected} onSelect={setSelected} scope={place.path}
        sidebar={<HomeRail title="Home" query={query} onQueryChange={setQuery} starred={null} account={{ name: 'Ada Berg', initial: 'A' }}
          items={PLACES.map((p) => ({ id: p.path, icon: p.icon, label: p.label, count: p.files.length, selected: p === place, onClick: () => onPlace(p.path) }))} />}
        topBar={<BrowserTopBar crumbs={[place.label]} actions={<Button size="xs" variant="primary" onClick={() => onOpen(FILES[0])}>Open the latest</Button>} />} />
    </div>
  )
}

function Editor({ open, onHome, layer, onLayer, values, onChange, picture }) {
  const [tool, setTool] = useState('select')
  const [menu, setMenu] = useState(false)
  const mark = useRef(null)
  return (
    <div className="flex h-dvh overflow-hidden">
      <RailSwitcher ref={mark} markOpen={menu} onMark={() => setMenu(!menu)} value="file" onSelect={(r) => r.value === 'home' && onHome()}
        items={[{ value: 'file', icon: 'file', label: 'File' }, { value: 'home', icon: 'home', label: 'Home' }]} />
      <Menu aria-label="Main menu" anchor={mark} open={menu} onClose={() => setMenu(false)} placement="right-start" onSelect={(r) => r.run()}
        groups={[[{ label: 'Home', icon: 'home', run: onHome }]]} />
      <div className="h-full min-w-0 flex-1">
        <ChassisEditor docked toolbar={<ToolRail tools={TOOLS} value={tool} onChange={setTool} />}
          left={<LeftRail file={open.name} place="Files" layers={LAYERS.map((l) => ({ ...l, depth: 0, selected: l.id === layer, onClick: () => onLayer(l.id) }))} />}
          right={<EditorRightRail title={LAYERS.find((l) => l.id === layer).label}>{layer === 'picture' && <RailTweaks spec={SETTINGS} values={values} onChange={onChange} />}</EditorRightRail>}>
          {picture}
        </ChassisEditor>
      </div>
    </div>
  )
}

function Phone({ place, onPlace, open, onOpen, layer, onLayer, values, onChange, picture }) {
  const [rail, setRail] = useState(null)
  const content = {
    Layers: LAYERS.map((l) => <PhoneListRow key={l.id} icon={l.icon} label={l.label} lit={l.id === layer} onClick={() => onLayer(l.id)} />),
    Settings: <RailTweaks spec={SETTINGS} values={values} onChange={onChange} />,
  }
  if (!open) return (
    <PhoneLayout places={PLACES} currentPath={place.path} onNavigate={onPlace}>
      <ChassisHome title={place.label} sections={sectionsOf(onOpen, onPlace)} cards={place.files} cardProps={{ onOpen }} />
    </PhoneLayout>
  )
  return (
    <PhoneLayout bar={{ title: open.name, start: 'back', onStart: () => onOpen(null) }} rail={rail && { title: rail, content: content[rail], onClose: () => setRail(null), flush: rail === 'Layers' }}
      foot={[{ icon: 'layers', label: 'Layers', onClick: () => setRail('Layers') }, { icon: 'settings-sliders', label: 'Settings', onClick: () => setRail('Settings') }]}>
      {picture}
    </PhoneLayout>
  )
}

export default function Chassis({ variant = 'home' }) {
  const phone = useMobile()
  const [open, setOpen] = useState(variant === 'editor' ? FILES[0] : null)
  const [path, setPath] = useState('/files')
  const [layer, setLayer] = useState('picture')
  const [values, setValues] = useState({ Size: 80, Opacity: 100 })
  const place = PLACES.find((p) => p.path === path)
  const picture = open && (
    <div className="flex h-full items-center justify-center p-8">
      <img src={open.thumb} alt={open.name} className="max-h-full object-contain" style={{ width: `${values.Size}%`, opacity: values.Opacity / 100 }} />
    </div>
  )
  const shared = { open, picture, layer, onLayer: setLayer, values, onChange: (key, value) => setValues({ ...values, [key]: value }) }
  if (phone) return <Phone {...shared} place={place} onPlace={setPath} onOpen={setOpen} />
  return open ? <Editor {...shared} onHome={() => setOpen(null)} /> : <Home place={place} onPlace={setPath} onOpen={setOpen} />
}
