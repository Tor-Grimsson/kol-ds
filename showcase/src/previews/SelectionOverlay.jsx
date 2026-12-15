import { SelectionOverlay } from '@kolkrabbi/kol-component'

export const stage = 'md'
export const variants = ['0°', '45°', '−90°', '180°', '225°', 'corners']
const ROT = { '0°': 0, '45°': 45, '−90°': -90, '180°': 180, '225°': 225 }

const base = { x: 120, y: 60, w: 220, h: 150 }

export default function SelectionOverlayPreview({ variant = '0°' }) {
  const box = { ...base, rotation: ROT[variant] ?? 0 }
  const corners = variant === 'corners'
  return (
    <div className="relative h-[320px] w-full overflow-hidden rounded border border-fg-16 bg-fg-04">
      <div
        style={{
          position: 'absolute',
          left: box.x, top: box.y, width: box.w, height: box.h,
          background: 'var(--kol-accent-primary)',
          opacity: 0.2,
          borderRadius: 4,
          transform: `rotate(${box.rotation}deg)`,
        }}
      />
      <SelectionOverlay box={box} variant={corners ? 'corners' : undefined} />
    </div>
  )
}
