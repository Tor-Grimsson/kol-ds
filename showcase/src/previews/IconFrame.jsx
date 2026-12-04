import { IconFrame } from '@kolkrabbi/kol-component'

/* One instance per variant row; size rides the toolbar picker (2026-08-09
 * consistency ruling — no inline size ramps in previews). The variant picker
 * re-renders the single frame in each color set. */
export const variants = ['primary', 'secondary', 'accent', 'outline', 'ghost', 'nav', 'grey', 'danger']
export const tones = ['default', 'primary', 'secondary', 'inverted', 'outline', 'ghost', 'grey', 'sunken']
export const sizes = ['sm', 'md', 'lg', 'xs']

/* `color` on the `3xs` mark rung (16, radius 2, glyph 12): kol-fxr's colour tile per file kind */
const KINDS = [['blue', 'pen-nib', 'Design'], ['purple', 'keyframe', 'Motion'], ['teal', 'swap', 'Morph'], ['green', 'rack-h', 'Patch'],
  ['neutral', 'file-text', 'Document'], ['red', 'type', 'Type project'], ['orange', 'drafting-compass', 'Tuned form'], ['yellow', 'presentation', 'Deck']]

export default function IconFramePreview({ variant = 'primary', tone = 'default', size = 'md' }) {
  return (
    <div className="flex flex-col items-center gap-6">
      <IconFrame name="settings-01" variant={variant} tone={tone} size={size} />
      <div className="flex flex-wrap justify-center gap-4" data-kind-tiles>
        {KINDS.map(([color, name, label]) => (
          <span key={color} className="flex items-center gap-2 kol-mono-12 text-fg-80">
            <IconFrame size="3xs" color={color} name={name} data-color={color} />{label}
          </span>
        ))}
      </div>
    </div>
  )
}

/* Index card: one canonical instance. */
export function Card() {
  return <IconFrame name="settings-01" variant="primary" size="md" />
}
