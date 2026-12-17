import { useState } from 'react'
import { RadioGroup } from '@kolkrabbi/kol-component'

export const title = 'Choice card'
export const text = 'Each choice on a card of its own, the whole card to press.'
export const height = 384

const SEATS = [
  { value: 'one', label: 'One seat', description: 'For one person drawing alone.' },
  { value: 'team', label: 'Team', description: 'Up to ten, sharing files.' },
  { value: 'studio', label: 'Studio', description: 'Any number, with their own spaces.' },
]

export default function RadioGroupChoice() {
  const [seat, setSeat] = useState('team')
  return (
    <RadioGroup
      aria-label="Seats"
      options={SEATS}
      value={seat}
      onChange={setSeat}
      className="w-full max-w-xs gap-2 [&>label]:w-full [&>label]:rounded-[12px] [&>label]:bg-(--kol-state-rest) [&>label]:p-3 [&>label.is-active]:bg-(--kol-state-on)"
    />
  )
}
