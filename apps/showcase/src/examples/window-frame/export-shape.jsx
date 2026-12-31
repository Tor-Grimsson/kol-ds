import { RailTweaks, WindowExportFrame } from '@kolkrabbi/kol-component'
import { Opens, diamond, frameEngine } from '../../samples/windows.jsx'

export const title = 'Export one shape'
export const text = 'The settings are a spec, drawn by `RailTweaks`.'

export default function Example() {
  return (
    <Opens label="Export a shape">
      {(close) => <WindowExportFrame form={diamond} name="Diamond" frame={frameEngine} tweaks={(p) => <RailTweaks {...p} />} onClose={close} />}
    </Opens>
  )
}
