import { MotionWindow } from '@kolkrabbi/kol-component'
import { Opens, loops } from '../../samples/windows.jsx'

export const title = 'Motion loop'
export const text = 'The column draws a canvas every frame.'

export default function Example() {
  return (
    <Opens label="Generate a motion loop">
      {(close) => <MotionWindow generators={loops} plainLabel={(label) => label} addLayer={() => {}} onClose={close} />}
    </Opens>
  )
}
