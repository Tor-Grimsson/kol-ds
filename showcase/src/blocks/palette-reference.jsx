import { ColorRamp, SpectrumGrid } from '@kolkrabbi/kol-component'

export const meta = {
  title: 'Palette reference',
  description: 'Theme ramps and the spectrum matrix',
  category: 'color',
  type: 'reference',
  status: 'active',
  updated: '2026-07-30',
  tags: ['domain/color', 'domain/search', 'pattern/blocks'],
}
export const stage = 'full'

const PALETTE = ['kol-palette']
const HUES = ['blue', 'teal', 'green', 'yellow', 'red', 'orange', 'purple', 'neutral']

export default function PaletteReference() {
  return (
    <div className="flex w-full flex-col gap-10 px-6 py-10 md:px-10">
      <div className="flex flex-col">
        <ColorRamp ramp="kol-base-default-yellow" stops={[912, 860, 640]} />
        <ColorRamp ramp="kol-base-default-teal" stops={[914, 654]} />
        <ColorRamp
          label="Blue (explicit vars)"
          vars={['--kol-base-default-blue-851', '--kol-base-default-blue-670', '--kol-base-default-blue-627', '--kol-base-default-blue-546', '--kol-base-default-blue-470']}
          anchor="kol-base-default-blue-670"
        />
        <ColorRamp
          label="Brand accents (static hex)"
          colors={[['yellow', '#FFCF33'], ['rust', '#AD5038'], ['ink', '#222D3D']]}
          anchor="yellow"
        />
      </div>

      <SpectrumGrid ramps={PALETTE} stops={HUES} />
    </div>
  )
}
