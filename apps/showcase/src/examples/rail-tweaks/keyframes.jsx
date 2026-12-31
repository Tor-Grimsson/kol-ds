import { useState } from 'react'
import { RailTweaks } from '@kolkrabbi/kol-component'

export const title = 'Keyframes'
export const text = 'A diamond at the end of a row, filled on a key. Size has no key, Spacing has one, and Rotation has a motion dot. Each keeps its control.'

const SPEC = {
  Size: { section: 'Marks', editor: 'range', min: 0, max: 100, default: 40 },
  Spacing: { section: 'Marks', editor: 'range', min: 0, max: 64, default: 12 },
  Rotation: { section: 'Marks', editor: 'range', min: -180, max: 180, unit: '°', default: 45 },
}

export default function Example() {
  const [values, setValues] = useState({})
  const [keyframes, setKeyframes] = useState({ Size: false, Spacing: true })
  const [drive, setDrive] = useState('Wave')
  const dot = {
    bound: drive !== 'Constant', mode: drive,
    items: ['Constant', 'Wave', 'Noise'].map((label) => ({ label, checked: label === drive, onClick: () => setDrive(label) })),
  }
  return (
    <div className="flex w-72 flex-col">
      <RailTweaks spec={SPEC} values={values} onChange={(key, value) => setValues({ ...values, [key]: value })}
        keyframes={keyframes} onKeyframe={(key) => setKeyframes({ ...keyframes, [key]: !keyframes[key] })} dots={{ Rotation: dot }} />
    </div>
  )
}
