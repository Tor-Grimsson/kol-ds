import { useState } from 'react'
import { Button, Input, LabeledControl, LabeledControlSection, MenuDropdown, TabsRow, WindowFrame } from '@kolkrabbi/kol-component'
import { Opens, clipFrame } from '../../samples/windows.jsx'

export const title = 'Export a clip'
export const text = 'Written from the window itself: KOL controls as its content, and the output as data.'

const SIZES = { '1:1': [1080, 1080], '4:5': [1080, 1350], '9:16': [1080, 1920], '16:9': [1920, 1080] }
const COLOURS = { paper: { ink: '#111111', ground: '#ffffff' }, ink: { ink: '#ffffff', ground: '#111111' } }
const FORMATS = [{ value: 'mp4', label: 'MP4' }, { value: 'gif', label: 'GIF' }]
const INKS = [{ value: 'paper', label: 'Black on white' }, { value: 'ink', label: 'White on black' }]

export default function Example({ seconds = 3 }) {
  const [o, setO] = useState({ format: 'mp4', name: 'Loop', size: '16:9', colours: 'paper', fps: '30' })
  const set = (key) => (value) => setO((was) => ({ ...was, [key]: value }))
  const [w, h] = SIZES[o.size]
  return (
    <Opens label="Export a clip">
      {(close) => (
        <WindowFrame movable="clip-export" title="Export" kind={`${seconds} s`} dataWindow="clip-export" onClose={close}
          output={{ title: 'First frame', src: clipFrame({ w, h, ...COLOURS[o.colours] }), alt: `The first frame of ${o.name}`, aspect: `${w} / ${h}`, line: true, caption: `${seconds * o.fps} frames`, size: `${w} × ${h} px` }}
          footer={<><Button className="ml-auto" onClick={close}>Cancel</Button><Button variant="accent" iconLeft="download" onClick={close}>Export</Button></>}>
          <LabeledControlSection variant="window" label="File">
            <LabeledControl label="Format"><TabsRow variant="track" choice ariaLabel="Format" className="w-full" tabs={FORMATS} value={o.format} onChange={set('format')} /></LabeledControl>
            <LabeledControl label="Name"><Input size="xs" aria-label="File name" value={o.name} onChange={(e) => set('name')(e.target.value)} className="w-full" /></LabeledControl>
          </LabeledControlSection>
          <LabeledControlSection variant="window" label="Picture">
            <LabeledControl label="Size"><TabsRow variant="track" choice ariaLabel="Size" className="w-full" tabs={Object.keys(SIZES).map((k) => ({ value: k, label: k }))} value={o.size} onChange={set('size')} /></LabeledControl>
            <LabeledControl label="Colours"><TabsRow variant="track" choice ariaLabel="Colours" className="w-full" tabs={INKS} value={o.colours} onChange={set('colours')} /></LabeledControl>
            <LabeledControl label="Frames a second"><MenuDropdown fused={false} className="w-full" ariaLabel="Frames a second" value={o.fps} options={['24', '25', '30'].map((v) => ({ value: v, label: v }))} onChange={set('fps')} /></LabeledControl>
          </LabeledControlSection>
        </WindowFrame>
      )}
    </Opens>
  )
}
