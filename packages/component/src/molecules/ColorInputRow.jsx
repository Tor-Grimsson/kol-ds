import { useMemo, useRef, useState } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import ColorSwatch from './ColorSwatch.jsx'
import Button from '../atoms/Button.jsx'
import Input, { selectOnFirstPress, useFieldCommit } from '../atoms/Input.jsx'
import FieldPair from './FieldPair.jsx'
import { usePopover, PopoverPanel, Tooltip } from '../utilities/Popover.jsx'

/**
 * ColorInputRow — swatch chip + `#` hex input row. The single merged form of
 * the brand editor's ColorField (layer color assignment: palette-ref popover
 * behind the swatch) and SwatchRow (palette-slot editing: lock toggle +
 * token-name column) — one core with additive slots instead of two
 * overlapping molecules. Supersedes both lobby briefs (lobby/ColorField.md,
 * lobby/SwatchRow.md).
 *
 * Modes (additive on the core swatch + hex input):
 *   refs          — the swatch becomes a popover trigger over a 6-column grid
 *                   of palette entries. Entries arrive PRE-RESOLVED
 *                   ({ value, label, hex }) — no `palette:` string convention,
 *                   no resolver seam; the app keeps its own resolution logic.
 *                   Picking a cell fires onChange(entry.value) and closes.
 *   lock          — `onToggleLock` makes the swatch the lock toggle: a sibling
 *                   absolute overlay span (NOT inside the swatch — its
 *                   overflow-hidden would clip it) shows the lock/unlock glyph,
 *                   pinned visible when locked, on hover otherwise. Ignored
 *                   when `refs` is set — the swatch has one click affordance.
 *   tokenName     — adds the resolved-token readout column and switches the
 *                   row from a flex row to the fixed 4-column grid
 *                   (24px / label / token / input).
 *
 *   picker        — ColorPickerPopover, handed in (a molecule cannot import the
 *                   organism): the swatch opens its square and hue, with the
 *                   refs grid and Theme / None in its footer (kol-fxr's
 *                   ColorField, plan-2026-12-08-ds-owns-the-ui 3.7). Wins over
 *                   the refs popover and the lock toggle.
 *   inline        — the Labs row: the 24 swatch, the label as an eyebrow, the
 *                   hex at the end. With `hideLabel` it is the paint bar: the
 *                   swatch inside the hex field (Input's slotLeft), bleeding the
 *                   field's padding so it sits flush at the box edge.
 *
 * The hex value renders as bare UPPER digits behind the `#` prefix and
 * commits on blur or Enter (kol-fxr's ColorField: a per-keystroke write pushed
 * a partial hex into the store, one undo entry a character): a short hex grows
 * (`expandHex`), anything else reverts, Escape restores, and the commit emits
 * onChange('#' + digits.toUpperCase()) — the `.toUpperCase()` is value
 * normalization, not copy casing. SwatchRow's dead `edited` prop is dropped;
 * `transparentTone` is an explicit prop, never inferred from the label.
 * Composition only — no color math, no store coupling.
 *
 * Props:
 *   value           — current color: '#RRGGBB', a refs entry's `value`, or
 *                     null (renders the transparent "None" swatch)
 *   onChange        — (next: string | null) => void — '#'+UPPER hex on a hex
 *                     commit or a picker drag, entry.value on a palette pick,
 *                     autoValue on Theme, null on None
 *   picker          — the ColorPickerPopover component (see Modes)
 *   inline          — the Labs order, or with hideLabel the paint bar (see Modes)
 *   label           — row label (kol-helper-12); also prefixes aria-labels
 *   hideLabel       — suppress the visible label (aria keeps it)
 *   refs            — [{ value, label, hex? }] palette entries → popover mode.
 *                     `hex` may be omitted when `resolveRef` is supplied
 *   resolveRef      — (value) => hex — the RESOLVER SEAM. Without it, every
 *                     entry must arrive pre-resolved and a `palette:accent`
 *                     value cannot be shown at all: the swatch has no hex and
 *                     the subtitle prints the raw ref. With it, a consumer
 *                     keeps its own palette and this row renders live against
 *                     it (editor-set-is-behind-its-source, kol-fxr 2026-09-03 —
 *                     its ColorField takes `palette` and calls `resolveColor`)
 *   autoValue       — the THEME state's value, typically a `var(--kol-*)`
 *                     token that flips with light/dark. Set, the popover
 *                     offers a Theme button; unset, it does not — a field with
 *                     no auto value has no theme to fall back to
 *   size            — control step for the hex input, 'xs'|'sm'|'md'|'lg'
 *                     (default 'sm'). A rail renders a dozen of these and the
 *                     step is the rail's decision, not each row's
 *   locked          — lock overlay pinned visible, aria-pressed on the swatch
 *   onToggleLock    — () => void — swatch click toggles the lock
 *   tokenName       — resolved token readout (kol-helper-10) → grid mode
 *   disabled        — opacity-30 + pointer-events-none + aria-disabled
 *   unused          — muted slot: transparent swatch, label/token drop to
 *                     text-meta/text-subtle, input dims
 *   transparentTone — TransparentX stroke tone for the null/unused swatch:
 *                     'warning' (default) | 'error' | 'info' | 'success'
 */
function ColorInputRowDefault({
  value,
  onChange,
  label,
  hideLabel = false,
  refs,
  resolveRef,
  autoValue,
  size = 'sm',
  locked = false,
  onToggleLock,
  tokenName,
  disabled = false,
  unused = false,
  transparentTone = 'warning',
  picker: Picker,
  inline = false,
  className = '',
}) {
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

  const chip = (swatchSize) => (
    <ColorSwatch
      hex={showTransparent ? null : (isVar ? value : displayHex)}
      size={swatchSize}
      showTransparent={showTransparent}
      transparentTone={transparentTone}
      hoverable={false}
    />
  )

  const swatchCell = Picker ? (
    <span className={`inline-flex items-center shrink-0${inBar ? ' -ml-[var(--kol-input-px,12px)] -my-[var(--kol-input-py,3px)]' : ''}`}>
      <Picker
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
                  <ColorSwatch
                    key={entry.value}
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
                <Button tone="sunken" size="sm" className="flex-1 min-w-0" pressed={isVar} onClick={() => { onChange?.(autoValue); close() }}>Theme</Button>
              )}
              <Button tone="sunken" size="sm" className="flex-1 min-w-0" pressed={isNone} onClick={() => { onChange?.(null); close() }}>None</Button>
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
      variant="filled"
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

  const stateCls = `items-center gap-2 ${disabled ? 'opacity-30 pointer-events-none' : ''} ${className}`

  return (
    <>
      {inline ? (
        <div className={`flex ${stateCls}${inBar ? '' : ' gap-3'}`} aria-disabled={disabled || undefined}>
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
        >
          {swatchCell}
          <span className={labelCls}>{labelVisible ? label : ''}</span>
          <span className={`kol-helper-10 truncate leading-normal ${unused ? 'text-subtle' : 'text-meta'}`}>
            {tokenName}
          </span>
          {hexInput}
        </div>
      ) : (
        <div className={`flex ${stateCls}`} aria-disabled={disabled || undefined}>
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
          className="bg-surface-secondary border border-ui-line rounded p-2 flex flex-col gap-2 shadow-[var(--kol-menu-shadow)]"
          style={{ minWidth: 200 }}
        >
          {hasRefs && (
            <div className="grid grid-cols-6 gap-1">
              {refs.map((entry) => (
                <ColorSwatch
                  key={entry.value}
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
                <ColorSwatch hex={resolve(autoValue) ?? autoValue} size={14} hoverable={false} />
                Theme
              </button>
            )}
            <button
              type="button"
              onClick={() => { onChange?.(null); setOpen(false) }}
              aria-pressed={isNone}
              className="flex items-center gap-1.5 kol-helper-12 text-body rounded px-1.5 h-6 border border-ui-line"
            >
              <ColorSwatch
                hex="#FFFFFF"
                size={14}
                showTransparent
                transparentTone={transparentTone}
                hoverable={false}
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
function ColorInputRowJoined({ label, value, resolved, onChange, onSwatch, opacity, onOpacity, actions, lit = false, hidden = false, clearable = false, picker: Picker, accent }) {
  const hex = HEX_KOLBOX.test(String(value ?? '').replace('#', '')) ? String(value).replace('#', '').toUpperCase() : null
  const swatch = resolved ?? (hex ? `#${hex}` : null)
  const swatchRef = useRef(null)
  const [picking, setPicking] = useState(false)
  const anchor = useMemo(() => ({
    getBoundingClientRect() {
      const sw = swatchRef.current?.getBoundingClientRect()
      const rail = swatchRef.current?.closest('[data-rail]')?.getBoundingClientRect()
      return rail ? { left: rail.left, right: rail.left, top: sw.top, bottom: sw.top } : sw
    },
    contains: (t) => !!swatchRef.current?.contains(t),
  }), [])
  const hexField = useFieldCommit(hex ?? String(value ?? ''), (text) => {
    if (clearable && !text) { if (value) onChange?.(null); return }
    const d = expandHex(text)
    if (d) onChange?.(`#${d.toLowerCase()}`)
  }, { step: false })
  const op = opacity == null ? null : Math.round(opacity)
  const opField = useFieldCommit(op, (text) => { const n = parseFloat(text); if (Number.isFinite(n)) onOpacity?.(Math.min(100, Math.max(0, n))) })
  const field = (
      <div className={`kol-color-row-field flex h-(--kol-ctl) min-w-0 flex-1 items-stretch${lit || picking ? ' is-lit' : ''}`} data-fill-field>
        <div className="flex min-w-0 flex-1 items-center gap-2 pr-2 pl-1.5" data-fill-hex>
          <Tooltip asChild label={label}>
          <button
            ref={swatchRef}
            type="button"
            aria-label={`${label}: ${swatch ?? hexField.value}`}
            aria-expanded={onSwatch ? lit : picking}
            className="kol-color-row-swatch relative size-3.5 shrink-0 outline-none focus-visible:outline-solid focus-visible:outline-1"
            style={{ background: swatch ?? 'transparent' }}
            onClick={(e) => (onSwatch ? onSwatch(e) : setPicking((o) => !o))}
          />
          </Tooltip>
          <input
            className="kol-color-row-hex min-w-0 flex-1 self-stretch bg-transparent uppercase outline-none"
            aria-label={`${label} hex`}
            {...hexField}
            onMouseDown={selectOnFirstPress}
          />
        </div>
        {op != null && (
          <>
            <span className="kol-color-row-rule my-px w-px shrink-0" />
            <label className="flex shrink-0 items-center gap-4 self-stretch pr-1 pl-2" data-fill-opacity>
              <input
                aria-label={`${label} opacity`}
                readOnly={!onOpacity}
                {...opField}
                onMouseDown={selectOnFirstPress}
                className="kol-color-row-opacity field-sizing-content min-w-0 self-stretch bg-transparent outline-none"
              />
              <span className="kol-color-row-unit">%</span>
            </label>
          </>
        )}
      </div>
  )
  const picker = !onSwatch && Picker && (
        <Picker
          variant="panel"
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
    ? <><FieldPair span className={root} data-accent={accent === 'secondary' ? accent : undefined} data-fill-row first={field} trailing={actions} />{picker}</>
    : <div className={`${root} flex h-(--kol-ctl) items-center`} data-accent={accent === 'secondary' ? accent : undefined} data-fill-row>{field}{picker}</div>
}

function ColorInputRowReadonly({ label, value, swatches, onChange, picker: Picker, className = '' }) {
  return (
    <div className={`kol-color-row--readonly flex w-full items-center gap-[12px] ${className}`.trim()}>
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
