import { SpecimenRampRow } from '../specimen/index.js'
import { INTER } from '../demo-data/specimen.js'

export const stage = 'full'

export default function SpecimenRampRowPreview() {
  return (
    <div className="flex flex-col gap-6 overflow-x-auto">
      <SpecimenRampRow step="t4" font={INTER} />
    </div>
  )
}

export function examples() {
  return (
    <div className="flex flex-col gap-6 overflow-x-auto">
      <SpecimenRampRow step="t4" font={INTER} case italic underline />
      <SpecimenRampRow weights step="h6" font={INTER} />
    </div>
  )
}
