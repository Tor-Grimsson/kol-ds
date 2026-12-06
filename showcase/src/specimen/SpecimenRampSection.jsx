import SpecimenHeader from './SpecimenHeader.jsx'
import SpecimenRampRow from './SpecimenRampRow.jsx'
import { RAMP } from './specimenRamp.js'

/* taxonomy-ok: nests SpecimenHeader and SpecimenRampRow (relative). */

/**
 * SpecimenRampSection — One row of the ramp. The library master `SpecimenRampSection` (Styleguide page, Ramp
 * section): a `SpecimenHeader` (controls off) naming the row, 64 over its `SpecimenRampRow`s, 24 apart. The steps come
 * from `RAMP`. Since the Specimen fold (2026-12-04) it is also the old `SpecimenWeightsSection` (`weights`: the same
 * rhythm, every row in every weight, so the two line up row for row).
 *
 * @param {'Display'|'Heading'|'Text'|'Utility'|'Label'} [row]  default 'Display' (Figma `row`)
 * @param {Array}   [steps]    the row's steps; default the row's from `RAMP`. A step is a ramp step (`'t4'`) or a type
 *                             class `{ className, sample?, label? }` (the old `SpecimenLive` specs)
 * @param {boolean} [weights]  every row in every weight of the font (Figma `weights`)
 * @param {Object}  [font]     the sheet's font, passed to every row
 * @param {string}  [sample]   every row's sample text
 */
export default function SpecimenRampSection({ row = 'Display', steps, weights = false, font, sample }) {
  const list = steps ?? (RAMP.find((r) => r.row === row) ?? RAMP[0]).steps
  return (
    <div className="flex flex-col gap-16">
      <SpecimenHeader label={row} size="md" controls={false} />
      <div className="flex flex-col gap-6">
        {list.map((s, i) => (typeof s === 'string'
          ? <SpecimenRampRow key={s} step={s} weights={weights} font={font} sample={sample} />
          : <SpecimenRampRow key={`${s.className}-${i}`} typeClass={s.className} label={s.label} sample={s.sample ?? sample} font={font} />))}
      </div>
    </div>
  )
}
