import { useState } from 'react'
import { ControlSliderGroup } from '@kolkrabbi/kol-component'

export const title = 'Stops'
export const text = 'A stop every 10, as dots or as lights, on one side, on both or in the track itself. With `snap` it lands only on them; two values give two handles.'

function Fader(props) {
  const [value, setValue] = useState(props.start ?? 40)
  return <ControlSliderGroup scale="stops" aria-label="Level" value={value} onChange={setValue} {...props} />
}

export default function Example() {
  return (
    <div className="flex flex-col items-start gap-8">
      <Fader side="both" snap />
      <Fader variant="simple" type="led" start={[25, 75]} />
      <Fader type="led" side="track" />
    </div>
  )
}
