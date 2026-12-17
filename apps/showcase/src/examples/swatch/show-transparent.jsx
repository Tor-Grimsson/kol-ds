import { Swatch } from '@kolkrabbi/kol-component'

export const title = 'No colour'
export const text = 'For a slot with no colour. `transparentTone` sets the slash.'

export default function SwatchShowTransparent() {
  return (
    <div className="flex items-center gap-3">
      <Swatch size={32} showTransparent />
      <Swatch size={32} showTransparent transparentTone="error" />
    </div>
  )
}
