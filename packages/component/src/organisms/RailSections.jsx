import { useState } from 'react'
import Button from '../atoms/Button.jsx'
import Toggle from '../atoms/Toggle.jsx'
import RailFieldButton from '../atoms/RailFieldButton.jsx'
import Input from '../atoms/Input.jsx'
import AlignmentGrid from '../molecules/AlignmentGrid.jsx'
import ButtonGroup from '../molecules/ButtonGroup.jsx'
import ToolSplit from '../molecules/ToolSplit.jsx'
import MenuDropdown from '../molecules/MenuDropdown.jsx'
import FieldPair from '../molecules/FieldPair.jsx'
import ColorInputRow from '../molecules/ColorInputRow.jsx'
import InputGroup from '../molecules/InputGroup.jsx'
import { Menu } from '../molecules/Menu.jsx'
import { Tooltip } from '../utilities/Popover.jsx'
import { onSum } from '../hooks/sum.js'
import {LabeledControlSection } from './SettingsPanel.jsx'

/* taxonomy-ok: organism, an editor right rail's sections (Position, Layout, Appearance) and their small parts */
/**
 * RailSections: the sections an editor's right rail draws for a selection, and the small parts they share, from
 * kol-fxr's `editor/shell/properties/Sections.jsx` and `parts.jsx` (kol-ds-ui plan-2026-12-09-fxr-forks-home 3.17), word
 * for word. Design 149:26890: Position, Layout, Appearance, the selection head's actions, a paint row that is
 * not a solid, and the stroke's line. The host hands in every value and every write; a control whose write is left out
 * is dimmed with its reason (`RailAct`'s `reason`, `RailDim`), never live and dead.
 *
 *   RailAct          a 16 icon button: a rail header's and a section's actions; `reason` disables it and its tip says why
 *                    `size="xs"` is the selection head's, 24, its label under it
 *   RailHeadSplit    the selection head's boolean: the operation and the ⌄ that opens the menu
 *   RailDim          a group of controls dimmed with its reason, one tip over the group
 *   RailAlignment    the alignment strips (`onAlign(axis, mode)`)
 *   RailPosition     alignment, X and Y, rotation, rotate 90 and the flips, then `children`; `alignable`, `rotatable` and
 *                    `flippable` false leave each out, and with no turn and no flip the row is gone
 *   RailSizeRow      W and H (each with its sizing when given) and a trailing action; `link` draws the bridge between them
 *   RailLayout       the size row with Constrain proportions, then `children`
 *   RailAppearance   eye and blend in the head; opacity, corner radius and Independent corners
 *   RailHeaderActions  Use as mask, the boolean, Edit object
 *   RailPaintField   a paint that is not solid, as the hex row (`ColorInputRow variant="joined"` with `paint`): its swatch (`swatch`, a
 *                    style) and its name (`label`); a press opens it; `opacity`, `onOpacity`, `selected`, `onSelect`, `grip` as the hex row's
 *   RailStrokeLine   the stroke's position and weight, its settings and Individual sides
 *
 * A value of `null` reads Mixed, for several layers whose values differ; what is typed then goes to the write as ever. So for x,
 * y, rotation, w, h, opacity, radius and each of `radii`.
 *
 * `ends` puts a node of yours at a field's end, inside it, by the field's name, such as a keyframe diamond. A field not in it
 * has none. RailPosition: `{ x, y, rotation }`. RailSizeRow and RailLayout: `{ w, h }`. RailAppearance:
 * `{ opacity, radius, radii }`, `radii` a list in the order of the `radii` prop.
 */

const HeadButton = ({ icon, label, lit, open, onClick, ...props }) => (lit == null
  ? <Button iconOnly={icon} aria-label={label} aria-expanded={open} onClick={onClick} {...props} />
  : <Toggle icon={icon} label={label} pressed={!!lit} onChange={() => onClick?.()} {...props} />)

export const RailAct = ({ className = '', reason, size, ...props }) => {
  if (size === 'xs') {
    return (
      <Tooltip label={reason ?? props.label} triggerClassName="inline-flex">
        <HeadButton {...props} className={className} disabled={!!reason || props.disabled} />
      </Tooltip>
    )
  }
  const btn = <HeadButton {...props} disabled={!!reason || props.disabled} className={`desk:size-4! desk:rounded-xs ${className}`}/>
  return reason ? <Tooltip label={reason}>{btn}</Tooltip> : btn
}
export const RailHeadSplit = ({ icon, label, menuLabel, open, reason, onClick, onMenu }) => (
  <ToolSplit variant="action" icon={icon} size="xs" label={label} tooltip={reason ?? label} menuLabel={menuLabel} menuOpen={open} disabled={!!reason} onClick={onClick} onMenu={onMenu} />
)
export const RailDim = ({ reason, children }) => (
  <Tooltip label={reason}>
    <span data-dimmed="" className="flex w-full min-w-0 opacity-40 [&_*]:pointer-events-none">
      <fieldset disabled className="contents">{children}</fieldset>
    </span>
  </Tooltip>
)

const FIELD = { size: 'xs', className: 'w-full', hug: true, scrub: true }
const shown = (v, unit) => (v === null ? { value: '', placeholder: 'Mixed' } : { value: unit ? `${Math.round(v ?? 0)}${unit}` : Math.round(v ?? 0) })

function SizeField({ value, onCommit, lead, sizing, ...rest }) {
  const field = <Input {...FIELD} prefix={lead} value={value} onCommit={onSum(onCommit)} {...rest} />
  if (!sizing) return field
  const modes = sizing.modes.map((m) => (typeof m === 'string' ? { value: m, label: m } : m))
  const picked = modes.find((m) => String(m.value) === String(sizing.mode))
  const word = sizing.mode !== 'fixed' && picked?.label
  return (
    <InputGroup size="xs" className="w-full">
      <Input {...FIELD} scrub={false} className="min-w-0 flex-1 pr-0!" prefix={lead} value={value} onCommit={onSum(onCommit)} inputClassName={word ? 'kol-input-value--quiet' : ''} {...rest} />
      <Menu align="end" aria-label={`${rest['aria-label']} sizing`} items={modes.map((m) => ({ label: m.label, checked: m === picked, onClick: () => sizing.onMode?.(m.value) }))}
        trigger={({ props }) => (word
          ? <Button size="xs" className="px-1.5!" {...props}>{word}</Button>
          : <Button variant="primary" size="xs" iconOnly="chevron-down" iconSize={8} aria-label={picked?.label} className="w-5!" {...props} />)} />
    </InputGroup>
  )
}

const ALIGN_H = [['start', 'align-horizontal-left-solid', 'Align left'], ['center', 'align-horizontal-center-solid', 'Align horizontal centers'], ['end', 'align-horizontal-right-solid', 'Align right']]
const ALIGN_V = [['start', 'align-vertical-top-solid', 'Align top'], ['center', 'align-vertical-center-solid', 'Align vertical centers'], ['end', 'align-vertical-bottom-solid', 'Align bottom']]

const ALIGN_ITEMS = [...ALIGN_H.map(([mode, icon, title]) => ({ axis: 'h', mode, icon, title })), ...ALIGN_V.map(([mode, icon, title]) => ({ axis: 'v', mode, icon, title }))]
const MORE_KEYS = { tidy: '⌃⌥T', v: '⌃⌥V', h: '⌃⌥H' }
export function RailMoreActions({ onDistribute, distributeReason, onTidy }) {
  return (
    <Menu align="end" aria-label="More actions" items={[
      { label: 'Tidy up', icon: 'grid', kbd: MORE_KEYS.tidy, disabled: !onTidy, onClick: () => onTidy?.() },
      { label: 'Distribute vertical spacing', icon: 'space-evenly-vertical', kbd: MORE_KEYS.v, disabled: !!distributeReason, tooltip: distributeReason, onClick: () => onDistribute('v') },
      { label: 'Distribute horizontal spacing', icon: 'space-evenly-horizontal', kbd: MORE_KEYS.h, disabled: !!distributeReason, tooltip: distributeReason, onClick: () => onDistribute('h') },
    ]}
      trigger={({ open, props }) => <RailAct icon="space-evenly-vertical" label="More actions" open={open} data-more-actions {...props} />} />
  )
}

export function RailAlignment({ onAlign, reason, onDistribute, distributeReason, onTidy }) {
  const more = onDistribute ? <RailMoreActions onDistribute={onDistribute} distributeReason={distributeReason} onTidy={onTidy} /> : undefined
  if (more) return <AlignmentGrid layout="strips" items={ALIGN_ITEMS} onAlign={onAlign} disabled={!!reason || !onAlign} trailing={more} />
  const grid = <AlignmentGrid layout="strips" items={ALIGN_ITEMS} onAlign={onAlign}/>
  return reason || !onAlign ? <RailDim reason={reason ?? 'Nothing to align to'}>{grid}</RailDim> : grid
}

export function RailPosition({ x, y, rotation = 0, onX, onY, onRotation, onAlign, alignReason, onDistribute, distributeReason, onRotate, onFlip, flipX = false, flipY = false, rotatable = true, alignable = true, flippable = true, ends = {}, children }) {
  const flips = [
    { icon: 'flip-horizontal', ariaLabel: 'Flip horizontal', pressed: flipX, onPress: () => onFlip?.('h') },
    { icon: 'flip-vertical', ariaLabel: 'Flip vertical', pressed: flipY, onPress: () => onFlip?.('v') },
  ]
  return (
    <LabeledControlSection variant="editor" label="Position">
      {alignable && <RailAlignment onAlign={onAlign} reason={alignReason} onDistribute={onDistribute} distributeReason={distributeReason} />}
      <FieldPair size="xs"
        first={<Input {...FIELD} prefix="X" aria-label="X position" {...shown(x)} onCommit={onSum((n) => onX(Math.round(n)))} slotRight={ends.x} />}
        second={<Input {...FIELD} prefix="Y" aria-label="Y position" {...shown(y)} onCommit={onSum((n) => onY(Math.round(n)))} slotRight={ends.y} />}
      />
      {(rotatable || flippable) && (
        <FieldPair size="xs"
          first={rotatable ? <Input {...FIELD} iconLeft="angle" aria-label="Rotation" {...shown(rotation, '°')} onCommit={onSum(onRotation)} slotRight={ends.rotation} /> : <ButtonGroup variant="icons" className="w-full" options={flips}/>}
          second={rotatable ? <ButtonGroup variant="icons" className="w-full" options={[{ icon: 'rotate-object', ariaLabel: 'Rotate 90° right', onPress: onRotate }, ...(flippable ? flips : [])]}/> : null}
        />
      )}
      {children}
    </LabeledControlSection>
  )
}

export function RailSizeRow({ w, h, onW, onH, sizing, link, trailing, ends = {} }) {
  return <FieldPair size="xs" link={link}
    first={<SizeField lead="W" aria-label="Width" {...shown(w)} onCommit={onW} sizing={sizing?.w} slotRight={ends.w} />}
    second={<SizeField lead="H" aria-label="Height" {...shown(h)} onCommit={onH} sizing={sizing?.h} slotRight={ends.h} />}
    trailing={trailing}
  />
}
export function RailLayout({ w, h, onW, onH, locked = false, onLock, lockReason, sizing, ends, children }) {
  return (
    <LabeledControlSection variant="editor" label="Layout">
      <RailSizeRow w={w} h={h} onW={onW} onH={onH} sizing={sizing} link={locked} ends={ends}
        trailing={<RailAct icon="aspect-ratio" label="Constrain proportions" lit={locked} className={locked ? 'bg-(--kol-ui-selected)! [&_.kol-btn-svg]:text-(--kol-ui-selected-ink)!' : ''} onClick={onLock} reason={onLock ? undefined : lockReason ?? 'This layer has no size to keep'} />} />
      {children}
    </LabeledControlSection>
  )
}

const CORNER_FIELDS = [[0, 'corner-top-left', 'Top left radius'], [1, 'corner-top-right', 'Top right radius'], [3, 'corner-bottom-left', 'Bottom left radius'], [2, 'corner-bottom-right', 'Bottom right radius']]
export function RailAppearance({ visible = true, onVisible, blendRef, blendLit = false, onBlend, opacity = 100, onOpacity, radius = 0, onRadius, radii = null, onRadii, radiusReason = 'This layer has no corners', ends = {}, children }) {
  const [corners, setCorners] = useState(false)
  const mixed = radius == null || (Array.isArray(radii) && radii.some((r) => r == null || r !== radii[0]))
  const corner = (i) => (Array.isArray(radii) ? radii[i] : radius)
  const cornerField = ([i, icon, label]) => <Input {...FIELD} iconLeft={icon} aria-label={label} {...shown(corner(i))} onCommit={onSum((n) => onRadii?.(i, Math.max(0, Math.round(n))))} slotRight={ends.radii?.[i]} />
  const radiusField = <Input {...FIELD} iconLeft="corner-independent" aria-label="Corner radius" {...shown(mixed ? null : radius)} onCommit={onSum((n) => onRadius?.(Math.max(0, Math.round(n))))} disabled={!onRadius} slotRight={onRadius ? ends.radius : undefined} />
  return (
    <LabeledControlSection variant="editor"
      label="Appearance"
      end={(
        <>
          <RailAct icon={visible ? 'eye-on' : 'eye-off'} label={visible ? 'Hide layer' : 'Show layer'} onClick={onVisible} />
          <span ref={blendRef} className="inline-flex"><RailAct icon="paint-drop" label="Blend mode" open={!!blendLit} onClick={onBlend} /></span>
        </>
      )}
    >
      <FieldPair size="xs"
        first={<Input {...FIELD} iconLeft="opacity" aria-label="Opacity" {...shown(opacity, '%')} onCommit={onSum((n) => onOpacity?.(Math.min(100, Math.max(0, n))))} slotRight={ends.opacity} />}
        second={onRadius ? radiusField : <RailDim reason={radiusReason}>{radiusField}</RailDim>}
        trailing={<RailAct icon="corner-independent" label="Independent corners" lit={corners} onClick={() => setCorners((c) => !c)} reason={onRadii ? undefined : radiusReason} />}
      />
      {corners && (
        <div className="contents" data-corner-fields>
          <FieldPair size="xs" first={cornerField(CORNER_FIELDS[0])} second={cornerField(CORNER_FIELDS[1])} />
          <FieldPair size="xs" first={cornerField(CORNER_FIELDS[2])} second={cornerField(CORNER_FIELDS[3])} />
        </div>
      )}
      {children}
    </LabeledControlSection>
  )
}

export function RailHeaderActions({ frame = false, mask = false, onMask, maskReason = 'Needs a layer below to mask', boolRef, boolLit = false, onBool, onBoolMenu, boolReason = 'Needs two or more shapes', onNodes, nodesReason = 'Only a shape or a path has nodes' }) {
  if (frame) return null
  return (
    <>
      <RailAct size="xs" icon="mask-solid" label={mask ? 'Release mask' : 'Use as mask'} lit={mask} onClick={onMask} reason={onMask ? undefined : maskReason} />
      <span ref={boolRef} className="inline-flex">
        <RailHeadSplit icon="boolean-unite-solid" label="Boolean operation" menuLabel="Boolean operations" open={boolLit} onClick={onBool} onMenu={onBoolMenu} reason={onBool ? undefined : boolReason} />
      </span>
      <RailAct size="xs" icon="edit-object" label="Edit object" onClick={onNodes} reason={onNodes ? undefined : nodesReason} />
    </>
  )
}

export function RailPaintField({ swatch, label, row, kind, lit, onOpen, opacity, onOpacity, actions, columns, selected, onSelect, grip }) {
  return <ColorInputRow variant="joined" size="xs" label={kind} paint={{ name: label, swatch, kind, row }} lit={lit} onSwatch={onOpen} opacity={opacity} onOpacity={onOpacity} actions={actions} columns={columns} selected={selected} onSelect={onSelect} grip={grip} />
}

const SIDE_FIELDS = [[0, 'Top'], [1, 'Right'], [2, 'Bottom'], [3, 'Left']]
export function RailStrokeLine({ layer, canAlign, canSides, onPatch, settings, lineRef, positions = ['Inside', 'Center', 'Outside'] }) {
  const sides = Array.isArray(layer.strokeSides) ? layer.strokeSides : null
  const sw = layer.strokeWidth ?? 0
  const weight = layer.strokeWidth === null ? { value: '', placeholder: 'Mixed' } : { value: sw }
  const align = positions.length === 1 ? 'center' : layer.strokeAlign ?? (layer.type === 'path' ? 'center' : 'inside')
  const word = align[0].toUpperCase() + align.slice(1)
  const side = ([i, name]) => <Input {...FIELD} prefix={name[0]} aria-label={`${name} stroke weight`} value={sides[i]} onCommit={onSum((n) => { const next = [...sides]; next[i] = Math.max(0, n); onPatch({ strokeSides: next }) })} />
  return (
    <>
      <div ref={lineRef} data-stroke-line>
      <FieldPair size="xs"
        first={canAlign ? <span className="flex w-full min-w-0"><MenuDropdown fused={false} variant="primary" ariaLabel="Stroke position" value={word} options={positions} onChange={(v) => onPatch({ strokeAlign: String(v).toLowerCase() })} className="w-full" /></span> : <Input {...FIELD} iconLeft="line" aria-label="Stroke weight" {...weight} onCommit={onSum((n) => onPatch({ strokeWidth: Math.max(0, n) }))} />}
        second={canAlign ? (sides ? null : <Input {...FIELD} iconLeft="stroke-weight" aria-label="Stroke weight" {...weight} onCommit={onSum((n) => onPatch({ strokeWidth: Math.max(0, n) }))} />) : null}
        trailing={(
          <>
            {settings}
            {canSides && <RailAct icon="select-frame" label="Individual sides" lit={!!sides} onClick={() => onPatch(sides ? { strokeSides: undefined, strokeWidth: Math.max(...sides) } : { strokeSides: [sw, sw, sw, sw] })} />}
          </>
        )}
      />
      </div>
      {sides && (
        <div className="contents" data-stroke-sides>
          <FieldPair size="xs" first={side(SIDE_FIELDS[0])} second={side(SIDE_FIELDS[1])} />
          <FieldPair size="xs" first={side(SIDE_FIELDS[2])} second={side(SIDE_FIELDS[3])} />
        </div>
      )}
    </>
  )
}
