import { FpsChip } from '@kolkrabbi/kol-component'

export const stage = 'md'

/* The framerate chip, shown. It pins to the nearest transformed box's corner, so this box stands in for the stage. */
export default function FpsChipPreview() {
  return (
    <div className="relative bg-surface-secondary" style={{ width: 280, height: 120, transform: 'translateZ(0)' }}>
      <FpsChip show />
    </div>
  )
}
