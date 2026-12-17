import { Swatch } from '@kolkrabbi/kol-component'

export const title = 'Size'
export const text = 'A number is the size in px. The default is 24.'

export default function SwatchSize() {
  return (
    <div className="flex items-center gap-3">
      {[16, 24, 32, 48].map((size) => <Swatch key={size} size={size} hex="#49A0A2" />)}
    </div>
  )
}
