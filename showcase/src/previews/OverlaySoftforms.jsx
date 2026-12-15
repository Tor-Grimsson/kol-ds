import { OverlaySoftforms } from '@kolkrabbi/kol-component'

export default function OverlaySoftformsPreview() {
  const frame = { corners: [{ x: 140, y: 60 }, { x: 260, y: 60 }, { x: 260, y: 180 }, { x: 140, y: 180 }], rotate: { x: 200, y: 30 } }
  return (
    <div className="relative h-[320px] w-full overflow-hidden rounded border border-fg-16 bg-fg-04">
      <OverlaySoftforms box={{ x: 40, y: 40, w: 400, h: 240 }} frame={frame} onPointerDown={() => {}} onPointerMove={() => {}} onPointerUp={() => {}} />
    </div>
  )
}
