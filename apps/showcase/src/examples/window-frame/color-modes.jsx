import { WindowColorModes } from '@kolkrabbi/kol-component'
import { Opens, colorEngine } from '../../samples/windows.jsx'

export const title = 'Color modes'
export const text = 'A strip of colors and a row for each stand under the picture.'

export default function Example() {
  return (
    <Opens label="Color modes">
      {(close) => <WindowColorModes engine={colorEngine} onClose={close} />}
    </Opens>
  )
}
