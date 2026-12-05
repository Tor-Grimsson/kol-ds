import { SpecimenRampRow } from '@kolkrabbi/kol-styleguide'
import { INTER } from '../demo-data/specimen.js'

export const stage = 'full'

/* plain, then case, italic and underline on, then a step in every weight (`weights`) */
export default function SpecimenRampRowPreview() {
  return (
    <div className="flex flex-col gap-6 overflow-x-auto">
      <SpecimenRampRow step="t4" font={INTER} />
      <SpecimenRampRow step="t4" font={INTER} case italic underline />
      <SpecimenRampRow weights step="h6" font={INTER} />
    </div>
  )
}
