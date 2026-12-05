/**
 * @deprecated 2026-12-04 — the Specimen fold (plan-2026-12-04-type-in-figma-one-ramp-one-specimen W3.2): eighteen
 * specimen components became ten. These are the old names, kept so a consumer's next bump does not break; each has a
 * row on the retirement ledger (docs/operations/01-release/04-retirements.md) and drops when nobody imports it.
 *   SpecimenWeights        → SpecimenRamp weights
 *   SpecimenWeightsSection → SpecimenRampSection weights
 *   SpecimenWeightsRow     → SpecimenRampRow weights
 *   SpecimenLive           → SpecimenRamp rows (a row of type classes)
 *   SpecimenSpec           → SpecimenSample meta
 *   SpecimenSampleGroup    → a column of SpecimenSample (flex flex-col)
 *   SpecimenNote           → SpecimenFooterGroup notes
 *   SpecimenFontFace       → SpecimenFontSheet faces
 */
import { isValidElement } from 'react'
import SpecimenRamp from './SpecimenRamp.jsx'
import SpecimenRampSection from './SpecimenRampSection.jsx'
import SpecimenRampRow from './SpecimenRampRow.jsx'
import SpecimenSample from './SpecimenSample.jsx'
import SpecimenFooterGroup from './SpecimenFooterGroup.jsx'
import SpecimenFontSheet from './SpecimenFontSheet.jsx'

/* taxonomy-ok: retirement aliases over the folded Specimen components (relative). */

export const SpecimenWeights = (props) => <SpecimenRamp {...props} weights />
export const SpecimenWeightsSection = (props) => <SpecimenRampSection {...props} weights />
export const SpecimenWeightsRow = (props) => <SpecimenRampRow {...props} weights />

/* `specs` become one ramp row of type classes, `title` its head; the weight-name props are no longer read */
export function SpecimenLive({ specs = [], title, description, className = '' }) {
  return (
    <div className={`flex flex-col gap-4 ${className}`.trim()}>
      {description && <p className="kol-sans-body-03 text-meta">{description}</p>}
      <SpecimenRamp rows={[{ row: title, steps: specs }]} />
    </div>
  )
}

/* the old slot held a SpecimenSample: its props move onto the one sample */
export function SpecimenSpec({ label, meta = [], children }) {
  const inner = isValidElement(children) && children.type === SpecimenSample ? children.props : { children }
  return <SpecimenSample {...inner} label={label} meta={meta} />
}

export const SpecimenSampleGroup = ({ children, className = '' }) => <div className={`flex flex-col ${className}`.trim()}>{children}</div>
export const SpecimenNote = ({ label = 'NOTE 1', text }) => <SpecimenFooterGroup showTitle={false} notes={[{ label, text }]} />
export const SpecimenFontFace = ({ font }) => <SpecimenFontSheet faces={[font]} showFaces />
