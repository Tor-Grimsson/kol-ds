import { SpecimenFooterGroup } from '@kolkrabbi/kol-styleguide'
import { NOTE } from '../demo-data/specimen.js'

export const stage = 'full'

export default function SpecimenFooterGroupPreview() {
  return (
    <div data-theme="dark" className="bg-surface-primary p-8">
      <SpecimenFooterGroup title="Notes" notes={[{ label: 'NOTE 1', text: NOTE }, { label: 'NOTE 2', text: NOTE }]} />
    </div>
  )
}
