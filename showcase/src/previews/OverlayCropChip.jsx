import { OverlayCropChip } from '@kolkrabbi/kol-component'

export default function OverlayCropChipPreview() {
  return (
    <div className="relative h-[320px] w-full overflow-hidden rounded border border-fg-16 bg-fg-04">
      <div style={{ position: 'absolute', left: 60, top: 80, width: 360, height: 200, background: 'var(--kol-oq-24)' }} />
      <OverlayCropChip x={60} y={80} scale={1} label="Crop, drag to pan, scroll to zoom, handles crop, ⏎ done, esc" />
    </div>
  )
}
