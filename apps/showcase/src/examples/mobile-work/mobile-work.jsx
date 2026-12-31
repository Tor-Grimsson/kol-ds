import { useState } from 'react'
import { Button, ControlGroup, ControlSlider, InputGroup, MenuDropdown, ToggleGroup } from '@kolkrabbi/kol-component'
import { MobileWork } from '@kolkrabbi/kol-shell'

export const title = 'Work, a picture'
export const text = 'The picture fills the screen behind the controls. Drag it, or make it bigger with two fingers, and it goes behind the top row. The rail has the tools joined and one blue button, then tabs, then one control to a row.'
export const fill = true
export const height = 844

const PHOTOS = ['tt-01', 'tt-04', 'tt-06']
const THEMES = ['KOL', 'Kolbox', 'Paper'].map((v) => ({ value: v, label: v }))
const PALETTES = ['Analogous', 'Triad', 'Mono'].map((v) => ({ value: v, label: v }))

function Field({ label, value, options, onChange }) {
  const step = (d) => onChange(options[(options.findIndex((o) => o.value === value) + d + options.length) % options.length].value)
  return (
    <InputGroup size="xs" aria-label={label} className="min-w-0 flex-1">
      <Button variant="primary" iconOnly="chevron-left" aria-label={`Previous ${label}`} onClick={() => step(-1)} />
      <MenuDropdown className="min-w-0 flex-1" value={value} options={options} onChange={onChange} />
      <Button variant="primary" iconOnly="chevron-right" aria-label={`Next ${label}`} onClick={() => step(1)} />
    </InputGroup>
  )
}

export default function Example() {
  const [at, setAt] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [theme, setTheme] = useState('KOL')
  const [palette, setPalette] = useState('Analogous')
  const [rolls, setRolls] = useState(['ground'])
  const [size, setSize] = useState(62)
  const [tab, setTab] = useState('generate')
  const step = (d) => setAt((i) => (i + d + PHOTOS.length) % PHOTOS.length)
  return (
    <div className="relative mx-auto h-[844px] w-[390px] max-w-full overflow-hidden [contain:paint]" data-mobile-frame>
      <MobileWork title="Packing" sub="Penrose" nameLabel="Choose a piece" onName={() => {}} onBack={() => {}} onStep={step} primary={{ label: 'Export', icon: 'download', onPress: () => {} }}
        more={[[{ label: 'Rename', run: () => {} }, { label: 'Duplicate', run: () => {} }]]} zoom
        rail={{
          tools: [
            { icon: playing ? 'pause' : 'play', label: playing ? 'Pause' : 'Play', onPress: () => setPlaying(!playing) },
            { icon: 'refresh', label: 'Loop length', text: '4 s', menu: [[{ label: '2 seconds' }, { label: '4 seconds', checked: true }, { label: '8 seconds' }]] },
            { icon: 'undo', label: 'Undo', disabled: true },
            { icon: 'redo', label: 'Redo', disabled: true },
          ],
          action: { label: 'Roll', icon: 'dices', onPress: () => step(1) },
          tabs: ['Generate', 'Style', 'Animation', 'Randomiser'].map((t) => ({ value: t.toLowerCase(), label: t })), tab, onTab: setTab,
          rows: [
            { label: 'Theme', control: <Field label="theme" value={theme} options={THEMES} onChange={setTheme} /> },
            { label: 'Palette', control: <><Field label="palette" value={palette} options={PALETTES} onChange={setPalette} /><Button variant="primary" iconOnly="dices" aria-label="Roll the palette" onClick={() => setPalette(PALETTES[Math.floor(Math.random() * 3)].value)} /></> },
            { label: 'Rolls', control: <ToggleGroup variant="multiple" ariaLabel="Rolls" className="w-full" value={rolls} onChange={setRolls} options={[{ value: 'ground', label: 'Ground' }, { value: 'form', label: 'Form' }, { value: 'accent', label: 'Accent' }]} /> },
            { label: 'Size', control: <ControlGroup aria-label="Size" value={size} onChange={setSize} min={0} max={100} readout="text"><ControlSlider /></ControlGroup> },
          ],
        }}>
        <img src={`/samples/photos/${PHOTOS[at]}.jpg`} alt="" className="block aspect-square w-full rounded-(--kol-radius-8) object-cover" />
      </MobileWork>
    </div>
  )
}
