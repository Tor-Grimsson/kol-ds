import { SpectrumGrid } from '@kolkrabbi/kol-component'

export const stage = 'full'

const PALETTE = ['kol-palette']
const HUES = ['blue', 'teal', 'green', 'yellow', 'red', 'orange', 'purple', 'neutral']
const GREY = ['kol-base-folio-grey']
const GREY_STOPS = [982, 953, 939, 872, 723, 560, 361, 275, 267, 227]

export default function SpectrumGridPreview() {
  return (
    <div className="flex w-full flex-col gap-8">
      <SpectrumGrid ramps={PALETTE} stops={HUES} />
    </div>
  )
}

export function examples() {
  return (
    <div className="flex w-full flex-col gap-8">
      <SpectrumGrid ramps={GREY} stops={GREY_STOPS} />
    </div>
  )
}
