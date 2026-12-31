import { useState } from 'react'
import { ColorLabel, Kbd, Rating, RatingFlag, useRatingKeys } from '@kolkrabbi/kol-component'

export const title = 'Keys'
export const text = 'Spread `useRatingKeys` on the grid or the selected card. Press the box, then a key. It takes no key while you type in a field or hold Command, Control or Alt.'

const KEYS = [['0 to 5', 'Stars'], ['P', 'Pick'], ['X', 'Reject'], ['U', 'No flag'], ['6', 'Red'], ['7', 'Yellow'], ['8', 'Green'], ['9', 'Blue']]

export default function Example() {
  const [rating, setRating] = useState(2)
  const [flag, setFlag] = useState(null)
  const [label, setLabel] = useState(null)
  const keys = useRatingKeys({ onRating: setRating, onFlag: setFlag, onLabel: setLabel })
  return (
    <div tabIndex={0} {...keys} className="flex w-72 flex-col gap-4 rounded-(--kol-radius-8) bg-surface-secondary p-4 outline-none focus-visible:outline-1 focus-visible:outline-solid focus-visible:outline-accent-primary">
      <div className="flex items-center justify-between">
        <Rating value={rating} onChange={setRating} />
        <span className="flex items-center">
          <ColorLabel value={label} onChange={setLabel} />
          <RatingFlag value={flag} onChange={setFlag} />
        </span>
      </div>
      <dl className="grid grid-cols-2 gap-2">
        {KEYS.map(([key, does]) => <div key={key} className="flex items-center gap-2"><dt><Kbd>{key}</Kbd></dt><dd className="kol-ui-help text-oq-64">{does}</dd></div>)}
      </dl>
    </div>
  )
}
