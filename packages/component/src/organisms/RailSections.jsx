import { useState } from 'react'
import Button from '../atoms/Button.jsx'
import Input from '../atoms/Input.jsx'
import AlignmentGrid from '../molecules/AlignmentGrid.jsx'
import ButtonGroup from '../molecules/ButtonGroup.jsx'
import ButtonSplit from '../molecules/ButtonSplit.jsx'
import Dropdown from '../molecules/Dropdown.jsx'
import FieldPair from '../molecules/FieldPair.jsx'
import InputMode from '../molecules/InputMode.jsx'
import { Tooltip } from '../utilities/Popover.jsx'
import { readSum } from '../hooks/sum.js'
import {LabeledControlSection } from './SettingsPanel.jsx'

/* taxonomy-ok: organism — an editor right rail's sections (Position, Layout, Appearance) and their small parts */
/**
 * RailSections — the sections an editor's right rail draws for a selection, and the small parts they share, from
 * kol-fxr's `editor/shell/properties/Sections.jsx` and `parts.jsx` (kol-ds-ui plan-2026-12-09-fxr-forks-home 3.17), word
 * for word. Design 149:26890: Position, Layout, Appearance, the selection head's actions, a paint row that is
 * not a solid, and the stroke's line. The host hands in every value and every write; a control whose write is left out
 * is dimmed with its reason (`RailAct`'s `reason`, `RailDim`), never live and dead.
 *
 *   RailAct          a 16 icon button: a rail header's and a section's actions; `reason` disables it and its tip says why
 *   RailHeadAct      the selection head's icon button at its own size, its label under it
 *   RailHeadSplit    the selection head's boolean: the operation and the ⌄ that opens the menu
 *   RailDim          a group of controls dimmed with its reason, one tip over the group
 *   RailField        a number cell (`onCommit(n)`; a sum such as `100*2` is read, text that is no sum is dropped); a string
 *                    `trailing` is its unit; dragging its lead or icon sideways changes the number (`onScrubStart`, `onScrubEnd`)
 *   RailFieldMode    W or H with its sizing (`sizing: { modes, mode, onMode }`)
 *   RailAlignment    the alignment strips (`onAlign(axis, mode)`)
 *   RailPosition     alignment, X and Y, rotation, rotate 90 and the flips
 *   RailSizeRow      W and H (each with its sizing when given) and a trailing action
 *   RailLayout       the size row with Constrain proportions, then `children`
 *   RailAppearance   eye and blend in the head; opacity, corner radius and Independent corners
 *   RailHeaderActions  Use as mask, the boolean, Edit object
 *   RailPaintField   a paint that is not solid: its swatch (`swatch`, a style) and its name (`label`); a press opens it
 *   RailStrokeLine   the stroke's position and weight, its settings and Individual sides
 */

const num = readSum

export const RailAct = ({ className = '', icon, label, lit, reason, ...props }) => {
  const btn = <Button iconOnly={icon} aria-label={label} pressed={lit} {...props} disabled={!!reason || props.disabled} className={`size-4! rounded-xs ${className}`}/>
  return reason ? <Tooltip label={reason}>{btn}</Tooltip> : btn
}
export const RailHeadAct = ({ icon, label, lit, reason, ...props }) => (
  <Tooltip label={reason ?? label} triggerClassName="inline-flex">
    <Button iconOnly={icon} aria-label={label} pressed={lit} {...props} disabled={!!reason || props.disabled} />
  </Tooltip>
)
export const RailHeadSplit = ({ icon, label, menuLabel, open, reason, onClick, onMenu }) => (
  <ButtonSplit variant="action" iconOnly={icon} size="xs" aria-label={label} tooltip={reason ?? label} menuLabel={menuLabel} menuOpen={open} disabled={!!reason} onClick={onClick} onMenu={onMenu} />
)
export const RailDim = ({ reason, children }) => (
  <Tooltip label={reason}>
    <span data-dimmed="" className="flex w-full min-w-0 opacity-40 [&_*]:pointer-events-none">
      <fieldset disabled className="contents">{children}</fieldset>
    </span>
  </Tooltip>
)

export function RailFieldMode({ value, onCommit, lead, sizing, ...rest }) {
  return <InputMode size="xs" prefix={lead} value={value} className="w-full" hug
    modes={sizing.modes} mode={sizing.mode} modeTag={sizing.mode !== 'fixed'} onModeChange={sizing.onMode}
    onCommit={(text) => { const n = num(text); if (n != null) onCommit?.(n) }} {...rest} />
}
export function RailField({ value, onCommit, lead, icon, trailing, ...rest }) {
  const unit = typeof trailing === 'string'
  const glued = unit && value !== '' && value != null
  return (
    <Input size="xs"
      prefix={lead}
      iconLeft={icon}
      {...(glued ? {} : unit ? { suffix: trailing } : { slotRight: trailing })}
      value={glued ? `${value}${trailing}` : value}
      onCommit={(text) => { const n = num(text); if (n != null) onCommit?.(n) }}
      className="w-full"
      hug
      scrub
      {...rest}
    />
  )
}

const ALIGN_H = [['start', 'align-horizontal-left-solid', 'Align left'], ['center', 'align-horizontal-center-solid', 'Align horizontal centers'], ['end', 'align-horizontal-right-solid', 'Align right']]
const ALIGN_V = [['start', 'align-vertical-top-solid', 'Align top'], ['center', 'align-vertical-center-solid', 'Align vertical centers'], ['end', 'align-vertical-bottom-solid', 'Align bottom']]

const ALIGN_ITEMS = [...ALIGN_H.map(([mode, icon, title]) => ({ axis: 'h', mode, icon, title })), ...ALIGN_V.map(([mode, icon, title]) => ({ axis: 'v', mode, icon, title }))]
export function RailAlignment({ onAlign, reason }) {
  const grid = <AlignmentGrid layout="strips" items={ALIGN_ITEMS} onAlign={onAlign}/>
  return reason || !onAlign ? <RailDim reason={reason ?? 'Nothing to align to'}>{grid}</RailDim> : grid
}

export function RailPosition({ x, y, rotation = 0, onX, onY, onRotation, onAlign, alignReason, onRotate, onFlip, flipX = false, flipY = false, rotatable = true, alignable = true }) {
  const flips = [
    { icon: 'flip-horizontal', ariaLabel: 'Flip horizontal', pressed: flipX, onPress: () => onFlip?.('h') },
    { icon: 'flip-vertical', ariaLabel: 'Flip vertical', pressed: flipY, onPress: () => onFlip?.('v') },
  ]
  return (
    <LabeledControlSection variant="editor" label="Position">
      {alignable && <RailAlignment onAlign={onAlign} reason={alignReason} />}
      <FieldPair size="xs"
        first={<RailField lead="X" aria-label="X position" value={Math.round(x ?? 0)} onCommit={(n) => onX(Math.round(n))} />}
        second={<RailField lead="Y" aria-label="Y position" value={Math.round(y ?? 0)} onCommit={(n) => onY(Math.round(n))} />}
      />
      <FieldPair size="xs"
        first={rotatable ? <RailField icon="angle" aria-label="Rotation" value={`${Math.round(rotation)}°`} onCommit={onRotation} /> : <ButtonGroup layout="joined" variant="icons" className="w-full" options={flips}/>}
        second={rotatable ? <ButtonGroup layout="joined" variant="icons" className="w-full" options={[{ icon: 'rotate-object', ariaLabel: 'Rotate 90° right', onPress: onRotate }, ...flips]}/> : null}
      />
    </LabeledControlSection>
  )
}

export function RailSizeRow({ w, h, onW, onH, sizing, trailing }) {
  const F = (axis) => (sizing?.[axis] ? RailFieldMode : RailField)
  const W = F('w'), H = F('h')
  return <FieldPair size="xs"
    first={<W lead="W" aria-label="Width" value={Math.round(w ?? 0)} onCommit={onW} sizing={sizing?.w} />}
    second={<H lead="H" aria-label="Height" value={Math.round(h ?? 0)} onCommit={onH} sizing={sizing?.h} />}
    trailing={trailing}
  />
}
export function RailLayout({ w, h, onW, onH, locked = false, onLock, lockReason, sizing, children }) {
  return (
    <LabeledControlSection variant="editor" label="Layout">
      <RailSizeRow w={w} h={h} onW={onW} onH={onH} sizing={sizing}
        trailing={<RailAct icon="expand" label="Constrain proportions" lit={locked} onClick={onLock} reason={onLock ? undefined : lockReason ?? 'This layer has no size to keep'} />} />
      {children}
    </LabeledControlSection>
  )
}

const CORNER_FIELDS = [[0, 'corner-top-left', 'Top left radius'], [1, 'corner-top-right', 'Top right radius'], [3, 'corner-bottom-left', 'Bottom left radius'], [2, 'corner-bottom-right', 'Bottom right radius']]
export function RailAppearance({ visible = true, onVisible, blendRef, blendLit = false, onBlend, opacity = 100, onOpacity, radius = 0, onRadius, radii = null, onRadii, radiusReason = 'This layer has no corners', children }) {
  const [corners, setCorners] = useState(false)
  const mixed = radius == null || (Array.isArray(radii) && radii.some((r) => r !== radii[0]))
  const opacityMixed = opacity == null
  const corner = (i) => Math.round((Array.isArray(radii) ? radii[i] : radius) ?? 0)
  const cornerField = ([i, icon, label]) => <RailField icon={icon} aria-label={label} value={corner(i)} onCommit={(n) => onRadii?.(i, Math.max(0, Math.round(n)))} />
  const radiusField = <RailField icon="corner-independent" aria-label="Corner radius" value={mixed ? '' : Math.round(radius)} placeholder={mixed ? 'Mixed' : undefined} onCommit={(n) => onRadius?.(Math.max(0, Math.round(n)))} disabled={!onRadius} />
  return (
    <LabeledControlSection variant="editor"
      label="Appearance"
      end={(
        <>
          <RailAct icon={visible ? 'eye-on' : 'eye-off'} label={visible ? 'Hide layer' : 'Show layer'} onClick={onVisible} />
          <span ref={blendRef} className="inline-flex"><RailAct icon="paint-drop" label="Blend mode" lit={blendLit} onClick={onBlend} /></span>
        </>
      )}
    >
      <FieldPair size="xs"
        first={<RailField icon="opacity" aria-label="Opacity" value={opacityMixed ? '' : Math.round(opacity)} placeholder={opacityMixed ? 'Mixed' : undefined} trailing="%" onCommit={(n) => onOpacity?.(Math.min(100, Math.max(0, n)))} />}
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
      <RailHeadAct icon="mask-solid" label={mask ? 'Release mask' : 'Use as mask'} lit={mask} onClick={onMask} reason={onMask ? undefined : maskReason} />
      <span ref={boolRef} className="inline-flex">
        <RailHeadSplit icon="boolean-unite-solid" label="Boolean operation" menuLabel="Boolean operations" open={boolLit} onClick={onBool} onMenu={onBoolMenu} reason={onBool ? undefined : boolReason} />
      </span>
      <RailHeadAct icon="edit-object" label="Edit object" onClick={onNodes} reason={onNodes ? undefined : nodesReason} />
    </>
  )
}

export function RailPaintField({ swatch, label, row, kind, lit, onOpen, actions }) {
  return (
    <FieldPair size="xs" span data-fill-row={row} data-paint-field={kind} trailing={actions} first={(
      <Button variant="field" onClick={onOpen} aria-label={`Edit ${kind.toLowerCase()}`} aria-expanded={lit}
        iconComponent={<span aria-hidden className="size-4 shrink-0 rounded-sm bg-cover bg-center" style={swatch} />}>
        {label}
      </Button>
    )} />
  )
}

const SIDE_FIELDS = [[0, 'Top'], [1, 'Right'], [2, 'Bottom'], [3, 'Left']]
export function RailStrokeLine({ layer, canAlign, canSides, onPatch, settings, lineRef, positions = ['Inside', 'Center', 'Outside'] }) {
  const sides = Array.isArray(layer.strokeSides) ? layer.strokeSides : null
  const sw = layer.strokeWidth ?? 0
  const weight = layer.strokeWidth === null ? { value: '', placeholder: 'Mixed' } : { value: sw }
  const align = positions.length === 1 ? 'center' : layer.strokeAlign ?? (layer.type === 'path' ? 'center' : 'inside')
  const word = align[0].toUpperCase() + align.slice(1)
  const side = ([i, name]) => <RailField lead={name[0]} aria-label={`${name} stroke weight`} value={sides[i]} onCommit={(n) => { const next = [...sides]; next[i] = Math.max(0, n); onPatch({ strokeSides: next }) }} />
  return (
    <>
      <div ref={lineRef} data-stroke-line>
      <FieldPair size="xs"
        first={canAlign ? <span className="flex w-full min-w-0"><Dropdown fused={false} tone="primary" ariaLabel="Stroke position" value={word} options={positions} onChange={(v) => onPatch({ strokeAlign: String(v).toLowerCase() })} className="w-full" /></span> : <RailField icon="line" aria-label="Stroke weight" {...weight} onCommit={(n) => onPatch({ strokeWidth: Math.max(0, n) })} />}
        second={canAlign ? (sides ? null : <RailField icon="stroke-weight" aria-label="Stroke weight" {...weight} onCommit={(n) => onPatch({ strokeWidth: Math.max(0, n) })} />) : null}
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
