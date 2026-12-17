import { useState } from 'react'
import { Combobox } from '@kolkrabbi/kol-component'

const CITIES = ['Amsterdam', 'Berlin', 'Copenhagen', 'Helsinki', 'Lisbon', 'Oslo', 'Reykjavik', 'Stockholm', 'Tallinn', 'Vienna']
  .map((c) => ({ value: c, label: c }))

export default function ComboboxBasic() {
  const [text, setText] = useState('')
  return <Combobox size="md" className="w-72" ariaLabel="City" placeholder="Find a city" value={text} onChange={setText} options={CITIES} />
}
