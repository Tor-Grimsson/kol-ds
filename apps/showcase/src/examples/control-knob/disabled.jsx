import { ControlKnob } from '@kolkrabbi/kol-hardware'

export const title = 'Disabled'

export default function Example() {
  return <ControlKnob aria-label="Drive" value={40} size="lg" disabled />
}
