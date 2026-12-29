import { useRef, useState } from 'react'
import { Button, ControlGroup, ControlSlider, MenuDropdown, Input, InputGroup, LabeledControl, ToggleGroup } from '@kolkrabbi/kol-component'
import { PhoneButton, PhoneCatalog, PhoneHoldButton, PhoneRail, PhoneTopBar } from '@kolkrabbi/kol-shell'

export const title = 'A phone screen'
export const text = 'The top bar, the rail at its three rests, the catalog from the name and a hold button in the head. Drag the handle, tap the name, and hold Roll.'
export const fill = true
export const height = 480

const BLENDS = ['Normal', 'Multiply', 'Screen', 'Overlay'].map((b) => ({ value: b, label: b }))
const PIECES = [
  { key: 'shapes', label: 'Shapes', icon: 'circle', sub: [{ key: 'orbit', label: 'Orbit' }, { key: 'grid', label: 'Grid' }, { key: 'wave', label: 'Wave' }] },
  { key: 'type', label: 'Type', icon: 'type', sub: [{ key: 'poster', label: 'Poster' }, { key: 'ticker', label: 'Ticker' }] },
]

export default function Example() {
  const bar = useRef(null)
  const [rest, setRest] = useState('half')
  const [piece, setPiece] = useState(PIECES[0].sub[0])
  const [catalog, setCatalog] = useState(false)
  const [tab, setTab] = useState('shape')
  const [playing, setPlaying] = useState(false)
  const [size, setSize] = useState(60)
  const [spin, setSpin] = useState(0)
  const [blend, setBlend] = useState('Normal')
  const [name, setName] = useState('Orbit')
  const step = (dir) => setBlend((b) => BLENDS[(BLENDS.findIndex((o) => o.value === b) + dir + BLENDS.length) % BLENDS.length].value)
  const roll = (what) => () => { if (what !== 'spin') setSize(20 + Math.round(Math.random() * 80)); if (what !== 'size') setSpin(Math.round(Math.random() * 360)) }
  const rows = PIECES.map((s) => ({ ...s, sub: s.sub.map((r) => ({ ...r, active: r.key === piece.key, run: () => setPiece(r) })) }))
  return (
    <div className="relative mx-auto h-[480px] w-[390px] overflow-hidden [contain:paint]" data-phone-frame>
      <div className="absolute inset-0 flex items-center justify-center bg-surface-primary" data-stage>
        <div className="aspect-square rounded-[40%] bg-accent-primary" style={{ width: `${size}%`, rotate: `${spin}deg` }} />
      </div>
      <PhoneTopBar ref={bar} title={piece.label} sub="Shapes" nameLabel="Choose a piece" onName={() => setCatalog(true)}
        onStep={() => {}} primary={{ label: 'Export', onPress: () => {} }}
        more={[[{ label: 'Duplicate', run: () => {} }, { label: 'Rename', run: () => {} }], [{ label: 'Home', run: () => {} }]]} />
      <PhoneRail rest={rest} onRest={setRest} top={bar}
        catalog={catalog ? <PhoneCatalog rows={rows} title="Choose a piece" onPicked={() => setCatalog(false)} onClose={() => setCatalog(false)} /> : null}
        onCloseCatalog={() => setCatalog(false)}
        head={<>
          <PhoneButton icon={playing ? 'pause' : 'play'} label={playing ? 'Pause' : 'Play'} onClick={() => setPlaying(!playing)} />
          <PhoneButton icon="undo" label="Undo" />
          <PhoneButton icon="redo" label="Redo" disabled />
          <span className="flex-1" />
          <PhoneHoldButton label="Roll" icon="dices" rows={[{ label: 'Roll all', run: roll('all') }, { label: 'Roll size', run: roll('size') }, { label: 'Roll spin', run: roll('spin') }]} />
        </>}
        tabs={<ToggleGroup ariaLabel="Section" className="w-full" options={[{ value: 'shape', label: 'Shape' }, { value: 'colour', label: 'Colour' }]} value={tab} onChange={setTab} />}>
        <div className="flex flex-col gap-4 px-(--kol-phone-margin) pt-2">
          <LabeledControl horizontal label="Size"><ControlGroup aria-label="Size" value={size} onChange={setSize} min={10} max={100} readout="text"><ControlSlider /></ControlGroup></LabeledControl>
          <LabeledControl horizontal label="Spin"><ControlGroup aria-label="Spin" value={spin} onChange={setSpin} min={0} max={360} readout="text"><ControlSlider /></ControlGroup></LabeledControl>
          <InputGroup size="xs" aria-label="Blend" className="w-full">
            <Button variant="primary" iconOnly="chevron-left" aria-label="Previous blend" onClick={() => step(-1)} />
            <MenuDropdown className="min-w-0 flex-1" value={blend} options={BLENDS} onChange={setBlend} />
            <Button variant="primary" iconOnly="chevron-right" aria-label="Next blend" onClick={() => step(1)} />
          </InputGroup>
          <Input value={name} onChange={(e) => setName(e.target.value)} aria-label="Name" />
          <Button onClick={() => { setSize(60); setSpin(0) }}>Reset</Button>
        </div>
      </PhoneRail>
    </div>
  )
}
