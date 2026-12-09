import { useState } from 'react'
import { Button, WindowColor } from '@kolkrabbi/kol-component'

export const stage = 'md'

/* The editor's Color window (kol-fxr's, plan-2026-12-09-fxr-forks-home 3.16): the colour target is the host's; here a
   fill and stroke pair held in the preview */
export default function WindowColorPreview() {
  const [open, setOpen] = useState(false)
  const [paint, setPaint] = useState({ fill: '#C8553D', stroke: '#1F2933', active: 'fill', opacity: 100 })
  const hex = paint[paint.active]
  return (
    <>
      <Button size="sm" pressed={open} onClick={() => setOpen(!open)}>Color</Button>
      {open && (
        <WindowColor hex={hex} fillHex={paint.fill} strokeHex={paint.stroke} activePaint={paint.active}
          onActivePaint={(active) => setPaint((p) => ({ ...p, active }))}
          onSwap={() => setPaint((p) => ({ ...p, fill: p.stroke, stroke: p.fill }))}
          onChange={(next) => setPaint((p) => ({ ...p, [p.active]: next }))}
          opacity={paint.opacity} onOpacity={(opacity) => setPaint((p) => ({ ...p, opacity }))}
          onClose={() => setOpen(false)} />
      )}
    </>
  )
}
