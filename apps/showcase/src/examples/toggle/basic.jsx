import { useState } from 'react'
import { Toggle } from '@kolkrabbi/kol-component'

export default function ToggleBasic() {
  const [on, setOn] = useState(false)
  return <Toggle size="md" filled icon="bookmark" pressed={on} onChange={setOn}>Bookmark</Toggle>
}
