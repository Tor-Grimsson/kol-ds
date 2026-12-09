import { useEffect, useRef } from 'react'
import { RackSlot, ModuleFrame, ModulePerf } from '@kolkrabbi/kol-hardware'

export const stage = 'md'

/* The Perf module's body in its 4HP 1U frame, the bar filled to a third as a consumer would write it. */
export default function ModulePerfPreview() {
  const barRef = useRef(null)
  useEffect(() => { if (barRef.current) barRef.current.style.height = '33%' }, [])
  return (
    <RackSlot hp={4} u={1}>
      <ModuleFrame label="Perf" enabled u={1}>
        <ModulePerf barRef={barRef} ms="1.2ms" fps="60fps" mods="11mod" />
      </ModuleFrame>
    </RackSlot>
  )
}
