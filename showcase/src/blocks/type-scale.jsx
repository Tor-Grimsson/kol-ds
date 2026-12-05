import { useEffect, useState } from 'react'
import { SpecimenSample, SpecimenSpec } from '@kolkrabbi/kol-styleguide'

export const meta = {
  title: 'Type scale',
  description: 'A display-to-caption specimen with two annotated spec cards',
  category: 'content',
  type: 'reference',
  status: 'active',
  updated: '2026-07-30',
  tags: ['domain/cards', 'domain/tokens', 'domain/typography', 'pattern/blocks'],
}
export const stage = 'full'

const PANGRAM = 'The quick brown fox jumps over the lazy dog'

/* The samples set `--kol-font-family-sans`, which the font mode (`data-font` on the root) switches: the label names the
 * family that token resolves to now, re-read when the mode changes. */
function useSansFamily() {
  const read = () => getComputedStyle(document.documentElement).getPropertyValue('--kol-font-family-sans').split(',')[0].trim().replace(/['"]/g, '')
  const [family, setFamily] = useState(read)
  useEffect(() => {
    const mo = new MutationObserver(() => setFamily(read()))
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-font'] })
    return () => mo.disconnect()
  }, [])
  return family
}

export default function TypeScale() {
  const family = useSansFamily()
  return (
    <div className="flex w-full flex-col gap-8 px-6 py-10 md:px-10">
      {/* The scale, display → caption. Sizes are px on purpose (spec, not stops). */}
      <div className="flex flex-col">
        <SpecimenSample label="Display · 700 · 64/68" weight={700} size={64} lineHeight={68}>
          Kolkrabbi
        </SpecimenSample>
        <SpecimenSample label="Heading · 600 · 40/46" weight={600} size={40} lineHeight={46}>
          {PANGRAM}
        </SpecimenSample>
        <SpecimenSample label="Title · 500 · 28/34" weight={500} size={28} lineHeight={34}>
          {PANGRAM}
        </SpecimenSample>
        <SpecimenSample label="Body · 400 · 18/28" size={18} lineHeight={28}>
          {PANGRAM}
        </SpecimenSample>
        <SpecimenSample label="Caption · 400 · 13/18" size={13} lineHeight={18}>
          {PANGRAM}
        </SpecimenSample>
      </div>

      {/* Spec sheets — numeric metrics beside a live rendering of the style. */}
      <SpecimenSpec
        label="Display 01"
        meta={[
          ['Family', family],
          ['Weight', '700'],
          ['Size', '64px'],
          ['Line height', '68px'],
          ['Tracking', '-0.02em'],
        ]}
      >
        <SpecimenSample weight={700} size={64} lineHeight={68}>
          Kolkrabbi
        </SpecimenSample>
      </SpecimenSpec>

      <SpecimenSpec
        label="Body"
        meta={[
          ['Family', family],
          ['Weight', '400'],
          ['Size', '18px'],
          ['Line height', '28px'],
          ['Tracking', '0'],
        ]}
      >
        <SpecimenSample size={18} lineHeight={28}>
          {PANGRAM}
        </SpecimenSample>
      </SpecimenSpec>
    </div>
  )
}
