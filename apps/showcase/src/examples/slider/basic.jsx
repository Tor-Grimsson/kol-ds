import { useState } from 'react'
import { Slider } from '@kolkrabbi/kol-component'

export default function SliderBasic() {
  const [value, setValue] = useState(75)
  return <Slider className="w-72" label="Opacity" value={value} onChange={setValue} />
}
