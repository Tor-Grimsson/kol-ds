import { SpecimenSample } from '@kolkrabbi/kol-styleguide'

export const stage = 'full'

/* the layouts: caption above (the default), caption beside (`horizontal`, the font sheet's weight rows), a stack with
 * the hairline between, and the metrics beside the sample (`meta`) */
export default function SpecimenSamplePreview() {
  return (
    <div className="flex flex-col gap-8">
      <SpecimenSample label="Sans, 400, 32/38" size={32} lineHeight={38}>
        The quick brown fox jumps over the lazy dog
      </SpecimenSample>
      <SpecimenSample horizontal label="Bold" weight={700} size={24} lineHeight={30}>
        The quick brown fox jumps over the lazy dog
      </SpecimenSample>
      <div className="flex flex-col">
        <SpecimenSample label="Sans, 400, 32/38" size={32} lineHeight={38}>
          The quick brown fox jumps over the lazy dog
        </SpecimenSample>
        <SpecimenSample label="Sans, 700, 24/30" weight={700} size={24} lineHeight={30}>
          The quick brown fox jumps over the lazy dog
        </SpecimenSample>
        <SpecimenSample label="Sans, 400 italic, 18" italic size={18}>
          The quick brown fox jumps over the lazy dog
        </SpecimenSample>
      </div>
      <SpecimenSample
        label="Heading 01"
        meta={[
          ['Family', 'Special Gothic'],
          ['Weight', '700'],
          ['Size', '48px'],
          ['Line height', '52px'],
          ['Tracking', '0'],
        ]}
        weight={700}
        size={48}
        lineHeight={52}
      >
        The quick brown fox jumps over the lazy dog
      </SpecimenSample>
    </div>
  )
}
