import { useState } from 'react'
import Button from '../atoms/Button.jsx'
import Input from '../atoms/Input.jsx'
import OriginPicker from '../atoms/OriginPicker.jsx'
import Toggle from '../atoms/Toggle.jsx'
import AlignmentGrid from '../molecules/AlignmentGrid.jsx'
import ButtonGroup from '../molecules/ButtonGroup.jsx'
import MenuDropdown from '../molecules/MenuDropdown.jsx'
import FieldPair from '../molecules/FieldPair.jsx'
import { Tooltip } from '../utilities/Popover.jsx'
import {LabeledControlSection } from './SettingsPanel.jsx'
import { RailMoreActions } from './RailSections.jsx'

const Btn = ({ icon, label, pressed, onClick, ...rest }) => (
  <Tooltip label={label} triggerClassName="relative inline-flex shrink-0">
    {pressed === undefined
      ? <Button iconOnly={icon} aria-label={label} iconSize={16} className="desk:size-6! shrink-0" onClick={onClick} {...rest} />
      : <Toggle icon={icon} label={label} pressed={pressed} onChange={onClick} iconSize={16} className="desk:size-6! shrink-0" {...rest} />}
  </Tooltip>
)

function Row({ before, label, value, unit, onChange, after, disabled = false, ...rest }) {
  const set = (text) => { const n = parseFloat(text); if (Number.isFinite(n)) onChange(Math.round(n * 100) / 100) }
  return (
    <div className="flex items-center gap-2" {...rest}>
      {before}
      <fieldset disabled={disabled} className="m-0 min-w-0 flex-1 border-0 p-0">
        <Input stepper disabled={disabled} aria-label={label} value={`${value}${unit}`} onCommit={set} className="w-full" inputClassName="text-right" />
      </fieldset>
      {after ?? <span className="size-6 shrink-0 mobile:size-8" />}
    </div>
  )
}

const LINES = [['box', 'Metrics'], ['baseline', 'Baseline'], ['xHeight', 'x-height'], ['capHeight', 'Cap height'], ['ascender', 'Ascender'], ['descender', 'Descender']]
const ALIGN = { h: { start: 'left', center: 'centre', end: 'right' }, v: { start: 'top', center: 'middle', end: 'bottom' } }
const COMBINE = [['union', 'boolean-unite-solid', 'Union'], ['subtract', 'boolean-subtract-solid', 'Subtract'], ['intersect', 'boolean-intersect-solid', 'Intersect']]

/**
 * TransformationsPanel: Transform shapes by set amounts. Scale, rotate, slant, flip, align and combine shapes by set amounts, as a rail section.
 *
 * The amounts are kept in the panel; a button sends its change with the amount in its field. The align row is an AlignmentGrid.
 *
 * @param {Object} [origin]  the point changes happen around, `{ pick, at, line }`: a point on the box, a place on the canvas, or a font line
 * @param {boolean} [placing=false]  the origin is being placed on the canvas
 * @param {Function} onView  `(patch) => void`, a change to `origin` or `placing`
 * @param {Function} onTransform  `(kind, ...amounts) => void`; kind is scale, rotate, slantX, slantY, flipX or flipY
 * @param {boolean} [canAlign=false]  the align buttons are on
 * @param {Function} [onAlign]  `(how) => void`: left, centre, right, top, middle or bottom
 * @param {Function} [onDistribute]  `(axis) => void`, 'h' or 'v': gives the align row its More actions menu (Distribute horizontal and vertical spacing)
 * @param {string} [distributeReason]  why distributing is off, shown on its rows
 * @param {boolean} [stroke=false]  a stroke letter, whose lines cannot be combined
 * @param {boolean} [canCombine=false]  the combine buttons are on
 * @param {Function} [onCombine]  `(op) => void`: union, subtract or intersect
 */
export default function TransformationsPanel({ origin = {}, placing = false, onView, onTransform, canAlign = false, onAlign, onDistribute, distributeReason, stroke = false, canCombine = false, onCombine }) {
  const [v, setV] = useState({ scale: 110, scaleY: 110, locked: true, rotate: 5, slantX: 5, slantY: 5 })
  const put = (k) => (n) => setV((s) => ({ ...s, [k]: n }))
  const press = (kind, ...args) => onTransform?.(kind, ...args)
  const sy = v.locked ? v.scale : v.scaleY
  return (
    <LabeledControlSection variant="editor" label="Transformations">
      <div className="flex flex-col gap-2" data-transformations>
        <div className="flex items-center gap-2" data-transform-group="origin">
          <OriginPicker size="xs" ariaLabel="Transform origin" value={origin.pick} onChange={(pick) => onView?.({ origin: { ...origin, pick, at: null } })} />
          <Btn icon="crosshair" label="Place the origin on the canvas" pressed={placing || !!origin.at}
            onClick={() => onView?.(origin.at ? { origin: { ...origin, at: null }, placing: false } : { placing: !placing })} data-origin-place />
          <MenuDropdown fused={false} ariaLabel="Origin on a metric line" className="min-w-0 flex-1" value={origin.line ?? 'box'}
            options={LINES.map(([value, label]) => ({ value, label }))} onChange={(line) => onView?.({ origin: { ...origin, line: line === 'box' ? null : line, at: null } })} data-origin-line />
        </div>
        <div className="flex flex-col gap-1">
          <Row label="Scale, in percent" unit="%" value={v.scale} onChange={put('scale')} data-transform-group="scale"
            before={<Btn icon="contract-cross" label="Scale down" onClick={() => press('scale', 100 / v.scale, 100 / sy)} />}
            after={<Btn icon="expand-cross" label="Scale up" onClick={() => press('scale', v.scale / 100, sy / 100)} />} />
          <Row label="Scale height, in percent" unit="%" value={sy} onChange={put('scaleY')} disabled={v.locked} data-transform-group="scale-height"
            before={<Btn icon={v.locked ? 'lock' : 'unlock'} label={v.locked ? 'Scale width and height apart' : 'Scale width and height together'} pressed={v.locked}
              onClick={() => setV((s) => ({ ...s, locked: !s.locked, scaleY: s.scale }))} />} />
          <Row label="Rotate, in degrees" unit="°" value={v.rotate} onChange={put('rotate')} data-transform-group="rotate"
            before={<Btn icon="rotate-left" label="Rotate counter clockwise" onClick={() => press('rotate', v.rotate)} />}
            after={<Btn icon="rotate-right" label="Rotate clockwise" onClick={() => press('rotate', -v.rotate)} />} />
          <Row label="Slant across, in degrees" unit="°" value={v.slantX} onChange={put('slantX')} data-transform-group="slant"
            before={<Btn icon="arrow-left" label="Slant left" onClick={() => press('slantX', -v.slantX)} />}
            after={<Btn icon="arrow-right" label="Slant right" onClick={() => press('slantX', v.slantX)} />} />
          <Row label="Slant up, in degrees" unit="°" value={v.slantY} onChange={put('slantY')} data-transform-group="slant-up"
            before={<Btn icon="arrow-down" label="Slant down" onClick={() => press('slantY', -v.slantY)} />}
            after={<Btn icon="arrow-up" label="Slant up" onClick={() => press('slantY', v.slantY)} />} />
        </div>
        <FieldPair
          first={<ButtonGroup variant="icons" className="w-full" data-transform-group="flip" options={[
            { icon: 'flip-horizontal', ariaLabel: 'Flip across', onPress: () => press('flipX') },
            { icon: 'flip-vertical', ariaLabel: 'Flip up', onPress: () => press('flipY') },
            { icon: 'rotate-object', ariaLabel: 'Turn a quarter', onPress: () => press('rotate', -90) },
          ]} />}
          second={<fieldset disabled={stroke || !canCombine} className="m-0 min-w-0 border-0 p-0" data-transform-group="combine">
            <ButtonGroup variant="icons" className="w-full" options={COMBINE.map(([op, icon, label]) => (
              { icon, ariaLabel: stroke ? `${label}: a stroke letter's lines are not filled shapes` : label, onPress: () => onCombine?.(op) }
            ))} />
          </fieldset>} />
        <AlignmentGrid layout="strips" disabled={!canAlign} onAlign={(axis, mode) => onAlign?.(ALIGN[axis][mode])}
          trailing={onDistribute ? <RailMoreActions onDistribute={onDistribute} distributeReason={distributeReason} /> : undefined} />
      </div>
    </LabeledControlSection>
  )
}
