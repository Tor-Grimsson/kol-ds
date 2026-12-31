import { RackCase, RackRow } from '@kolkrabbi/kol-hardware'
import Attenuator from './face-1u.jsx'
import Lfo from './face-knobs.jsx'
import Scope from './face-screen.jsx'

export const height = 600
export const fill = true

export default function Example() {
  return (
    <div className="m-auto">
      <RackCase hp={36}>
        <RackRow>
          <div className="flex size-full items-start gap-0.5"><Lfo /><Scope /></div>
        </RackRow>
        <RackRow height="1u">
          <div className="flex size-full items-start gap-0.5"><Attenuator /></div>
        </RackRow>
      </RackCase>
    </div>
  )
}
