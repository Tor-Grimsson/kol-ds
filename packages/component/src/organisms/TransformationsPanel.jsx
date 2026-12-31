import { useState } from 'react'
import Button from '../atoms/Button.jsx'
import Input from '../atoms/Input.jsx'
import OriginPicker from '../atoms/OriginPicker.jsx'
import Toggle from '../atoms/Toggle.jsx'
import AlignmentGrid from '../molecules/AlignmentGrid.jsx'
import ButtonGroup from '../molecules/ButtonGroup.jsx'
import InputGroup from '../molecules/InputGroup.jsx'
import MenuDropdown from '../molecules/MenuDropdown.jsx'
import FieldPair from '../molecules/FieldPair.jsx'
import { Tooltip } from '../utilities/Popover.jsx'
import { onSum } from '../hooks/sum.js'
import {LabeledControlSection } from './SettingsPanel.jsx'
import { RailAct, RailMoreActions } from './RailSections.jsx'

const Btn = ({ icon, label, pressed, onClick, ...rest }) => (
  <Tooltip label={label} triggerClassName="relative inline-flex shrink-0">
    <Toggle icon={icon} label={label} pressed={pressed} onChange={onClick} iconSize={16} className="desk:size-6! shrink-0" {...rest} />
  </Tooltip>
)

const FIELD = { size: 'xs', hug: true, scrub: true }

function Amount({ value, unit, onChange, acts, ...rest }) {
  return (
    <InputGroup size="xs" className="w-full">
      <Input {...FIELD} className="min-w-0 flex-1 pr-0!" value={`${value}${unit}`} onCommit={onSum((n) => onChange(Math.round(n * 100) / 100))} {...rest} />
      {acts.map(([icon, label, onClick]) => (
        <Tooltip key={icon} label={label} triggerClassName="inline-flex shrink-0">
          <Button variant="primary" size="xs" iconOnly={icon} iconSize={12} aria-label={label} className="w-4!" onClick={onClick} />
        </Tooltip>
      ))}
    </InputGroup>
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
  const size = (k) => (n) => put(k)(Math.max(1, n))
  const press = (kind, ...args) => onTransform?.(kind, ...args)
  const sy = v.locked ? v.scale : v.scaleY
  return (
    <LabeledControlSection variant="editor" label="Transformations">
      <div className="flex flex-col gap-2" data-transformations>
        <FieldPair size="xs" data-transform-group="origin"
          first={<span className="flex items-center gap-2">
            <OriginPicker size="xs" ariaLabel="Transform origin" value={origin.pick} onChange={(pick) => onView?.({ origin: { ...origin, pick, at: null } })} />
            <Btn icon="crosshair" label="Place the origin on the canvas" pressed={placing || !!origin.at}
              onClick={() => onView?.(origin.at ? { origin: { ...origin, at: null }, placing: false } : { placing: !placing })} data-origin-place />
          </span>}
          second={<MenuDropdown fused={false} ariaLabel="Origin on a metric line" className="min-w-0 flex-1" value={origin.line ?? 'box'}
            options={LINES.map(([value, label]) => ({ value, label }))} onChange={(line) => onView?.({ origin: { ...origin, line: line === 'box' ? null : line, at: null } })} data-origin-line />} />
        <FieldPair size="xs" link={v.locked} data-transform-group="scale"
          first={<Amount prefix="W" aria-label="Scale, in percent" unit="%" value={v.scale} onChange={size('scale')}
            acts={[['contract-cross', 'Scale down', () => press('scale', 100 / v.scale, 100 / sy)]]} />}
          second={<Amount prefix="H" aria-label="Scale height, in percent" unit="%" value={sy} onChange={size(v.locked ? 'scale' : 'scaleY')}
            acts={[['expand-cross', 'Scale up', () => press('scale', v.scale / 100, sy / 100)]]} />}
          trailing={<RailAct icon="aspect-ratio" label={v.locked ? 'Scale width and height apart' : 'Scale width and height together'} lit={v.locked}
            className={v.locked ? 'bg-(--kol-ui-selected)! [&_.kol-btn-svg]:text-(--kol-ui-selected-ink)!' : ''}
            onClick={() => setV((s) => ({ ...s, locked: !s.locked, scaleY: s.scale }))} />} />
        <FieldPair size="xs"
          first={<Amount iconLeft="angle" aria-label="Rotate, in degrees" unit="°" value={v.rotate} onChange={put('rotate')} data-transform-group="rotate"
            acts={[['rotate-left', 'Rotate counter clockwise', () => press('rotate', v.rotate)], ['rotate-right', 'Rotate clockwise', () => press('rotate', -v.rotate)]]} />}
          second={<ButtonGroup variant="icons" className="w-full" data-transform-group="flip" options={[
            { icon: 'flip-horizontal', ariaLabel: 'Flip across', onPress: () => press('flipX') },
            { icon: 'flip-vertical', ariaLabel: 'Flip up', onPress: () => press('flipY') },
            { icon: 'rotate-object', ariaLabel: 'Turn a quarter', onPress: () => press('rotate', -90) },
          ]} />} />
        <FieldPair size="xs"
          first={<Amount iconLeft="italic" aria-label="Slant across, in degrees" unit="°" value={v.slantX} onChange={put('slantX')} data-transform-group="slant"
            acts={[['arrow-left', 'Slant left', () => press('slantX', -v.slantX)], ['arrow-right', 'Slant right', () => press('slantX', v.slantX)]]} />}
          second={<Amount iconLeft="arrows-vertical" aria-label="Slant up, in degrees" unit="°" value={v.slantY} onChange={put('slantY')} data-transform-group="slant-up"
            acts={[['arrow-down', 'Slant down', () => press('slantY', -v.slantY)], ['arrow-up', 'Slant up', () => press('slantY', v.slantY)]]} />} />
        <FieldPair size="xs"
          first={<fieldset disabled={stroke || !canCombine} className="m-0 flex w-full min-w-0 border-0 p-0" data-transform-group="combine">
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
