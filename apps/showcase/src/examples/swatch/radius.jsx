import { Swatch } from '@kolkrabbi/kol-component'

export const title = 'Radius'

export default function SwatchRadius() {
  return (
    <div className="flex items-center gap-3">
      {['none', 'tight', 'sm', 'full'].map((radius) => <Swatch key={radius} size={32} radius={radius} hex="#AD5038" title={radius} />)}
    </div>
  )
}
