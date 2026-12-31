import { useMemo, useRef, useState } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import Swatch from './Swatch.jsx'
import Toggle from '../atoms/Toggle.jsx'
import ButtonBase from '../atoms/ButtonBase.jsx'
import Input, { useFieldCommit } from '../atoms/Input.jsx'
import FieldPair from './FieldPair.jsx'
import InputGroup from './InputGroup.jsx'
import { useOneMenu } from './Menu.jsx'
import { usePopover, PopoverPanel, Tooltip } from '../utilities/Popover.jsx'
import { RowMarks, rowPick } from '../utilities/rowPick.jsx'

/**
 * ColorInputRow: swatch chip + `#` hex input row. The single merged form of
 * the brand editor's ColorField (layer color assignment: palette-ref popover
 * behind the swatch) and SwatchRow (palette-slot editing: lock toggle +
 * token-name column): one core with additive slots instead of two
 * overlapping molecules. Supersedes both lobby briefs (lobby/ColorField.md,
 * lobby/SwatchRow.md).
 *
 * Modes (additive on the core swatch + hex input):
 *   refs: the swatch becomes a popover trigger over a 6-column grid
 *                   of palette entries. Entries arrive PRE-RESOLVED
 *                   ({ value, label, hex }), no `palette:` string convention,
 *                   no resolver seam; the app keeps its own resolution logic.
 *                   Picking a cell fires onChange(entry.value) and closes.
 *   lock: `onToggleLock` makes the swatch the lock toggle: a sibling
 *                   absolute overlay span (NOT inside the swatch: its
 *                   overflow-hidden would clip it) shows the lock/unlock glyph,
 *                   pinned visible when locked, on hover otherwise. Ignored
 *                   when `refs` is set: the swatch has one click affordance.
 *   tokenName: adds the resolved-token readout column and switches the
 *                   row from a flex row to the fixed 4-column grid
 *                   (24px / label / token / input).
 *
 *   picker: PickerFill, handed in (a molecule cannot import the
 *                   organism): the swatch opens its square and hue, with the
 *                   refs grid and Theme / None in its footer (kol-fxr's
 *                   ColorField, plan-2026-12-08-ds-owns-the-ui 3.7). Wins over
 *                   the refs popover and the lock toggle.
 *   inline: the Labs row: the 24 swatch, the label as an eyebrow, the
 *                   hex at the end. With `hideLabel` it is the paint bar: the
 *                   swatch inside the hex field (Input's slotLeft), bleeding the
 *                   field's padding so it sits flush at the box edge.
 *
 * The hex value renders as bare UPPER digits behind the `#` prefix and
 * commits on blur or Enter (kol-fxr's ColorField: a per-keystroke write pushed
 * a partial hex into the store, one undo entry a character): a short hex grows
 * (`expandHex`), anything else reverts, Escape restores, and the commit emits
 * onChange('#' + digits.toUpperCase()): the `.toUpperCase()` is value
 * normalization, not copy casing. SwatchRow's dead `edited` prop is dropped;
 * Composition only: no color math, no store coupling.
 *
 * Props:
 *   value: current color: '#RRGGBB', a refs entry's `value`, or
 *                     null (renders the transparent "None" swatch)
 *   onChange: (next: string | null) => void: '#'+UPPER hex on a hex
 *                     commit or a picker drag, entry.value on a palette pick,
 *                     autoValue on Theme, null on None
 *   picker: the PickerFill component (see Modes)
 *   inline: the Labs order, or with hideLabel the paint bar (see Modes)
 *   label: row label (kol-helper-12); also prefixes aria-labels
 *   hideLabel: suppress the visible label (aria keeps it)
 *   refs: [{ value, label, hex? }] palette entries → popover mode.
 *                     `hex` may be omitted when `resolveRef` is supplied
 *   resolveRef: (value) => hex, the RESOLVER SEAM. Without it, every
 *                     entry must arrive pre-resolved and a `palette:accent`
 *                     value cannot be shown at all: the swatch has no hex and
 *                     the subtitle prints the raw ref. With it, a consumer
 *                     keeps its own palette and this row renders live against
 *                     it (editor-set-is-behind-its-source, kol-fxr 2026-09-03:
 *                     its ColorField takes `palette` and calls `resolveColor`)
 *   autoValue: the THEME state's value, typically a `var(--kol-*)`
 *                     token that flips with light/dark. Set, the popover
 *                     offers a Theme button; unset, it does not: a field with
 *                     no auto value has no theme to fall back to
 *   size: control step for the hex input, 'xs'|'sm'|'md'|'lg'
 *                     (default 'sm'). A rail renders a dozen of these and the
 *                     step is the rail's decision, not each row's
 *   locked: lock overlay pinned visible, aria-pressed on the swatch
 *   onToggleLock: () => void, swatch click toggles the lock
 *   tokenName: resolved token readout (kol-helper-10) → grid mode
 *   disabled: opacity-30 + pointer-events-none + aria-disabled
 *   unused: muted slot: transparent swatch, label/token drop to
 *                     text-meta/text-subtle, input dims
 *   selected: the row is picked: a wash behind it, out to the
 *                     rail section's edges. In every variant
 *   onSelect: () => void, a press anywhere on the row
 *   paint: `joined`: a paint that is not a colour, `{ name, swatch, kind? }`.
 *                     The name stands where the hex does and is pressed
 *                     (`onSwatch`), `swatch` is the small picture's style, and
 *                     `lit` rings the field. Opacity and the rest as the hex row
 *   columns: `joined` with `actions`: 'own' makes the actions' column
 *                     as wide as what is in it (FieldPair's `columns`)
 *   grip: a grip at the row's left, seen while the pointer is on
 *                     it: { label, onPointerDown, onMove } as ButtonGrip's,
 *                     `dragging` while this row is dragged, `drop`
 *                     ('before' | 'after') where the dragged row would land;
 *                     with usePointerSort
 */
function ColorInputRowDefault({
  value,
  onChange,
  label,
  hideLabel = false,
  refs,
  resolveRef,
  autoValue,
  size = 'xs',
  locked = false,
  onToggleLock,
  tokenName,
  disabled = false,
  unused = false,
  picker: Picker,
  inline = false,
  selected,
  onSelect,
  grip,
  className = '',
}) {
  const pick = rowPick({ selected, onSelect, grip })
  const hasRefs = Array.isArray(refs) && refs.length > 0
  const hasPopover = !Picker && (hasRefs || autoValue != null)
  const isLockToggle = !Picker && !hasPopover && typeof onToggleLock === 'function'
  const inBar = inline && hideLabel
  const isGrid = tokenName != null
  const labelVisible = label != null && !hideLabel

  const isVar = typeof value === 'string' && value.startsWith('var(')
  const isNone = value == null

  const resolve = (v) => {
    if (v == null) return null
    const entry = hasRefs ? refs.find((r) => r.value === v) : undefined
    return entry?.hex ?? resolveRef?.(v) ?? (typeof v === 'string' && v.startsWith('#') ? v : null)
  }
  const activeRef = hasRefs ? refs.find((r) => r.value === value) : undefined
  const displayHex = resolve(value)
  const digits = isVar || isNone ? '' : (displayHex ?? '').replace(/^#/, '').toUpperCase()
  const showTransparent = unused || (isNone && !isVar)
  const subtitle = isNone
    ? 'None'
    : isVar
      ? 'Theme'
      : (activeRef?.label ?? (displayHex ? '#' + digits : String(value)))

  const [open, setOpen] = useState(false)
  const popover = usePopover({ open, onOpenChange: setOpen, placement: 'bottom-start', offset: 4 })
  useOneMenu(open, () => setOpen(false))

  const chip = (swatchSize) => (
    <Swatch
      hex={showTransparent ? null : (isVar ? value : displayHex)}
      size={swatchSize}
      showTransparent={showTransparent}
    />
  )

  const swatchCell = Picker ? (
    <span className={`inline-flex items-center shrink-0${inBar ? ' -ml-[var(--kol-input-px,12px)] -my-[var(--kol-input-py,3px)]' : ''}`}>
      <Picker
        variant="hex"
        color={/^#[0-9a-f]{6}/i.test(displayHex ?? '') ? displayHex.slice(0, 7) : '#808080'}
        onChange={(hex) => onChange?.(hex.slice(0, 7))}
        alpha={false}
        placement="bottom-start"
        label={`${label ?? 'Color'}: ${subtitle}`}
        trigger={chip(inBar ? 'control-sm' : 24)}
        footer={({ close }) => (
          <div className="flex flex-col gap-2">
            {hasRefs && (
              <div className="grid grid-cols-6 gap-1">
                {refs.map((entry) => (
                  <Swatch
                    key={entry.value}
                    frame
                    hex={entry.hex ?? resolveRef?.(entry.value) ?? '#000000'}
                    size="fill"
                    selected={value === entry.value}
                    title={entry.label}
                    onClick={() => { onChange?.(entry.value); close() }}
                  />
                ))}
              </div>
            )}
            <div className="flex gap-2">
              {autoValue != null && (
                <Toggle variant="primary" className="flex-1 min-w-0" pressed={isVar} onChange={() => { onChange?.(autoValue); close() }}>Theme</Toggle>
              )}
              <Toggle variant="primary" className="flex-1 min-w-0" pressed={isNone} onChange={() => { onChange?.(null); close() }}>None</Toggle>
            </div>
          </div>
        )}
      />
    </span>
  ) : hasPopover ? (
    <button
      type="button"
      ref={popover.refs.setReference}
      {...popover.getReferenceProps()}
      aria-label={`${label ?? 'Color'}: ${subtitle}`}
      className="inline-flex items-center shrink-0"
    >
      {chip(24)}
    </button>
  ) : isLockToggle ? (
    <Tooltip label={locked ? 'Unlock' : 'Lock'} asChild>
    <button
      type="button"
      onClick={onToggleLock}
      aria-pressed={locked}
      className="group relative inline-flex h-6 w-6 shrink-0"
    >
      {chip('stretch')}
      <span
        aria-hidden="true"
        className={`absolute inset-0 inline-flex items-center justify-center rounded-[var(--kol-radius-2)] transition-opacity bg-fg-ab-48 text-white pointer-events-none ${
          locked ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
        }`}
      >
        <IconLoader name={locked ? 'lock' : 'unlock'} size={12} />
      </span>
    </button>
    </Tooltip>
  ) : (
    chip(24)
  )

  const labelCls = `kol-helper-12 truncate leading-normal ${unused ? 'text-meta' : 'text-emphasis'}`

  const hexField = useFieldCommit(digits, (text) => {
    const d = expandHex(text)
    if (d) onChange?.('#' + d.toUpperCase())
  }, { step: false })

  const hexInput = (
    <Input
      variant="primary"
      size={size}
      slotLeft={inBar ? swatchCell : undefined}
      prefix="#"
      chars={6}
      maxLength={6}
      placeholder={isVar ? 'auto' : '–'}
      value={hexField.value}
      onChange={hexField.onChange}
      onBlur={hexField.onBlur}
      onKeyDown={hexField.onKeyDown}
      disabled={disabled}
      aria-label={label ? `${label} hex` : 'Hex color'}
      className={unused ? 'opacity-50' : ''}
    />
  )

  const stateCls = `items-center gap-2 ${disabled ? 'opacity-30 pointer-events-none' : ''} ${pick.className} ${className}`

  return (
    <>
      {inline ? (
        <div className={`flex ${stateCls}${inBar ? '' : ' gap-3'}`} aria-disabled={disabled || undefined} {...pick.props}>
          <RowMarks grip={grip} />
          {!inBar && swatchCell}
          {labelVisible && <span className="kol-eyebrow text-meta whitespace-nowrap">{label}</span>}
          {!inBar && <div className="flex-1" />}
          {hexInput}
          {inBar && <div className="flex-1" />}
        </div>
      ) : isGrid ? (
        <div
          className={`grid ${stateCls}`}
          style={{ gridTemplateColumns: '24px 1fr 1fr 1fr' }}
          aria-disabled={disabled || undefined}
          {...pick.props}
        >
          <RowMarks grip={grip} />
          {swatchCell}
          <span className={labelCls}>{labelVisible ? label : ''}</span>
          <span className={`kol-helper-10 truncate leading-normal ${unused ? 'text-subtle' : 'text-meta'}`}>
            {tokenName}
          </span>
          {hexInput}
        </div>
      ) : (
        <div className={`flex ${stateCls}`} aria-disabled={disabled || undefined} {...pick.props}>
          <RowMarks grip={grip} />
          {swatchCell}
          {labelVisible && <span className={`${labelCls} flex-1 min-w-0`}>{label}</span>}
          {hexInput}
        </div>
      )}
      {hasPopover && (
        <PopoverPanel
          popover={popover}
          panel={false}
          focus={false}
          className="kol-menu-panel flex flex-col gap-2"
          style={{ minWidth: 200 }}
        >
          {hasRefs && (
            <div className="grid grid-cols-6 gap-1">
              {refs.map((entry) => (
                <Swatch
                  key={entry.value}
                  frame
                  hex={entry.hex ?? resolveRef?.(entry.value) ?? null}
                  size="fill"
                  selected={entry.value === value}
                  title={entry.label}
                  onClick={() => {
                    onChange?.(entry.value)
                    setOpen(false)
                  }}
                />
              ))}
            </div>
          )}
          <div className="flex items-center gap-2">
            {autoValue != null && (
              <button
                type="button"
                onClick={() => { onChange?.(autoValue); setOpen(false) }}
                aria-pressed={isVar}
                className="flex items-center gap-1.5 kol-helper-12 text-body rounded px-1.5 h-6 border border-ui-line"
              >
                <Swatch hex={resolve(autoValue) ?? autoValue} size={14} />
                Theme
              </button>
            )}
            <button
              type="button"
              onClick={() => { onChange?.(null); setOpen(false) }}
              aria-pressed={isNone}
              className="flex items-center gap-1.5 kol-helper-12 text-body rounded px-1.5 h-6 border border-ui-line"
            >
              <Swatch
                hex="#FFFFFF"
                size={14}
                showTransparent
              />
              None
            </button>
          </div>
        </PopoverPanel>
      )}
    </>
  )
}

const HEX_KOLBOX = /^[0-9a-f]{6}$/i
export function expandHex(raw) {
  const d = String(raw ?? '').trim().replace(/^#/, '')
  if (!/^[0-9a-f]+$/i.test(d)) return null
  if (d.length === 1) return d.repeat(6)
  if (d.length === 2) return d.repeat(3)
  if (d.length === 3) return [...d].map((c) => c + c).join('')
  return d.length === 6 ? d : null
}
function ColorInputRowJoined({ size = 'xs', label, paint, value, resolved, onChange, onSwatch, opacity, onOpacity, actions, lit = false, hidden = false, clearable = false, picker: Picker, columns, selected, onSelect, grip }) {
  const pick = rowPick({ selected, onSelect, grip })
  const hex = HEX_KOLBOX.test(String(value ?? '').replace('#', '')) ? String(value).replace('#', '').toUpperCase() : null
  const swatch = resolved ?? (hex ? `#${hex}` : null)
  const swatchRef = useRef(null)
  const [picking, setPicking] = useState(false)
  const anchor = useMemo(() => ({
    getBoundingClientRect() {
      const sw = swatchRef.current?.getBoundingClientRect()
      const field = swatchRef.current?.closest('[data-fill-row]')?.getBoundingClientRect()
      return field ? { left: field.left, right: field.left, top: field.top, bottom: field.top } : sw
    },
    contains: (t) => !!swatchRef.current?.contains(t),
  }), [])
  const hexField = useFieldCommit(hex ?? String(value ?? ''), (text) => {
    if (clearable && !text) { if (value) onChange?.(null); return }
    const d = expandHex(text)
    if (d) onChange?.(`#${d.toLowerCase()}`)
  }, { step: false })
  const op = opacity == null ? null : Math.round(opacity)
  const gives = size === 'xs' && op != null
  const setOp = (text) => { const n = parseFloat(text); if (Number.isFinite(n)) onOpacity?.(Math.min(100, Math.max(0, n))) }
  const chip = (
    <Swatch
      ref={swatchRef}
      hex={swatch}
      size={size === 'lg' ? 20 : 16}
      title={label}
      aria-label={`${label}: ${swatch ?? hexField.value}`}
      aria-expanded={onSwatch ? lit : picking}
      className="kol-color-row-swatch outline-none focus-visible:outline-solid focus-visible:outline-1"
      onClick={(e) => (onSwatch ? onSwatch(e) : setPicking((o) => !o))}
    />
  )
  const open = (e) => onSwatch?.(e)
  const paintChip = paint && (
    <ButtonBase hover={false} tabIndex={-1} aria-hidden onClick={open} className="kol-color-row-swatch size-4 shrink-0 rounded-sm bg-cover bg-center" style={paint.swatch} />
  )
  const field = (
    <InputGroup size={size} aria-label={label} className={`w-full flex-1 ${paint && lit ? 'outline-1 outline-solid outline-(--kol-accent-primary)' : ''}`.trim()} data-fill-field data-paint-field={paint ? paint.kind ?? '' : undefined}>
      {paint
        ? <Input size={size} slotLeft={paintChip} readOnly role="button" aria-label={`Edit ${String(paint.kind ?? paint.name).toLowerCase()}`} aria-expanded={lit} value={paint.name} onClick={open}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(e) } }}
            className={`min-w-0 cursor-pointer ${gives ? 'flex-[1_1_82px] desk:pr-0!' : 'flex-1'}`} inputClassName="cursor-pointer select-none" data-fill-paint />
        : <Input size={size} slotLeft={chip} aria-label={`${label} hex`} {...hexField} className={`min-w-0 ${gives ? 'flex-[1_1_82px] desk:pr-0!' : 'flex-1'}`} inputClassName="uppercase" data-fill-hex />}
      {op != null && (
        <Input size={size} preset={size === 'xs' ? 'rail' : undefined} suffix="%" aria-label={`${label} opacity`} value={op} readOnly={!onOpacity} onCommit={setOp}
          className={size === 'xs' ? 'w-14 min-w-12.5! shrink-[99]' : `shrink-0 ${size === 'lg' ? 'w-22' : 'w-18'}`} inputClassName="kol-color-row-opacity" data-fill-opacity />
      )}
    </InputGroup>
  )
  const picker = !paint && !onSwatch && Picker && (
        <Picker
          anchor={anchor}
          open={picking}
          onClose={() => setPicking(false)}
          color={swatch && HEX_KOLBOX.test(swatch.replace('#', '')) ? swatch : undefined}
          opacity={op ?? 100}
          onChange={({ value: v, opacity: o }) => { onChange?.(v.toLowerCase()); if (op != null && o !== op) onOpacity?.(o) }}
        />
      )
  const root = `kol-color-row--joined min-w-0 flex-1 ${hidden ? 'is-hidden' : ''}`
  return actions
    ? <><FieldPair span columns={columns} className={root} selected={selected} onSelect={onSelect} grip={grip} data-fill-row={paint?.row ?? ''} first={field} trailing={actions} />{picker}</>
    : <div className={`${root} flex items-center ${pick.className}`.trim()} data-fill-row={paint?.row ?? ''} {...pick.props}><RowMarks grip={grip} />{field}{picker}</div>
}

function ColorInputRowReadonly({ label, value, swatches, onChange, picker: Picker, selected, onSelect, grip, className = '' }) {
  const pick = rowPick({ selected, onSelect, grip })
  return (
    <div className={`kol-color-row--readonly flex w-full items-center gap-[12px] ${pick.className} ${className}`.trim()} {...pick.props}>
      <RowMarks grip={grip} />
      {Picker && <Picker variant="swatches" label={label} color={value} swatches={swatches} onChange={onChange} />}
      <p className="kol-color-row-label min-w-0 flex-1 truncate">{label}</p>
      <p className="kol-color-row-value shrink-0 uppercase">{value}</p>
    </div>
  )
}

export default function ColorInputRow({ variant, joined, ...props }) {
  const build = variant
  if (build === 'readonly') return <ColorInputRowReadonly {...props} />
  return (joined ?? build === 'joined') ? <ColorInputRowJoined {...props} /> : <ColorInputRowDefault {...props} />
}
