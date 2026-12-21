import { useState } from 'react'
import { InputSuggest } from '@kolkrabbi/kol-component'

export const stage = 'md'

const options = ['/', '/blog', '/work', '/stack', '/about', '/contact'].map((p) => ({ value: p, label: p }))

export default function InputSuggestPreview() {
  const [v, setV] = useState('')
  return (
    <div className="w-full max-w-xs">
      <InputSuggest value={v} onChange={setV} options={options} placeholder="Select a value" ariaLabel="Page" />
    </div>
  )
}
