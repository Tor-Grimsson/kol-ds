import { Knob } from '@kolkrabbi/kol-component'

export const title = 'Disabled'

export default function KnobDisabled() {
  return <Knob label="Drive" value={40} size={64} disabled />
}
