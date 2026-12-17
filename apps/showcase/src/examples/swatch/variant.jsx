import { Swatch } from '@kolkrabbi/kol-component'

export const title = 'Halo'
export const text = '`halo` rings the swatch in the ground, so it reads on a busy one.'

export default function SwatchVariant() {
  return (
    <div className="flex items-center gap-3">
      <Swatch size={32} radius="full" hex="#F2C14E" />
      <Swatch size={32} radius="full" variant="halo" hex="#F2C14E" />
    </div>
  )
}
