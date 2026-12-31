import { useState } from 'react'
import { ColorLabel, Rating, RatingFlag } from '@kolkrabbi/kol-component'

export const title = 'Quiet'
export const text = 'With `quiet`, a mark that is not set stays hidden until you point at or focus the element round it that has the class `group`, or that element has `data-selected`. Pass `quiet={false}` to force it shown.'

export default function Example() {
  const [rating, setRating] = useState(0)
  const [flag, setFlag] = useState(null)
  const [label, setLabel] = useState(null)
  return (
    <div className="group flex w-64 items-center justify-between rounded-(--kol-radius-8) bg-surface-secondary p-4">
      <Rating quiet value={rating} onChange={setRating} />
      <span className="flex items-center">
        <ColorLabel quiet value={label} onChange={setLabel} />
        <RatingFlag quiet value={flag} onChange={setFlag} />
      </span>
    </div>
  )
}
