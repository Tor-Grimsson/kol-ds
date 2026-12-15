import { ColorSwatch } from '@kolkrabbi/kol-component'

export const variants = ['default', 'halo']
export const sizes = [24, 32]

export default function ColorSwatchPreview({ variant = 'default', size = 24 }) {
  return <ColorSwatch hex="#AD5038" variant={variant} size={size} />
}

export function examples({ variant = 'default', size = 24 }) {
  return (
    <div className="flex items-center gap-2">
      <ColorSwatch hex="#AD5038" variant={variant} size={size} selected />
      <ColorSwatch variant={variant} size={size} showTransparent />
    </div>
  )
}
