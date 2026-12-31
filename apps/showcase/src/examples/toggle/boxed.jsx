import { useState } from 'react'
import { Toggle } from '@kolkrabbi/kol-component'

export const title = 'Boxed'
export const text = 'An icon in a small square with a line round it. FilesList draws a row\'s star with it.'

export default function Example() {
  const [star, setStar] = useState(true)
  const [other, setOther] = useState(false)
  return (
    <div className="flex gap-4">
      <Toggle variant="boxed" icon="star" iconOn="star-solid" color="starred" label="Star" pressed={star} onChange={setStar} />
      <Toggle variant="boxed" icon="star" iconOn="star-solid" color="starred" label="Star" pressed={other} onChange={setOther} />
    </div>
  )
}
