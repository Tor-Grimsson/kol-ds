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
import { LabeledControlSection } from './SettingsPanel.jsx'

/* taxonomy-ok: organism — an editor right rail's sections (Position, Layout, Appearance) and their small parts */
/**
 * RailSections — the sections an editor's right rail draws for a selection, and the small parts they share, from
 * kol-fxr's `editor/shell/properties/Sections.jsx` and `parts.jsx` (kol-ds-ui plan-2026-12-09-fxr-forks-home 3.17), word
 * for word. Figma's design 149:26890: Position, Layout, Appearance, the selection head's actions, a paint row that is
 * not a solid, and the stroke's line. The host hands in every value and every write; a control whose write is left out
 * is dimmed with its reason (`RailAct`'s `reason`, `RailDim`), never live and dead.
 *
 *   RailAct          a 16 icon button: a rail header's and a section's actions; `reason` disables it and its tip says why
 *   RailHeadAct      the selection head's icon button at its own size, its label under it
 *   RailHeadSplit    the selection head's boolean: the operation and the ⌄ that opens the menu
 *   RailDim          a group of controls dimmed with its reason, one tip over the group
 *   RailField        a number cell (`onCommit(n)`; text that is not a number is dropped); a string `trailing` is its unit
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

/* a number from a field's text, or null */
const num = (raw) => { const n = parseFloat(raw); return Number.isFinite(n) ? n : null }

/* a 16 icon button: the rail's header and section actions (Figma IconButton, row/icon 16). Its hover and lit frame is
   the kit's 24 (`--kol-kolbox-ctl`; his "look at the gap should be the same as other gaps", 2026-11-19). A control
   works, or is dimmed with its reason: `reason` disables it and the tooltip says why (a control with no `onClick` must
   carry one) */
export const RailAct = ({ className = '', icon, label, lit, reason, ...props }) => {
  const btn = <Button variant="kolbox" iconOnly={icon} aria-label={label} pressed={lit} {...props} disabled={!!reason || props.disabled} className={`size-4! rounded-xs ${className}`}/>
  return reason ? <Tooltip variant="kolbox" label={reason}>{btn}</Tooltip> : btn
}
/* THE SELECTION HEAD'S ACTIONS (plan 95 1.8, 1.9, his word, Figma's head): KOL's kolbox icon button at its own size
   (RailAct's is the row's 16), the label under it so it never covers the layer's name; RailHeadSplit the boolean as KOL's
   split at its 24 step (kol-component 0.407.0), the operation and the ⌄ that opens the menu; kolbox opens its labels under */
export const RailHeadAct = ({ icon, label, lit, reason, ...props }) => (
  <Tooltip variant="kolbox" label={reason ?? label} triggerClassName="inline-flex">
    <Button variant="kolbox" iconOnly={icon} aria-label={label} pressed={lit} {...props} disabled={!!reason || props.disabled} />
  </Tooltip>
)
export const RailHeadSplit = ({ icon, label, menuLabel, open, reason, onClick, onMenu }) => (
  <ButtonSplit variant="action" iconOnly={icon} size="sm" aria-label={label} tooltip={reason ?? label} menuLabel={menuLabel} menuOpen={open} disabled={!!reason} onClick={onClick} onMenu={onMenu} />
)
/* a group of controls dimmed with its reason (one tooltip over the group); the fieldset disables every control in it */
export const RailDim = ({ reason, children }) => (
  <Tooltip variant="kolbox" label={reason}>
    <span data-dimmed="" className="flex w-full min-w-0 opacity-40 [&_*]:pointer-events-none">
      <fieldset disabled className="contents">{children}</fieldset>
    </span>
  </Tooltip>
)

/* a number cell: shows the value with its unit; kolbox's field keys (Input's `onCommit`): Enter or leaving commits,
   Escape restores, the arrows step 1 and 10. Text that is not a number is dropped and the value stays. A unit given as
   text is written onto the value, `100%` as Figma's (plan 91 5.1, was a suffix drawn a gap after it, `100 %`) */
/* W or H with its sizing (plan 95 1.7, KOL's InputMode, Figma's): the ⌄ opens the modes while the size is fixed; a mode
   that is not fixed stands at the field's end as its tag ("Hug"), the number quiet */
export function RailFieldMode({ value, onCommit, lead, sizing, ...rest }) {
  return <InputMode variant="kolbox" prefix={lead} value={value} className="w-full" hug
    modes={sizing.modes} mode={sizing.mode} modeTag={sizing.mode !== 'fixed'} onModeChange={sizing.onMode}
    onCommit={(text) => { const n = num(text); if (n != null) onCommit?.(n) }} {...rest} />
}
export function RailField({ value, onCommit, lead, icon, trailing, ...rest }) {
  const unit = typeof trailing === 'string'
  const glued = unit && value !== '' && value != null
  return (
    <Input variant="kolbox"
      prefix={lead}
      iconLeft={icon}
      {...(glued ? {} : unit ? { suffix: trailing } : { slotRight: trailing })}
      value={glued ? `${value}${trailing}` : value}
      onCommit={(text) => { const n = num(text); if (n != null) onCommit?.(n) }}
      className="w-full"
      hug
      {...rest}
    />
  )
}

/* the align and flip glyphs are KOL's filled ones (plan 95 1.6, his word) */
const ALIGN_H = [['start', 'align-horizontal-left-solid', 'Align left'], ['center', 'align-horizontal-center-solid', 'Align horizontal centers'], ['end', 'align-horizontal-right-solid', 'Align right']]
const ALIGN_V = [['start', 'align-vertical-top-solid', 'Align top'], ['center', 'align-vertical-center-solid', 'Align vertical centers'], ['end', 'align-vertical-bottom-solid', 'Align bottom']]

/* AlignmentRow (Figma 27:9345): the package's AlignmentGrid in its kolbox look, the two strips each filling its cell */
const ALIGN_ITEMS = [...ALIGN_H.map(([mode, icon, title]) => ({ axis: 'h', mode, icon, title })), ...ALIGN_V.map(([mode, icon, title]) => ({ axis: 'v', mode, icon, title }))]
export function RailAlignment({ onAlign, reason }) {
  const grid = <AlignmentGrid layout="strips" items={ALIGN_ITEMS} onAlign={onAlign}/>
  return reason || !onAlign ? <RailDim reason={reason ?? 'Nothing to align to'}>{grid}</RailDim> : grid
}

/* audit 2026-12-03, Figma's shapes from KOL's set (images 18, 23): the rotation field's angle (`angle`), rotate 90 the
   diamond and its arrow (`rotate-object`), the corner radius field's four corners (`corner-independent`).
   Position: alignment; X and Y; rotation and, in the second cell, rotate 90 right (Figma's), flip horizontal, flip vertical.
   `rotatable` false (the one built-in frame): no rotation field and no rotate, the flips alone. `alignable` false leaves
   the alignment row off (a frame alone on its page has nothing to align to) */
export function RailPosition({ x, y, rotation = 0, onX, onY, onRotation, onAlign, alignReason, onRotate, onFlip, flipX = false, flipY = false, rotatable = true, alignable = true }) {
  const flips = [
    { icon: 'flip-horizontal', ariaLabel: 'Flip horizontal', pressed: flipX, onPress: () => onFlip?.('h') },
    { icon: 'flip-vertical', ariaLabel: 'Flip vertical', pressed: flipY, onPress: () => onFlip?.('v') },
  ]
  return (
    <LabeledControlSection variant="editor" label="Position">
      {alignable && <RailAlignment onAlign={onAlign} reason={alignReason} />}
      <FieldPair variant="kolbox"
        first={<RailField lead="X" aria-label="X position" value={Math.round(x ?? 0)} onCommit={(n) => onX(Math.round(n))} />}
        second={<RailField lead="Y" aria-label="Y position" value={Math.round(y ?? 0)} onCommit={(n) => onY(Math.round(n))} />}
      />
      <FieldPair variant="kolbox"
        first={rotatable ? <RailField icon="angle" aria-label="Rotation" value={`${Math.round(rotation)}°`} onCommit={onRotation} /> : <ButtonGroup layout="joined" variant="kolbox" className="w-full" options={flips}/>}
        second={rotatable ? <ButtonGroup layout="joined" variant="kolbox" className="w-full" options={[{ icon: 'rotate-object', ariaLabel: 'Rotate 90° right', onPress: onRotate }, ...flips]}/> : null}
      />
    </LabeledControlSection>
  )
}

/* Layout (design 149:26890): W and H, then one icon, Constrain proportions (the engine's aspect lock) */
/* `sizing` (an auto layout container's or member's): W and H carry their mode */
/* the W and H row, the Layout section's and (plan 95 1.7, Figma's) the Auto layout section's while auto layout is on */
export function RailSizeRow({ w, h, onW, onH, sizing, trailing }) {
  const F = (axis) => (sizing?.[axis] ? RailFieldMode : RailField)
  const W = F('w'), H = F('h')
  return <FieldPair variant="kolbox"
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

/* Appearance (design 149:26890): eye and blend in the heading; opacity and corner radius, then the corners button, which
   opens one field per corner under the row ([TL, TR, BR, BL], the engine's `radii`) and folds back to the one field;
   corners that differ read Mixed there. It ends 12 below its row like every section (R3.1). */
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
      <FieldPair variant="kolbox"
        first={<RailField icon="opacity" aria-label="Opacity" value={opacityMixed ? '' : Math.round(opacity)} placeholder={opacityMixed ? 'Mixed' : undefined} trailing="%" onCommit={(n) => onOpacity?.(Math.min(100, Math.max(0, n)))} />}
        second={onRadius ? radiusField : <RailDim reason={radiusReason}>{radiusField}</RailDim>}
        trailing={<RailAct icon="corner-independent" label="Independent corners" lit={corners} onClick={() => setCorners((c) => !c)} reason={onRadii ? undefined : radiusReason} />}
      />
      {corners && (
        <div className="contents" data-corner-fields>
          <FieldPair variant="kolbox" first={cornerField(CORNER_FIELDS[0])} second={cornerField(CORNER_FIELDS[1])} />
          <FieldPair variant="kolbox" first={cornerField(CORNER_FIELDS[2])} second={cornerField(CORNER_FIELDS[3])} />
        </div>
      )}
      {/* the shape's own fields beside its dots: a star's count and ratio, a polygon's count, an ellipse's arc (plan 59) */}
      {children}
    </LabeledControlSection>
  )
}

/* the selection header's actions (design 149:26890): Use as mask (the design's half-filled glyph), the boolean
   operation with its menu chevron, Edit object (node edit). A write left out is dimmed with its reason (`maskReason`,
   `boolReason`, `nodesReason`). `frame` (W5, Figma's frame header): nothing, a frame's mask is in its menu and it has
   no boolean and no nodes */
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

/* a paint that is not solid, as its row (plan 59 W3): the paint's swatch and its name; a press opens its picker.
   `swatch` is the swatch's style (the host paints it), `label` the paint's name, `row` the paint's kind for
   `data-fill-row`, `kind` the place (Fill, Stroke) */
export function RailPaintField({ swatch, label, row, kind, lit, onOpen, actions }) {
  return (
    <FieldPair variant="kolbox" span data-fill-row={row} data-paint-field={kind} trailing={actions} first={(
      <Button variant="field" onClick={onOpen} aria-label={`Edit ${kind.toLowerCase()}`} aria-expanded={lit}
        iconComponent={<span aria-hidden className="size-4 shrink-0 rounded-sm bg-cover bg-center" style={swatch} />}>
        {label}
      </Button>
    )} />
  )
}

/* STROKE POSITION AND SIDES (W6.1, Figma's stroke line): position and weight, the stroke settings, and Individual sides,
   which opens one field per side under the line ([top, right, bottom, left], the layer's `strokeSides`) and folds back
   to one weight. `canAlign` / `canSides` false leaves that control off (a shape the engine has no such stroke for).
   `layer` is read for `strokeSides`, `strokeWidth`, `strokeAlign` and `type`; every write goes out as `onPatch(patch)` */
const SIDE_FIELDS = [[0, 'Top'], [1, 'Right'], [2, 'Bottom'], [3, 'Left']]
export function RailStrokeLine({ layer, canAlign, canSides, onPatch, settings, lineRef, positions = ['Inside', 'Center', 'Outside'] }) {
  const sides = Array.isArray(layer.strokeSides) ? layer.strokeSides : null
  const sw = layer.strokeWidth ?? 0
  /* several layers (15.5): a weight they do not share comes in as null and reads Mixed */
  const weight = layer.strokeWidth === null ? { value: '', placeholder: 'Mixed' } : { value: sw }
  /* a path's unset position is centred, as paths always drew (plan 59 W2.1); an open path has only that one */
  const align = positions.length === 1 ? 'center' : layer.strokeAlign ?? (layer.type === 'path' ? 'center' : 'inside')
  const word = align[0].toUpperCase() + align.slice(1)
  const side = ([i, name]) => <RailField lead={name[0]} aria-label={`${name} stroke weight`} value={sides[i]} onCommit={(n) => { const next = [...sides]; next[i] = Math.max(0, n); onPatch({ strokeSides: next }) }} />
  return (
    <>
      <div ref={lineRef} data-stroke-line>
      <FieldPair variant="kolbox"
        first={canAlign ? <span className="flex w-full min-w-0"><Dropdown variant="kolbox" tone="grey" ariaLabel="Stroke position" value={word} options={positions} onChange={(v) => onPatch({ strokeAlign: String(v).toLowerCase() })} className="w-full" /></span> : <RailField icon="line" aria-label="Stroke weight" {...weight} onCommit={(n) => onPatch({ strokeWidth: Math.max(0, n) })} />}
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
          <FieldPair variant="kolbox" first={side(SIDE_FIELDS[0])} second={side(SIDE_FIELDS[1])} />
          <FieldPair variant="kolbox" first={side(SIDE_FIELDS[2])} second={side(SIDE_FIELDS[3])} />
        </div>
      )}
    </>
  )
}
