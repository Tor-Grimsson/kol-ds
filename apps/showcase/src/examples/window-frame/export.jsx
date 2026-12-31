import { WindowExport } from '@kolkrabbi/kol-component'
import { engine } from '../../samples/export.js'
import { Opens } from '../../samples/windows.jsx'

export const title = 'Export'
export const text = 'No list at the left, and the picture on a checker.'

export default function Example() {
  return (
    <Opens label="Export a design">
      {(close) => <WindowExport engine={engine} onClose={close} />}
    </Opens>
  )
}
