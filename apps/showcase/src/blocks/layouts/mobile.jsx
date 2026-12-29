import { useState } from 'react'
import { ControlGroup, ControlSlider, useMobile } from '@kolkrabbi/kol-component'
import { MobileFiles, MobileHome, MobileWork, PhoneLayout, PhoneListRow } from '@kolkrabbi/kol-shell'
import Chassis from './chassis.jsx'

const HOUR = 3600000
const file = (id, name, photo, hours) => ({ id, name, thumb: `/samples/photos/${photo}.jpg`, modified: Date.now() - hours * HOUR, created: Date.now() - hours * 9 * HOUR })
const FILES = [file('harbour', 'Harbour', 'tt-01', 2), file('dawn', 'Dawn', 'tt-02', 26), file('small-room', 'Small room', 'tt-03', 75), file('shore', 'Shore', 'tt-04', 190)]
const PLACES = [{ path: '/', icon: 'home-nav', label: 'Home' }, { path: '/files', icon: 'file-nav', label: 'Files' }]
const TABS = [{ value: 'settings', label: 'Settings' }, { value: 'layers', label: 'Layers' }]
const LAYERS = [{ id: 'picture', icon: 'image', label: 'Picture' }, { id: 'ground', icon: 'frame', label: 'Ground' }]
const START = { home: { path: '/' }, list: { path: '/files' }, file: { path: '/', open: FILES[0], rest: 'min' }, rail: { path: '/', open: FILES[0], rest: 'half' } }

const Slider = ({ label, value, onChange }) => <ControlGroup aria-label={label} value={value} onChange={onChange} min={20} max={100} readout="text"><ControlSlider /></ControlGroup>

const ROWS = FILES.map((f) => ({ ...f, cover: f.thumb, glyph: 'image' }))

function OpenFile({ open, onOpen, onHome, start }) {
  const [rest, setRest] = useState(start)
  const [tab, setTab] = useState('settings')
  const [layer, setLayer] = useState('picture')
  const [size, setSize] = useState(80)
  const [opacity, setOpacity] = useState(100)
  const step = (by) => onOpen(FILES[(FILES.findIndex((f) => f.id === open.id) + by + FILES.length) % FILES.length])
  return (
    <MobileWork zoom title={open.name} onBack={onHome} onStep={step} more={[[{ label: 'Home', run: onHome }]]}
      rail={{
        label: 'Controls', rest, onRest: setRest, tabs: TABS, tab, onTab: setTab, flush: tab === 'layers',
        rows: tab === 'settings' ? [{ label: 'Size', control: <Slider label="Size" value={size} onChange={setSize} /> }, { label: 'Opacity', control: <Slider label="Opacity" value={opacity} onChange={setOpacity} /> }] : undefined,
        content: tab === 'layers' && LAYERS.map((l) => <PhoneListRow key={l.id} icon={l.icon} label={l.label} lit={l.id === layer} onClick={() => setLayer(l.id)} />),
      }}>
      <img src={open.thumb} alt={open.name} className="mx-auto" style={{ width: `${size}%`, opacity: opacity / 100 }} />
    </MobileWork>
  )
}

function Mobile({ variant }) {
  const start = START[variant]
  const [path, setPath] = useState(start.path)
  const [open, setOpen] = useState(start.open)
  if (open) return <OpenFile open={open} onOpen={setOpen} onHome={() => setOpen(null)} start={start.rest ?? 'min'} />
  return (
    <PhoneLayout places={PLACES} currentPath={path} onNavigate={setPath}>
      {path === '/files'
        ? <MobileFiles tabs={[{ value: 'mine', label: 'My files', files: ROWS }, { value: 'library', label: 'Library', files: ROWS.slice(2) }]} onOpen={setOpen} />
        : <MobileHome sections={[{ title: 'Start', presses: [{ label: 'Open the latest', icon: 'image', onClick: () => setOpen(FILES[0]) }, { label: 'All files', icon: 'folder', onClick: () => setPath('/files') }] }, { title: 'Recents', files: ROWS, onOpen: setOpen }]} />}
    </PhoneLayout>
  )
}

export default function App({ variant = 'home' }) {
  const mobile = useMobile()
  return mobile ? <Mobile variant={variant} /> : <Chassis variant={variant === 'file' || variant === 'rail' ? 'editor' : 'home'} />
}
