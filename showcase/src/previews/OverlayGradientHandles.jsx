import { OverlayGradientHandles } from '@kolkrabbi/kol-component'

/* A radial gradient's three handles over its layer (kol-fxr's, plan-2026-12-09-fxr-forks-home 3.14): the start filled,
   each end on a line from it. Plain px in a relative stage, scale 1 */
export default function OverlayGradientHandlesPreview() {
  const box = { x: 80, y: 40, w: 320, h: 220 }
  const c = { x: box.x + box.w / 2, y: box.y + box.h / 2 }
  return (
    <div className="relative h-[320px] w-full overflow-hidden rounded border border-fg-16 bg-fg-04">
      <div style={{ position: 'absolute', left: box.x, top: box.y, width: box.w, height: box.h, background: 'radial-gradient(#d65d0e, #1f3a5f)' }} />
      <OverlayGradientHandles points={[c, { x: box.x + box.w, y: c.y }, { x: c.x, y: box.y + box.h }]} scale={1} onDotDown={() => {}} />
    </div>
  )
}
