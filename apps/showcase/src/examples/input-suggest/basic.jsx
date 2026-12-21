import { useState } from 'react'
import { InputSuggest } from '@kolkrabbi/kol-component'

const CITIES = ['Amsterdam', 'Berlin', 'Copenhagen', 'Helsinki', 'Lisbon', 'Oslo', 'Reykjavik', 'Stockholm', 'Tallinn', 'Vienna']
  .map((c) => ({ value: c, label: c }))

export default function Example() {
  const [text, setText] = useState('')
  return <InputSuggest size="md" className="w-72" ariaLabel="City" placeholder="Find a city" value={text} onChange={setText} options={CITIES} />
}
