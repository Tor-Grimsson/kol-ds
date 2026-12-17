import { useState } from 'react'
import { Knob } from '@kolkrabbi/kol-component'

export default function KnobBasic() {
  const [drive, setDrive] = useState(40)
  const [tone, setTone] = useState(65)
  const [mix, setMix] = useState(100)
  return (
    <div className="flex items-start gap-8">
      <Knob label="Drive" value={drive} onChange={setDrive} defaultValue={40} size={64} />
      <Knob label="Tone" value={tone} onChange={setTone} defaultValue={50} size={64} />
      <Knob label="Mix" value={mix} onChange={setMix} defaultValue={100} size={64} />
    </div>
  )
}
