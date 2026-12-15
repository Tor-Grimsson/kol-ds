import { IconFrame } from '@kolkrabbi/kol-component'

export const variants = ['primary', 'secondary', 'accent', 'outline', 'ghost', 'nav', 'grey', 'danger']
export const tones = ['default', 'primary', 'secondary', 'inverted', 'outline', 'ghost', 'sunken']
export const sizes = ['sm', 'md', 'lg', 'xs']

const KINDS = [['blue', 'pen-nib', 'Design'], ['purple', 'keyframe', 'Motion'], ['teal', 'swap', 'Morph'], ['green', 'rack-h', 'Patch'],
  ['neutral', 'file-text', 'Document'], ['red', 'type', 'Type project'], ['orange', 'drafting-compass', 'Tuned form'], ['yellow', 'presentation', 'Deck']]

export default function IconFramePreview({ variant = 'primary', tone = 'default', size = 'md' }) {
  return <IconFrame name="settings-01" variant={variant} tone={tone} size={size} />
}

export function examples() {
  return (
    <div className="flex flex-col items-center gap-6">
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

export function Card() {
  return <IconFrame name="settings-01" variant="primary" size="md" />
}
