/* StrokePanel — Glyphs' Stroke panel, laid out as Glyphs': the two sizes on one row, the side with its percent, the
   ends as one group of icons, the corners as another. Lifted from kol-fxr src/typelab/StrokePanel.jsx
   (plan-2026-12-08-ds-owns-the-ui 3.2). The stroke maths stays in the app: it hands the values in and takes each change
   back through a callback (one undo step a change, the app's).
   size { W, H }: the selection's stroke width and height, null when they differ (the fields read Mixed).
   side: the line's side, -1 to 1, null when mixed; onSide(pos) with the new value (null for "on the line").
   end, join: the selection's end and corner, null when mixed; onEnd(v), onJoin(v) with the picked key.
   corners: whether the letter's lines have corners (else Corners is dimmed with its reason). */
import { IconLoader } from '@kolkrabbi/kol-icons'
import Input from '../atoms/Input.jsx'
import ButtonGroup from '../molecules/ButtonGroup.jsx'
import { Tooltip } from '../utilities/Popover.jsx'
import { LabeledControlSection } from './SettingsPanel.jsx'

export const ENDS = [['flat', 'cap-butt', 'Flat'], ['round', 'cap-round', 'Round'], ['square', 'cap-square', 'Square']]
export const JOINS = [['miter', 'join-miter', 'Miter'], ['round', 'join-round', 'Round'], ['bevel', 'join-bevel', 'Bevel']]
const SIDES = [['1', 'align-horizontal-left', 'Left of the line'], ['0', 'align-horizontal-center', 'On the line'], ['-1', 'align-horizontal-right', 'Right of the line']]
const r1 = (v) => Math.round(v * 10) / 10
const toNum = (raw) => { const n = parseFloat(raw); return Number.isFinite(n) ? n : null }

/* three icon buttons in one joined group */
const Pick = ({ label, set, value, onChange }) => (
  <ButtonGroup layout="joined" variant="track" ariaLabel={label} className="w-full" value={value} onChange={onChange}
    options={set.map(([v, icon, word]) => ({ value: v, label: <><IconLoader name={icon} size={16} /><span className="sr-only">{word}</span></> }))} />
)
/* a number cell: Enter or leaving commits, Escape restores; a unit given as text is written onto the value */
function Field({ value, onCommit, trailing, ...rest }) {
  const glued = typeof trailing === 'string' && value !== '' && value != null
  return (
    <Input size="sm" {...(glued ? {} : trailing ? { suffix: trailing } : {})} value={glued ? `${value}${trailing}` : value}
      onCommit={(text) => { const n = toNum(text); if (n != null) onCommit?.(n) }} className="w-full" hug {...rest} />
  )
}
/* a group of controls dimmed with its reason (one tooltip over the group); the fieldset disables every control in it */
const Dim = ({ reason, children }) => (
  <Tooltip label={reason}>
    <span data-dimmed="" className="flex w-full min-w-0 opacity-40 [&_*]:pointer-events-none">
      <fieldset disabled className="contents">{children}</fieldset>
    </span>
  </Tooltip>
)

export default function StrokePanel({ size = {}, onSize, side, onSide, end, onEnd, join, onJoin, corners }) {
  const { W, H } = size
  const sizeField = (which, label) => (
    <Field aria-label={label} value={W == null ? '' : String(r1(which === 'W' ? W : H))} placeholder="Mixed" data-stroke-size={which}
      onCommit={(v) => v > 0 && onSize?.(which, v)} />
  )
  const joins = <Pick label="Corners" set={JOINS} value={join ?? ''} onChange={onJoin} />
  return (
    <LabeledControlSection variant="editor" label="Stroke">
      {/* MEASURED (Glyphs, halved, x 1.048 to the rail): the two sizes on one row each behind Glyphs' arrow (your
          icons' arrows-vertical, the width's turned a quarter); the side group 78 and its percent 74 on the next; the
          ends and the corners each a compact group on a line of its own, centred, 26 a segment; the rows 32 apart */}
      <div className="flex flex-col gap-2" data-stroke-panel>
        <div className="flex items-center gap-2">
          <Tooltip label="Width"><span className="flex size-4 shrink-0 rotate-90 text-(--kol-oq-64)"><IconLoader name="arrows-vertical" size={16} /></span></Tooltip>
          <span className="min-w-0 flex-1">{sizeField('W', 'Stroke width')}</span>
          <Tooltip label="Height"><span className="flex size-4 shrink-0 text-(--kol-oq-64)"><IconLoader name="arrows-vertical" size={16} /></span></Tooltip>
          <span className="min-w-0 flex-1">{sizeField('H', 'Stroke height')}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex w-[78px] shrink-0" data-stroke-side>
            <ButtonGroup layout="joined" variant="track" ariaLabel="Side of the line" className="min-w-0 flex-1" value={side == null ? '' : String(Math.sign(side))}
              onChange={(v) => onSide?.(Number(v) || null)}
              options={SIDES.map(([v, icon, word]) => ({ value: v, label: <><IconLoader name={icon} size={16} /><span className="sr-only">{word}</span></> }))} />
          </div>
          <Field aria-label="Side, percent" trailing="%" value={side == null ? '' : String(Math.round(side * 100))} placeholder="Mixed" className="w-[74px]! shrink-0" data-stroke-pos
            onCommit={(v) => onSide?.(Math.max(-1, Math.min(1, v / 100)) || null)} />
        </div>
        <div className="mx-auto w-[78px]" data-stroke-ends><Pick label="Ends" set={ENDS} value={end ?? ''} onChange={onEnd} /></div>
        <div className="mx-auto w-[78px]" data-stroke-corners>{corners ? joins : <Dim reason="This letter's lines have no corners">{joins}</Dim>}</div>
      </div>
    </LabeledControlSection>
  )
}
