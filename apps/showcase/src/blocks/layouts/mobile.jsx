import { useRef, useState } from 'react'
import { ControlGroup, ControlSlider, LabeledControl, TabsRow, useMobile } from '@kolkrabbi/kol-component'
import { CatalogHome, PhoneLayout, PhoneListRow, PhoneRail, PhoneRow, PhoneTopBar } from '@kolkrabbi/kol-shell'
import Chassis from './chassis.jsx'

const HOUR = 3600000
const file = (id, name, photo, hours) => ({ id, name, thumb: `/samples/photos/${photo}.jpg`, modified: Date.now() - hours * HOUR, created: Date.now() - hours * 9 * HOUR })
const FILES = [file('harbour', 'Harbour', 'tt-01', 2), file('dawn', 'Dawn', 'tt-02', 26), file('small-room', 'Small room', 'tt-03', 75), file('shore', 'Shore', 'tt-04', 190)]
const PLACES = [{ path: '/', icon: 'home', label: 'Home' }, { path: '/files', icon: 'folder', label: 'Files' }]
const TABS = [{ value: 'settings', label: 'Settings' }, { value: 'layers', label: 'Layers' }]
const LAYERS = [{ id: 'picture', icon: 'image', label: 'Picture' }, { id: 'ground', icon: 'frame', label: 'Ground' }]
const START = { home: { path: '/' }, list: { path: '/files' }, file: { path: '/', open: FILES[0], rest: 'min' }, rail: { path: '/', open: FILES[0], rest: 'half' } }

const Slider = ({ label, value, onChange }) => (
  <LabeledControl horizontal label={label}><ControlGroup aria-label={label} value={value} onChange={onChange} min={20} max={100} readout="text"><ControlSlider /></ControlGroup></LabeledControl>
)

function OpenFile({ open, onOpen, onHome, start }) {
  const bar = useRef(null)
  const [rest, setRest] = useState(start)
  const [tab, setTab] = useState('settings')
  const [layer, setLayer] = useState('picture')
  const [size, setSize] = useState(80)
  const [opacity, setOpacity] = useState(100)
  const step = (by) => onOpen(FILES[(FILES.indexOf(open) + by + FILES.length) % FILES.length])
  return (
    <>
      <div className="flex h-[55%] items-end justify-center px-(--kol-phone-margin) mobile:md:pr-[376px] pt-[calc(var(--kol-safe-top)+var(--kol-phone-top)+16px)] pb-4">
        <img src={open.thumb} alt={open.name} className="max-h-full object-contain" style={{ width: `${size}%`, opacity: opacity / 100 }} />
      </div>
      <PhoneTopBar ref={bar} title={open.name} onStep={step} more={[[{ label: 'Home', run: onHome }]]} />
      <PhoneRail rest={rest} onRest={setRest} top={bar} bottomClear={16} tabs={<TabsRow variant="track" fill className="w-full" tabs={TABS} value={tab} onChange={setTab} />}>
        {tab === 'layers'
          ? LAYERS.map((l) => <PhoneListRow key={l.id} icon={l.icon} label={l.label} lit={l.id === layer} onClick={() => setLayer(l.id)} />)
          : (
            <div className="flex flex-col gap-4 px-(--kol-phone-margin) pt-2">
              <Slider label="Size" value={size} onChange={setSize} />
              <Slider label="Opacity" value={opacity} onChange={setOpacity} />
            </div>
          )}
      </PhoneRail>
    </>
  )
}

function Mobile({ variant }) {
  const start = START[variant]
  const [path, setPath] = useState(start.path)
  const [open, setOpen] = useState(start.open)
  if (open) return <PhoneLayout><OpenFile open={open} onOpen={setOpen} onHome={() => setOpen(null)} start={start.rest ?? 'min'} /></PhoneLayout>
  const list = path === '/files'
  return (
    <PhoneLayout places={PLACES} currentPath={path} onNavigate={setPath} title={list ? 'Files' : undefined}>
      {list
        ? FILES.map((f) => <PhoneRow key={f.id} title={f.name} sub={new Date(f.modified).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })} lead={<img src={f.thumb} alt="" className="size-10 rounded-(--kol-radius-4) object-cover" />} onClick={() => setOpen(f)} />)
        : <CatalogHome title="Recents" cards={FILES} cardProps={{ onOpen: setOpen }} sections={[{ title: 'Start', presses: [{ label: 'Open the latest', icon: 'image', onClick: () => setOpen(FILES[0]) }, { label: 'All files', icon: 'folder', onClick: () => setPath('/files') }] }]} />}
    </PhoneLayout>
  )
}

export default function App({ variant = 'home' }) {
  const mobile = useMobile()
  return mobile ? <Mobile variant={variant} /> : <Chassis variant={variant === 'file' || variant === 'rail' ? 'editor' : 'home'} />
}
