import { useState } from 'react'
import { LabeledControl, ToggleSwitch } from '@kolkrabbi/kol-component'

export const variants = ['bare', 'primary', 'outline']
export const sizes = ['md', 'xs', 'sm', 'lg', 'touch']

export default function ToggleSwitchPreview({ variant = 'bare', size = 'md' }) {
  const [on, setOn] = useState(true)
  return (
    <>
      <LabeledControl horizontal label="On" labelWidth="fit-content"><ToggleSwitch checked={on} onChange={setOn} variant={variant} size={size} aria-label="On" /></LabeledControl>
    </>
  )
}

export function examples({ variant = 'bare', size = 'md' }) {
  const [off, setOff] = useState(false)
  return <LabeledControl horizontal label="Off" labelWidth="fit-content"><ToggleSwitch checked={off} onChange={setOff} variant={variant} size={size} aria-label="Off" /></LabeledControl>
}

export function Card() {
  const [on, setOn] = useState(true)
  return <LabeledControl horizontal label="Autosave" labelWidth="fit-content"><ToggleSwitch checked={on} onChange={setOn} aria-label="Autosave" /></LabeledControl>
}
