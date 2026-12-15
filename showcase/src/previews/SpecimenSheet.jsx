import { SpecimenSheet, SpecimenFooterGroup, SpecimenFontCard } from '../specimen/index.js'
import { SPECIAL_GOTHIC, NOTE } from '../demo-data/specimen.js'

export const stage = 'full'

export default function SpecimenSheetPreview() {
  return (
    <div className="overflow-x-auto">
      <SpecimenSheet
        content={<SpecimenFontCard font={SPECIAL_GOTHIC} />}
        footer={<SpecimenFooterGroup title="Notes" notes={[{ label: 'NOTE 1', text: NOTE }]} />}
      />
    </div>
  )
}
