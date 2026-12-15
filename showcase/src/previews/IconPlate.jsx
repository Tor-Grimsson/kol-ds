import { useState } from 'react'
import { IconPlate, IconToggle } from '@kolkrabbi/kol-component'
import { IconLoader } from '@kolkrabbi/kol-icons'

export const variants = ['light', 'dark']

export default function IconPlatePreview({ variant = 'light' }) {
  const [guide, setGuide] = useState(true)
  return (
    <div className="flex flex-col items-start gap-4">
      <IconToggle icon="grid" label="Guide" pressed={guide} onChange={setGuide} />
      <IconPlate size={48} ground={variant} guide={guide}><IconLoader name="chevron-down" size={48} /></IconPlate>
    </div>
  )
}

export function examples({ variant = 'light' }) {
  return (
    <div className="flex items-end gap-4">
      {[16, 24, 96].map((s) => (
        <IconPlate key={s} size={s} ground={variant} guide><IconLoader name="chevron-down" size={s} /></IconPlate>
      ))}
    </div>
  )
}

export function Card() {
  return <IconPlate size={48} guide><IconLoader name="chevron-down" size={48} /></IconPlate>
}
