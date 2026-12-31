import { useState } from 'react'
import { PickerFill } from '@kolkrabbi/kol-component'

export const title = 'Shader'
export const text = 'A shader is a name and a list of settings, `shader={{ source, sources, onSource, spec, values, onChange }}`. The rows are RailTweaks\', drawn from the list alone.'
export const height = 720

const percent = (value) => ({ editor: 'range', min: 0, max: 100, unit: '%', default: value })
const SHADERS = {
  'Fractal noise': {
    Noise: { editor: 'enum', options: ['Value', 'Perlin', 'Voronoise'], default: 'Perlin' },
    Saturation: percent(0),
    Sharpness: percent(0),
    Turbulence: percent(0),
    'Tile size X': { editor: 'range', min: 0, max: 100, default: 0 },
    'Tile size Y': { editor: 'range', min: 0, max: 100, default: 0 },
    Layers: { editor: 'range', min: 1, max: 8, default: 5 },
    'Layer blend': { editor: 'enum', options: ['Add', 'Multiply', 'Screen', 'Overlay', 'Lighten', 'Darken'], default: 'Add' },
    'Layer gain': percent(50),
    'Layer scale': percent(50),
    'Layer flow': percent(0),
    Transform: { editor: 'transform', default: { x: 50, y: 50, radius: 50, angle: 0 } },
    Phase: percent(0),
    Cycles: { editor: 'range', min: 1, max: 10, default: 1 },
  },
  'Concentric patterns': {
    Shape: { editor: 'enum', options: ['Triangle', 'Circle', 'Square'], default: 'Triangle' },
    'Ring count': { editor: 'range', min: 1, max: 40, default: 12 },
    Falloff: percent(30),
    'Inverse falloff': { editor: 'boolean', default: false },
    Color: { editor: 'color', opacity: true, default: { color: '#FFFFFF', opacity: 100 } },
    Offset: percent(0),
    Transform: { editor: 'transform', default: { x: 50, y: 50, radius: 50, angle: 0 } },
  },
}
const SOURCES = Object.keys(SHADERS).map((name) => ({ value: name, label: name }))

export default function Example() {
  const [kind, setKind] = useState('Shader')
  const [solid, setSolid] = useState({ value: '#D65D0E', opacity: 100 })
  const [source, setSource] = useState('Fractal noise')
  const [values, setValues] = useState({})
  return (
    <div className="w-72">
      <PickerFill inline kinds={['Solid', 'Shader']} kind={kind} onKind={setKind} color={solid.value} opacity={solid.opacity} onChange={setSolid}
        shader={{ source, sources: SOURCES, onSource: setSource, spec: SHADERS[source], values: values[source], onChange: (key, value) => setValues((all) => ({ ...all, [source]: { ...all[source], [key]: value } })) }} />
    </div>
  )
}
