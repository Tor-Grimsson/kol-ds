import { useState } from 'react'
import { TabsRow } from '@kolkrabbi/kol-component'

export const title = 'Choice'
export const text = 'With `choice` the track sets a value. The one that is picked is darker, with a line around it.'

const DIRECTIONS = [
  { value: 'back', label: 'Back' },
  { value: 'forward', label: 'Forward' },
]

export default function Example() {
  const [direction, setDirection] = useState('forward')
  return (
    <div className="w-full max-w-xs">
      <TabsRow variant="track" choice ariaLabel="Direction" tabs={DIRECTIONS} value={direction} onChange={setDirection} />
    </div>
  )
}
