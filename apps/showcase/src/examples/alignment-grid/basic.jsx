import { useState } from 'react'
import { AlignmentGrid } from '@kolkrabbi/kol-component'

const X = { start: 'left-0', center: 'left-1/2 -translate-x-1/2', end: 'right-0' }
const Y = { start: 'top-0', center: 'top-1/2 -translate-y-1/2', end: 'bottom-0' }

export default function AlignmentGridBasic() {
  const [at, setAt] = useState({ h: 'start', v: 'start' })
  return (
    <div className="flex items-center gap-8">
      <div className="w-40"><AlignmentGrid onAlign={(axis, mode) => setAt((a) => ({ ...a, [axis]: mode }))} /></div>
      <div className="relative size-32 rounded-(--kol-radius-8) bg-ui-field">
        <div className={`absolute size-10 rounded-(--kol-radius-4) bg-accent-primary transition-all duration-200 ease-(--kol-ease-house) motion-reduce:transition-none ${X[at.h]} ${Y[at.v]}`} />
      </div>
    </div>
  )
}
