import SpecimenRampSection from './SpecimenRampSection.jsx'
import { RAMP_COLUMNS } from './SpecimenRampRow.jsx'
import { RAMP, fontStack, fontClass } from './specimenRamp.js'

/* taxonomy-ok: nests SpecimenRampSection (relative). */

/**
 * SpecimenRamp — The whole size ramp. The library master `SpecimenRamp` (Styleguide page, Ramp section): the column
 * heads (Step, Sample, Size, Line height, Tracking; medium 20/24 at fg-64), 88 over the five `SpecimenRampSection`s,
 * 96 apart, every step from `RAMP`.
 *
 * The Specimen fold (2026-12-04, plan-2026-12-04-type-in-figma-one-ramp-one-specimen W3.2) made it the one ramp:
 * `weights` is the old `SpecimenWeights`, the panel that hangs in `SpecimenSheet`'s `aside` (on surface-tertiary, 64
 * in, heads Step 200 and Weights), its rows meeting the ramp rows; `rows` takes any rows, which is how the old
 * `SpecimenLive` (type classes in place of steps) draws.
 *
 * @param {Object}  [font]     the sheet's font, passed down
 * @param {string}  [sample]   every row's sample text
 * @param {boolean} [weights]  every step in every weight of the font (Figma `weights`)
 * @param {Array}   [rows]     `[{ row, steps }]`; default `RAMP`
 */
export default function SpecimenRamp({ font, sample, weights = false, rows = RAMP }) {
  const head = 'm-0 text-[20px] leading-6 font-medium text-fg-64'
  const face = { fontFamily: fontStack(font) }
  return (
    <div className={`flex flex-col gap-22 ${weights ? 'overflow-hidden bg-surface-tertiary p-16' : ''}`.trim()}>
      {weights ? (
        <div className={`flex gap-8 ${fontClass(font)}`} style={face}>
          <p className={`${head} w-50`}>Step</p>
          <p className={head}>Weights</p>
        </div>
      ) : (
        <div className={`${RAMP_COLUMNS} ${fontClass(font)}`} style={face}>
          {['Step', 'Sample', 'Size', 'Line height', 'Tracking'].map((h) => <p key={h} className={head}>{h}</p>)}
        </div>
      )}
      <div className="flex flex-col gap-24">
        {rows.map(({ row, steps }, i) => <SpecimenRampSection key={row ?? i} row={row} steps={steps} weights={weights} font={font} sample={sample} />)}
      </div>
    </div>
  )
}
