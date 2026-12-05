import { useRef, useState } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { toneClass } from '../utilities/tone.js'
import { glyphSize } from '../hooks/glyphLadders.js'

/**
 * Input — single-input atom built on the .kol-control shell.
 *
 *   variant unset (default)    — the nearest `kol-tone-*` wrapper's tone, else filled
 *   variant="filled"           — persistent solid bg (= button primary chrome)
 *   variant="outline"          — bordered, transparent bg — THE secondary
 *                                treatment (2026-07-08 chrome law: one
 *                                secondary, always subordinate to filled)
 *   ONE INPUT, ITS LOOK THE THEME'S (plan-2026-11-29-one-set-fold W2): height, padding, gap, radius, the fill, the
 *                                focus line, the value's and the affixes' type, the glyph's size and line are
 *                                `--kol-input-*` (kol-theme kol-components-atoms.css, Input); the default theme leaves them
 *                                unset and draws what the default path always drew, `data-theme-variant="kolbox"` sets
 *                                kolbox's per size (sm the 24 field, md the rail's search 32, lg the search modal's 44).
 *                                `variant="kolbox"` and `variant="folio"` are accepted and do nothing but keep their old
 *                                default size, sm (their branches are in `_tmp/2026-11-29-one-set-fold/`).
 *                                Every field: the press that focuses it selects its whole value, a second press places the
 *                                caret; `hug` sizes the value to its text (a number field, its unit right after it); `text`
 *                                marks a field for words (a theme may set its type, kolbox the sans 11 / 16).
 *   tone="inverse"             — the dark chip (`fg-ab-24`) for a washed plane
 *                                (ControlToneInverse, 2026-08-27); same prop on ViewToggle · Dropdown
 *   size="xs"                  — the panel rung (ControlsXsRung, 2026-09-01):
 *                                kol-mono-8 in a 22px shell; opt-in by prop
 *   onCommit                   — `(trimmed) => void` on blur / Enter (Escape
 *                                restores): the rack commits a module name or a
 *                                scope expression, not every keystroke. With it
 *                                the field keeps a local draft seeded from
 *                                `value`; `onChange` still fires live if given.
 *                                After the commit the draft RE-SNAPS to `value`,
 *                                so a rejected commit falls back to the last
 *                                good value rather than lingering — which makes
 *                                `type="number"` + `onCommit` the draft/commit
 *                                number idiom outright (parse and clamp at the
 *                                call site; fxr's NumberField, retired 2026-09-03).
 *                                It is `useFieldCommit` (W2, adopted for every field): a changed value
 *                                commits on Enter or leaving, Escape restores and leaves, ArrowUp and
 *                                ArrowDown step a number by 1 (Shift 10) and commit.
 *   variant="bare"             — no chrome (InputIconGapAndBareVariant, kol-fxr 2026-12-03): the value alone (its
 *                                slots and `unit` beside it), no ground, padding, height, radius or focus line; it
 *                                sizes to its text (`minChars` characters at least, 6 unset) and takes the row's type
 *                                and ink; its `unit` is in the value's type and ink, not the meta ink. For a rename in
 *                                place, where the host row shows the editing state. `minChars` (InputBareNarrowAndUnit,
 *                                kol-fxr 2026-12-03: the timeline's one-digit time cells) lowers or drops the floor. `unitQuiet` (InputBareUnitQuiet,
 *                                kol-fxr 2026-12-03): the unit in the affixes' muted ink (`--kol-input-affix-color`, unset
 *                                fg-meta, kolbox oq-64), 2 after the value, still in the value's type
 *   variant="ghost"            — legacy alias, resolves to outline
 *   variant="property"         — the Figma property field (PropertyField,
 *                                2026-08-12): filled chrome, dim `affordance`
 *                                (letter or icon node) at a 6px gap, the value
 *                                HUGS its own length (mono ch-width — number-
 *                                safe, no `size` attr), and `unit` renders
 *                                IMMEDIATELY after the value (`0°`, `100%`).
 *                                Shell fills its cell, content left-packed.
 *                                Width tracks `value` — controlled usage only.
 *
 *   size="sm" / "md" (default) / "lg" — matched padding + type class
 *
 * Sizing:
 *   preset — `rail` (2026-10-25): the control in a rail's row — its rung's height, 8 at the sides instead of the
 *     rung's 12 (*"call it a variant or preset for input on rails"*); the Slider's readout passes it through
 *   chars — HTML `size` attribute on the inner input. When set, the inner
 *     <input> sizes to N characters and the shell hugs (padding + prefix +
 *     N chars + suffix + padding). Use for known-format values (hex,
 *     percentage, integer counts). Drops `flex-1` so the input doesn't
 *     overflow into empty trailing space.
 *   width — explicit shell width override (e.g. "100%", "240px"). For
 *     stretch behavior, set the shell width and let the inner input fill.
 *
 * Props:
 *   prefix / suffix — small static text (e.g. "#", "%") rendered inside
 *     the shell at text-meta. aria-hidden — affordances, not labels.
 *   iconLeft — name of a leading icon rendered inside the shell (e.g.
 *     "search-16"). iconSize overrides the size-derived default.
 *   slotLeft — arbitrary leading node rendered inside the shell, before
 *     iconLeft/prefix — the paint-bar anatomy ([swatch] FFFFFF is ONE
 *     container, not two boxes; ColorSwatchFieldSizing 2026-08-12). The
 *     consumer owns the node's sizing; the shell's padding frames it.
 *   slotRight — its trailing mirror: an interactive node inside the shell, after the unit /
 *     suffix — a combo field's chevron (the design editor's type size, 2026-09-27: the chevron
 *     sat OUTSIDE the field as a second control). Not aria-hidden: it is a control.
 *   stepper — the step arrows (InputKolboxInterAndStepArrows, kol-fxr 2026-12-04, after Glyphs): an up and a down arrow
 *     at the field's right end, each a press of ArrowUp or ArrowDown (by 1, Shift 10, then commit). Needs `onCommit`; a
 *     value that is not a number does not step. Out of the tab order (the keys already step). `.kol-input-step` in kol-theme.
 *   error — the field's error (float-everything W3 row 36, 2026-11-04): `true` marks it (`aria-invalid`, the
 *     alert-triangle in the error ink at the trailing edge); a string is also the message under the field, in
 *     the hint role with the info glyph.
 *
 * Chrome (bg/border/padding/transition/disabled) comes from .kol-control;
 * Input owns prefix/suffix/icon layout + the inner <input> styling.
 */

/* the old theme words in `variant`: accepted, nothing but their old default size (W2, on the retirement ledger) */
const THEME_WORDS = ['kolbox', 'folio']

const SIZE_TYPE = { xs: 'kol-mono-8', sm: 'kol-mono-12', md: 'kol-mono-14', lg: 'kol-mono-16' }

/* a field's first press: the press that focuses a field selects its whole value; a press in a focused field places the
   caret. A mousedown handler for any field <input> (ColorInputRow's hex and opacity take it too). */
export function selectOnFirstPress(e) {
  const el = e.currentTarget
  if (e.button !== 0 || document.activeElement === el || el.disabled || el.readOnly) return
  e.preventDefault()
  el.focus()
  el.select()
}

/* the field's arrow step: a number, alone or with a unit after it (12, -4.5, 45°, 50%), moves by `by`; anything else
   (a hex, a word, empty) does not step and gives null */
const STEPPABLE = /^\s*(-?\d*\.?\d+)\s*(°|%|px|pt|ms|s|x)?\s*$/
export function stepText(text, by) {
  const m = STEPPABLE.exec(String(text ?? ''))
  if (!m) return null
  const places = (m[1].split('.')[1] ?? '').length
  return `${Number((parseFloat(m[1]) + by).toFixed(places))}${m[2] ?? ''}`
}

/* the field's commit, one place for every field (Input's own, ColorInputRow's hex and opacity, Slider's readout): a draft
   while editing; Enter or leaving commits it, when it differs; Escape puts back the value from before the edit and
   leaves the field; ArrowUp and ArrowDown step a number by 1, with Shift by 10, and commit at once (`step: false`
   for a value that is not a number). `commit(text)` gets the trimmed text. Returns the <input>'s props. */
export function useFieldCommit(value, commit, { step = true } = {}) {
  const shown = value == null ? '' : String(value)
  const [draft, setDraft] = useState(null)
  const live = useRef(null)
  const end = (text) => { live.current = null; setDraft(null); if (text != null && text.trim() !== shown) commit?.(text.trim()) }
  return {
    value: draft ?? shown,
    onChange: (e) => { live.current = e.target.value; setDraft(e.target.value) },
    onBlur: () => end(live.current),
    onKeyDown: (e) => {
      if (e.key === 'Enter') { e.preventDefault(); e.currentTarget.blur() }
      else if (e.key === 'Escape') {
        /* the field takes this Escape: a window or the editor hears the next one */
        e.preventDefault(); e.stopPropagation()
        live.current = null; setDraft(null); e.currentTarget.blur()
      } else if (step && (e.key === 'ArrowUp' || e.key === 'ArrowDown') && !e.metaKey && !e.ctrlKey && !e.altKey) {
        const next = stepText(live.current ?? shown, (e.key === 'ArrowUp' ? 1 : -1) * (e.shiftKey ? 10 : 1))
        if (next == null) return
        e.preventDefault(); e.stopPropagation()
        const el = e.currentTarget
        live.current = null; setDraft(null); commit?.(next)
        requestAnimationFrame(() => { if (document.activeElement === el) el.select() })
      }
    },
  }
}

/** @deprecated 2026-11-29 → useFieldCommit (the same hook; plan-2026-11-29-one-set-fold W2, on the retirement ledger) */
export const useKolboxField = useFieldCommit

export default function Input({
  type = 'text',
  value,
  onChange,
  onCommit,
  variant,
  preset,
  tone = 'default',
  size: sizeProp,
  chars,
  prefix,
  suffix,
  slotLeft,
  slotRight,
  affordance,
  unit,
  minChars = 6,
  unitQuiet = false,
  iconLeft,
  iconSize = null,
  placeholder,
  disabled = false,
  error,
  width,
  className = '',
  inputClassName = '',
  hug = false,
  text = false,
  stepper = false,
  ...inputProps
}) {
  /* md, or sm for a caller still passing an old theme word (its field was sm) */
  const size = sizeProp ?? (THEME_WORDS.includes(variant) ? 'sm' : 'md')
  const isNumber = type === 'number'
  const fixedChars = typeof chars === 'number'
  // The text-adjacent ladder — an Input's icon sits in the rung's line box
  // beside the value, exactly like a labelled Button's. `.kol-control-*` and
  // `.kol-btn-*` carry identical padding + type per rung, so the glyph is the
  // same too. This was a local ICON_SIZE with `md: 14` until 0.20.1, the last
  // of the four transcriptions (sm and lg had always agreed).
  const resolvedIconSize = iconSize ?? glyphSize(size)

  // ghost folds into outline (2026-07-08 chrome law): one secondary treatment.
  // property rides the filled chrome — it is a behaviour variant, not new paint.
  const isProperty = variant === 'property'
  const isBare = variant === 'bare'
  const resolvedVariant = variant === 'ghost' ? 'outline' : isProperty ? 'filled' : THEME_WORDS.includes(variant) || isBare ? undefined : variant

  const shellCls = isBare ? `inline-flex min-w-0 items-center cursor-text ${className}`.trim() : [
    'kol-control',
    'kol-input',
    /* no variant → no modifier: the shell inherits a wrapper's tone, else filled (2026-09-03) */
    resolvedVariant && `kol-control--${resolvedVariant}`,
    `kol-control-${size}`,
    /* the rail preset (2026-10-25): 8 at the sides for a rail row's chip — `.kol-control--rail` */
    preset && `kol-control--${preset}`,
    SIZE_TYPE[size],
    'cursor-text',
    /* the dark chip on a washed plane (ControlToneInverse, kol-website 2026-08-27) */
    toneClass(tone),
    text && 'kol-input--text',
    isProperty && 'w-full',
    className,
  ].filter(Boolean).join(' ')

  /* Property width: the shell type is mono, so every glyph is exactly 1ch —
   * `${len}ch` hugs the value with no probe element, and stays number-safe
   * where the HTML `size` attr is ignored (<input type="number">). +2px keeps
   * the caret from clipping at the end. Tracks `value` → controlled only. */
  /* commit-on-blur/Enter (ControlsXsRung, 2026-09-01; the field's commit since W2): `useFieldCommit` keeps a draft
   * while editing and drops it after the commit, so the field shows `value` again and a commit the caller REJECTED falls
   * back to the last good value (kol-fxr's NumberField existed for that re-snap). `onChange` still fires live. */
  const field = useFieldCommit(value, onCommit)
  const commitProps = onCommit
    ? { ...field, onChange: (e) => { field.onChange(e); onChange?.(e) } }
    : null

  /* the step arrows press the field's own arrow keys, so a draft, the commit and the selection behave as the keys do */
  const inputRef = useRef(null)
  const stepKey = (key) => (e) => commitProps?.onKeyDown({ key, shiftKey: e.shiftKey, metaKey: false, ctrlKey: false, altKey: false, preventDefault() {}, stopPropagation() {}, currentTarget: inputRef.current })
  const keepFocus = (e) => e.preventDefault()

  const propertyLen = Math.max(String(value ?? placeholder ?? '').length, 1)

  /* the error: a mark inside, a message under (row 36) */
  const errorMark = error ? <span aria-hidden="true" className="kol-control-error flex items-center shrink-0 pl-2 text-[var(--ui-error)]"><IconLoader name="alert-triangle" size={14} /></span> : null
  const errorText = typeof error === 'string' && error ? (
    <span role="alert" className={`flex items-center gap-1.5 kol-mono-10 text-fg-64`}>
      <IconLoader name="info" size={12} />{error}
    </span>
  ) : null

  /* Pin inner input height to the typography token's line-height. Without
   * this the `<input>` renders ~0.5px taller than the equivalent <button>
   * or <label> at the same kol-mono-N — Chromium computes input height
   * from the font's ascender+descender (font-metric), not strictly from
   * CSS line-height. Result: kol-control-sm ends up 26.5px instead of 26.
   * h-4 / h-[18px] / h-[22px] match the kol-mono-12 / -14 / -16 line-heights; on touch every size is
   * the 16 / 22 rung (D5, 2026-09-29 — see SearchInput) — except inside a hardware panel
   * (`.kol-hw-panel`, 2026-10-02): a module's field keeps its desk height on touch, as the rest of
   * the plate does (kol-components-controls.css). The type still goes to 16px there, so iOS does
   * not zoom into it. */
  const heightCls = `${size === 'xs' ? 'h-3' : size === 'sm' ? 'h-4' : size === 'md' ? 'h-[18px]' : 'h-[22px]'} pointer-coarse:not-[.kol-hw-panel_*]:h-[22px]`

  const inputCls = isBare ? `p-0 bg-transparent border-none outline-none field-sizing-content ${inputClassName}`.trim() : [
    'kol-input-value min-w-0 bg-transparent border-none outline-none text-auto',
    heightCls,
    hug ? 'field-sizing-content' : !fixedChars && !isProperty && 'flex-1',
    /* Balance the dim prefix/suffix visual weight with extra inner padding
     * on the opposite side. Without this the bright value sits closer to
     * the affordance than to the empty edge, reads off-balance (`.kol-input-value--lead` / `--suffix`, the theme's). */
    prefix !== undefined && 'kol-input-value--lead',
    suffix !== undefined && 'kol-input-value--suffix',
    isNumber && 'hide-number-spinners',
    inputClassName,
  ].filter(Boolean).join(' ')

  const shell = (
    <label
      className={shellCls}
      style={width ? { width: typeof width === 'number' ? `${width}px` : width } : undefined}
      aria-disabled={disabled || undefined}
      aria-invalid={error ? true : undefined}
    >
      {slotLeft && (
        <span className="kol-input-slot flex items-center shrink-0">{slotLeft}</span>
      )}
      {iconLeft && (
        <span aria-hidden="true" className="kol-input-icon flex items-center shrink-0">
          <IconLoader name={iconLeft} size={iconSize ?? `var(--kol-input-icon, ${resolvedIconSize}px)`} />
        </span>
      )}
      {prefix !== undefined && (
        <span aria-hidden="true" className="kol-input-lead shrink-0">{prefix}</span>
      )}
      {affordance !== undefined && (
        <span aria-hidden="true" className="text-meta pr-1.5 shrink-0 inline-flex items-center">{affordance}</span>
      )}
      {/* Controlled only when a `value` prop is passed — otherwise stay
        * uncontrolled so prop-less usages (search stubs, quick demos) type
        * normally instead of freezing on a value-without-onChange input.
        * Controlled + no onChange = deliberate display-only → readOnly. */}
      <input
        type={type}
        {...(commitProps
          ? commitProps
          : value !== undefined
            ? { value: value ?? '', onChange, readOnly: !onChange || undefined }
            : { onChange })}
        placeholder={placeholder}
        disabled={disabled}
        spellCheck={false}
        size={fixedChars ? chars : undefined}
        className={inputCls}
        style={isProperty ? { width: `calc(${propertyLen}ch + 2px)` } : isBare ? { minWidth: `${minChars}ch` } : undefined}
        {...inputProps}
        /* the commit pair LAST, so nothing spread above it can shadow onBlur / onKeyDown */
        {...(commitProps || {})}
        onMouseDown={(e) => { inputProps.onMouseDown?.(e); selectOnFirstPress(e) }}
        ref={(el) => { inputRef.current = el; const r = inputProps.ref; if (typeof r === 'function') r(el); else if (r) r.current = el }}
      />
      {unit !== undefined && (
        <span aria-hidden="true" className={`${!isBare ? 'text-meta ' : unitQuiet ? 'ml-0.5 text-[var(--kol-input-affix-color,var(--kol-fg-meta))] ' : ''}shrink-0`}>{unit}</span>
      )}
      {suffix !== undefined && (
        <span aria-hidden="true" className="kol-input-suffix shrink-0">{suffix}</span>
      )}
      {slotRight && (
        <span className="kol-input-trail flex items-center shrink-0 ml-auto">{slotRight}</span>
      )}
      {stepper && commitProps && (
        <span className="kol-input-step flex flex-col shrink-0">
          <button type="button" tabIndex={-1} aria-label="Step up" disabled={disabled} className="kol-input-step-btn" onMouseDown={keepFocus} onClick={stepKey('ArrowUp')}><IconLoader name="chevron-up" size={10} /></button>
          <button type="button" tabIndex={-1} aria-label="Step down" disabled={disabled} className="kol-input-step-btn" onMouseDown={keepFocus} onClick={stepKey('ArrowDown')}><IconLoader name="chevron-down" size={10} /></button>
        </span>
      )}
      {errorMark}
    </label>
  )
  /* a message under the field wraps the shell; without one the shell is the whole atom, as before */
  return errorText ? <span className="inline-flex flex-col gap-1.5" style={width ? { width: typeof width === 'number' ? `${width}px` : width } : undefined}>{shell}{errorText}</span> : shell
}
