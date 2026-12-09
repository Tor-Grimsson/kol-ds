/* TransformationsPanel — Glyphs' Transformations panel, group for group and in its order: the origin, Scale, Rotate,
   Slant, Flip and turn, Align, Combine. Lifted from kol-fxr src/typelab/TransformationsPanel.jsx
   (plan-2026-12-08-ds-owns-the-ui 3.2). The values are amounts a button applies, not a state the letter sits in; the
   field keeps its amount for the next press. The maths and the origin's store stay in the app:
   origin { pick, at, line } and placing: the viewer's origin; onView(patch) sets them ({ origin }, { placing }).
   onTransform(kind, ...args): a press, kind one of scale (sx, sy), rotate (deg, counter clockwise positive), slantX
     (deg), slantY (deg), flipX (), flipY (); the app moves the selection (else the whole line) round the origin.
   canAlign, onAlign(how): left, centre, right, top, middle, bottom.
   stroke: a stroke letter (Combine is dimmed with its reason); canCombine, onCombine(op): union, subtract, intersect.
   A value's steps are KOL's Input `stepper` (the arrows press the field's own arrow keys: 1, Shift 10). */
import { useState } from 'react'
import Button from '../atoms/Button.jsx'
import Input from '../atoms/Input.jsx'
import OriginPicker from '../atoms/OriginPicker.jsx'
import Dropdown from '../molecules/Dropdown.jsx'
import { Tooltip } from '../utilities/Popover.jsx'
import { LabeledControlSection } from './SettingsPanel.jsx'

/* a 24 icon button, the rail's trailing column */
const Btn = ({ icon, label, ...rest }) => <Tooltip label={label} triggerClassName="relative inline-flex shrink-0"><Button iconOnly={icon} aria-label={label} iconSize={16} className="size-6! shrink-0" {...rest} /></Tooltip>

/* a number with its unit, KOL's step arrows inside it at the right */
function StepField({ label, value, unit, onChange, ...rest }) {
  const set = (n) => Number.isFinite(n) && onChange(Math.round(n * 100) / 100)
  return <Input size="sm" stepper aria-label={label} value={`${value}${unit}`} className="ml-3 w-[101px]! shrink-0" inputClassName="text-right" onCommit={(t) => set(parseFloat(t))} {...rest} />
}
/* A VALUE ROW, MEASURED (Glyphs, halved, the panel 229 wide scaled to the rail's 240, x 1.048): the button either side
   centred at 41 and 188 of the rail, the field 85 wide with its steps 16 more (101, 65 to 166), the value set right,
   the rows 28 apart (Glyphs' 26 to 29). The 24 field and button, KOL's */
const ROW = 'ml-[13px] flex items-center [&>:last-child]:ml-2.5'

const LINES = [['box', 'Metrics'], ['baseline', 'Baseline'], ['xHeight', 'x-height'], ['capHeight', 'Cap height'], ['ascender', 'Ascender'], ['descender', 'Descender']]
const ALIGN = [['left', 'align-horizontal-left', 'Align left'], ['centre', 'align-horizontal-center', 'Align centre'], ['right', 'align-horizontal-right', 'Align right'], ['top', 'align-vertical-top', 'Align top'], ['middle', 'align-vertical-center', 'Align middle'], ['bottom', 'align-vertical-bottom', 'Align bottom']]
const COMBINE = [['union', 'boolean-unite', 'Union'], ['subtract', 'boolean-subtract', 'Subtract'], ['intersect', 'boolean-intersect', 'Intersect']]

export default function TransformationsPanel({ origin = {}, placing = false, onView, onTransform, canAlign = false, onAlign, stroke = false, canCombine = false, onCombine }) {
  const [v, setV] = useState({ scale: 110, scaleY: 110, locked: true, rotate: 5, slantX: 5, slantY: 5 })
  const put = (k) => (n) => setV((s) => ({ ...s, [k]: n }))
  const press = (kind, ...args) => onTransform?.(kind, ...args)
  const sy = v.locked ? v.scale : v.scaleY
  return (
    <LabeledControlSection variant="editor" label="Transformations">
      <div className="flex flex-col gap-2" data-transformations>
        {/* THE ORIGIN: a point of the box, placed by hand on the canvas, or the box's x on a metric line */}
        <div className="flex items-center gap-2" data-transform-group="origin">
          <OriginPicker size="sm" ariaLabel="Transform origin" value={origin.pick} onChange={(pick) => onView?.({ origin: { ...origin, pick, at: null } })} />
          <Btn icon="crosshair" label="Place the origin on the canvas" pressed={placing || !!origin.at} aria-pressed={placing || !!origin.at}
            onClick={() => onView?.(origin.at ? { origin: { ...origin, at: null }, placing: false } : { placing: !placing })} data-origin-place />
          <Dropdown fused={false} ariaLabel="Origin on a metric line" className="min-w-0 flex-1" value={origin.line ?? 'box'}
            options={LINES.map(([value, label]) => ({ value, label }))} onChange={(line) => onView?.({ origin: { ...origin, line: line === 'box' ? null : line, at: null } })} data-origin-line />
        </div>
        <div className="flex flex-col gap-1">
          <div className={ROW} data-transform-group="scale">
            <Btn icon="contract-cross" label="Scale down" onClick={() => press('scale', 100 / v.scale, 100 / sy)} data-scale-down />
            <StepField label="Scale" value={v.scale} unit="%" onChange={put('scale')} data-scale />
            <Btn icon="expand-cross" label="Scale up" onClick={() => press('scale', v.scale / 100, sy / 100)} data-scale-up />
          </div>
          <div className={ROW} data-transform-group="scale-height">
            <Btn icon={v.locked ? 'lock' : 'unlock'} label={v.locked ? 'Scale width and height apart' : 'Scale width and height together'} pressed={v.locked} aria-pressed={v.locked}
              onClick={() => setV((s) => ({ ...s, locked: !s.locked, scaleY: s.scale }))} data-scale-lock />
            <StepField label="Scale height" value={sy} unit="%" disabled={v.locked} onChange={put('scaleY')} data-scale-y />
            <span className="ml-2.5 size-6 shrink-0" />
          </div>
          <div className={ROW} data-transform-group="rotate">
            <Btn icon="rotate-left" label="Rotate counter clockwise" onClick={() => press('rotate', v.rotate)} data-rotate-ccw />
            <StepField label="Rotate" value={v.rotate} unit="°" onChange={put('rotate')} data-rotate />
            <Btn icon="rotate-right" label="Rotate clockwise" onClick={() => press('rotate', -v.rotate)} data-rotate-cw />
          </div>
          <div className={ROW} data-transform-group="slant">
            <Btn icon="arrow-left" label="Slant left" onClick={() => press('slantX', -v.slantX)} data-slant-left />
            <StepField label="Slant across" value={v.slantX} unit="°" onChange={put('slantX')} data-slant-x />
            <Btn icon="arrow-right" label="Slant right" onClick={() => press('slantX', v.slantX)} data-slant-right />
          </div>
          <div className={ROW} data-transform-group="slant-up">
            <Btn icon="arrow-down" label="Slant down" onClick={() => press('slantY', -v.slantY)} data-slant-down />
            <StepField label="Slant up" value={v.slantY} unit="°" onChange={put('slantY')} data-slant-y />
            <Btn icon="arrow-up" label="Slant up" onClick={() => press('slantY', v.slantY)} data-slant-up />
          </div>
        </div>
        <div className="flex items-center justify-center gap-2" data-transform-group="flip">
          <Btn icon="flip-horizontal" label="Flip across" onClick={() => press('flipX')} data-flip="h" />
          <Btn icon="flip-vertical" label="Flip up" onClick={() => press('flipY')} data-flip="v" />
          <Btn icon="rotate-object" label="Turn a quarter" onClick={() => press('rotate', -90)} data-turn />
        </div>
        <div className="flex items-center justify-center gap-2" data-transform-group="align">
          {ALIGN.map(([how, icon, label]) => <Btn key={how} icon={icon} label={label} disabled={!canAlign} onClick={() => onAlign?.(how)} data-align-to={how} />)}
        </div>
        <div className="flex items-center justify-center gap-2" data-transform-group="combine">
          {COMBINE.map(([op, icon, label]) => (
            <Btn key={op} icon={icon} label={stroke ? `${label}: a stroke letter's lines are not filled shapes` : label} disabled={stroke || !canCombine}
              onClick={() => onCombine?.(op)} data-combine={op} />
          ))}
        </div>
      </div>
    </LabeledControlSection>
  )
}
