import { useState } from 'react'
import { SegmentedToggle } from '@kolkrabbi/kol-component'

const OPTIONS = [
  { value: 'grid', label: 'Grid' },
  { value: 'list', label: 'List' },
  { value: 'feed', label: 'Feed' },
  { value: 'map', label: 'Map', disabled: true, tooltip: 'No location on these items' },
]

export const variants = ['default', 'filled', 'tonal']
export const tones = ['default', 'sunken']
export const sizes = ['sm', 'md', 'lg', 'xs']

export default function SegmentedTogglePreview({ variant = 'default', tone = 'default', size = 'sm' }) {
  const [v, setV] = useState('grid')
  return <SegmentedToggle {...(variant === 'default' ? {} : { variant })} tone={tone} value={v} onChange={setV} options={OPTIONS} size={size} />
}

export function examples({ tone = 'default', size = 'sm' }) {
  return (
    <>
      <SegmentedToggle
        variant="filled"
        tone={tone}
        onChange={(action) => console.log('align:', action)}
        options={[
          { value: 'left', label: 'Left' },
          { value: 'center', label: 'Center' },
          { value: 'right', label: 'Right' },
        ]}
        size={size}
        ariaLabel="Align"
      />
    </>
  )
}

export function Card() {
  const [v, setV] = useState('grid')
  return <SegmentedToggle value={v} onChange={setV} options={OPTIONS} size="md" />
}
