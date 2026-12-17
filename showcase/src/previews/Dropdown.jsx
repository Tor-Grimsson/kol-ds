import { useState } from 'react'
import { Dropdown } from '@kolkrabbi/kol-component'

const OPTIONS = [
  { value: 'newest', label: 'Newest first' },
  { value: 'oldest', label: 'Oldest first' },
  { value: 'az', label: 'A → Z' },
  { value: 'za', label: 'Z → A' },
]

export const variants = ['primary', 'grey', 'outline', 'field']

export const tones = ['default', 'primary', 'secondary', 'inverted', 'outline', 'ghost', 'sunken']
export const sizes = ['sm', 'md', 'lg', 'xs']
export const picker = 'multi'

export default function DropdownPreview({ variant = 'primary', tone = 'default', size = 'xs' }) {
  const [value, setValue] = useState('newest')
  if (variant === 'field') return <div className="flex w-56 flex-col gap-3"><Dropdown fused={false} value={value} onChange={setValue} options={OPTIONS} ariaLabel="Sort" /></div>
  return <Dropdown value={value} onChange={setValue} variant={variant} tone={tone} size={size} options={OPTIONS} ariaLabel="Sort" stayOpen />
}

export function examples({ variant = 'primary' }) {
  const [value, setValue] = useState('newest')
  if (variant !== 'field') return null
  return <div className="flex w-56 flex-col gap-3"><Dropdown fused={false} tone="primary" value={value} onChange={setValue} options={OPTIONS} ariaLabel="Sort" /></div>
}

export function Card() {
  const [value, setValue] = useState('newest')
  return <Dropdown value={value} onChange={setValue} options={OPTIONS} />
}
