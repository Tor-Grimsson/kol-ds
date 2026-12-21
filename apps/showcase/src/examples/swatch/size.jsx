import { Swatch } from '@kolkrabbi/kol-component'

export const title = 'Size'
export const text = 'A number is the size in px. The default is 24. The corners follow it: 2 under 16, 4 up to 24, 6 above.'

export default function Example() {
  return (
    <div className="flex items-center gap-3">
      {[16, 24, 32, 48].map((size) => <Swatch key={size} size={size} hex="#49A0A2" />)}
    </div>
  )
}
