import { useId, useRef, useState } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { toneClass } from '../utilities/tone.js'
import { glyphSize } from '../hooks/glyphLadders.js'
import ButtonBase from './ButtonBase.jsx'
import FieldError from './FieldError.jsx'

/**
 * Input — A field for one line of text or a number.
 *
 * @param {string}                                                      [value]               the text
 * @param {Function}                                                    [onChange]            called with the event on every key
 * @param {Function}                                                    [onCommit]            `(text) => void`, called on Enter or when the field is left; Escape puts the old text back
 * @param {string}                                                      [type='text']         the input type
 * @param {string}                                                      [placeholder]         the words shown while it is empty
 * @param {'filled'|'outline'|'property'|'bare'}                        [variant]             filled, a border only, a small value with its letter, or no box at all
 * @param {'primary'|'secondary'|'inverted'|'outline'|'ghost'|'sunken'} [tone]                the fill, as on a Button
 * @param {'xs'|'sm'|'md'|'lg'}                                         [size='xs']           the height
 * @param {'rail'}                                                      [preset]              the spacing for a row in a rail
 * @param {string}                                                      [iconLeft]            an icon at the start
 * @param {number}                                                      [iconSize]            the size of that icon
 * @param {ReactNode}                                                   [prefix]              small text at the start, such as #
 * @param {ReactNode}                                                   [suffix]              small text at the end
 * @param {ReactNode}                                                   [affordance]          the letter or icon of a `property` field
 * @param {ReactNode}                                                   [unit]                the unit, right after the value
 * @param {boolean}                                                     [unitQuiet=false]     a faded unit in a `bare` field
 * @param {ReactNode}                                                   [slotLeft]            your own part at the start
 * @param {ReactNode}                                                   [slotRight]           your own part at the end
 * @param {Function}                                                    [onClear]             shows an x while there is text, and is called by it
 * @param {string}                                                      [clearLabel='Clear']  the name of the x
 * @param {boolean}                                                     [stepper=false]       up and down arrows for a number; needs `onCommit`
 * @param {boolean}                                                     [scrub=false]         dragging the `prefix` or `iconLeft` sideways changes the number, 1 a pixel, 10 with Shift, inside `min` and `max`; Escape puts the start back; needs `onCommit`
 * @param {Function}                                                    [onScrubStart]        called as a drag starts, before its first commit
 * @param {Function}                                                    [onScrubEnd]          called as a drag ends
 * @param {boolean|string}                                              [error]               marks the field, and a string shows under it
 * @param {boolean}                                                     [disabled=false]      cannot be changed
 * @param {number}                                                      [chars]               the width in characters
 * @param {string|number}                                               [width]               the width of the whole field
 * @param {boolean}                                                     [hug=false]           as wide as its text
 * @param {number}                                                      [minChars=6]          the least width of a `bare` field, in characters
 * @param {boolean}                                                     [text=false]          the type for words, not numbers
 * @param {string}                                                      [className]           extra classes
 * @param {string}                                                      [inputClassName]      extra classes on the input itself
 */

export function selectOnFirstPress(e) {
  const el = e.currentTarget
  if (e.button !== 0 || document.activeElement === el || el.disabled || el.readOnly) return
  e.preventDefault()
  el.focus()
  el.select()
}

const STEPPABLE = /^\s*(-?\d*\.?\d+)\s*(°|%|px|pt|ms|s|x)?\s*$/
export function stepText(text, by) {
  const m = STEPPABLE.exec(String(text ?? ''))
  if (!m) return null
  const places = (m[1].split('.')[1] ?? '').length
  return `${Number((parseFloat(m[1]) + by).toFixed(places))}${m[2] ?? ''}`
}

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

export function useFieldScrub(value, commit, { min, max, onScrubStart, onScrubEnd } = {}) {
  return (e) => {
    const m = STEPPABLE.exec(String(value ?? ''))
    if (e.button !== 0 || !m || !commit) return
    e.preventDefault()
    const el = e.currentTarget, places = (m[1].split('.')[1] ?? '').length, unit = m[2] ?? ''
    const lo = min === undefined || min === '' ? -Infinity : Number(min), hi = max === undefined || max === '' ? Infinity : Number(max)
    const start = parseFloat(m[1]), startText = String(value)
    let at = start, x = e.clientX, sent = start, on = false
    el.setPointerCapture?.(e.pointerId)
    const send = (n) => { if (n !== sent) { sent = n; commit(`${n}${unit}`) } }
    const move = (ev) => {
      if (ev.pointerId !== e.pointerId) return
      if (!on) { on = true; onScrubStart?.() }
      at = Math.min(hi, Math.max(lo, at + (ev.clientX - x) * (ev.shiftKey ? 10 : 1)))
      x = ev.clientX
      send(Number(at.toFixed(places)))
    }
    const stopClick = (ev) => { ev.preventDefault(); ev.stopPropagation() }
    const done = () => {
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerup', up)
      el.removeEventListener('pointercancel', up)
      window.removeEventListener('keydown', key, true)
      if (!on) return
      window.addEventListener('click', stopClick, true)
      setTimeout(() => window.removeEventListener('click', stopClick, true))
      onScrubEnd?.()
    }
    const up = (ev) => { if (ev.pointerId === e.pointerId) done() }
    const key = (ev) => {
      if (ev.key !== 'Escape') return
      ev.preventDefault(); ev.stopPropagation()
      if (sent !== start) { sent = start; commit(startText) }
      done()
    }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerup', up)
    el.addEventListener('pointercancel', up)
    window.addEventListener('keydown', key, true)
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
  onClear,
  clearLabel = 'Clear',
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
  scrub = false,
  onScrubStart,
  onScrubEnd,
  ...inputProps
}) {
  const size = sizeProp ?? 'xs'
  const isNumber = type === 'number'
  const fixedChars = typeof chars === 'number'
  const resolvedIconSize = iconSize ?? glyphSize(size)

  const isProperty = variant === 'property'
  const isBare = variant === 'bare'
  const resolvedVariant = variant === 'ghost' ? 'outline' : isProperty ? 'filled' : isBare ? undefined : variant

  const shellCls = isBare ? `inline-flex min-w-0 items-center cursor-text ${className}`.trim() : [
    'kol-control',
    'kol-input',
    resolvedVariant && `kol-control--${resolvedVariant}`,
    `kol-control-${size}`,
    preset && `kol-control--${preset}`,
    'cursor-text',
    toneClass(tone),
    text && 'kol-input--text',
    isProperty && 'w-full',
    className,
  ].filter(Boolean).join(' ')

  const field = useFieldCommit(value, onCommit)
  const commitProps = onCommit
    ? { ...field, onChange: (e) => { field.onChange(e); onChange?.(e) } }
    : null

  const scrubDown = useFieldScrub(value, onCommit, { min: inputProps.min, max: inputProps.max, onScrubStart, onScrubEnd })
  const scrubProps = scrub && commitProps && !disabled ? { onPointerDown: scrubDown } : null
  const scrubCls = scrubProps ? ' cursor-ew-resize touch-none' : ''

  const inputRef = useRef(null)
  const errorId = useId()
  const stepKey = (key) => (e) => commitProps?.onKeyDown({ key, shiftKey: e.shiftKey, metaKey: false, ctrlKey: false, altKey: false, preventDefault() {}, stopPropagation() {}, currentTarget: inputRef.current })
  const keepFocus = (e) => e.preventDefault()

  const propertyLen = Math.max(String(value ?? placeholder ?? '').length, 1)
  const unitHug = unit !== undefined && !isBare && !isProperty && !fixedChars && !hug
  const unitText = String((commitProps ? commitProps.value : value) || placeholder || '') || '0'

  const invalid = Boolean(error) || inputProps['aria-invalid'] === true || inputProps['aria-invalid'] === 'true'
  const errorMark = invalid ? <span aria-hidden="true" className="kol-control-error flex items-center shrink-0 pl-2 text-[var(--ui-error)]"><IconLoader name="alert-triangle" size={14} /></span> : null
  const errorText = typeof error === 'string' && error ? <FieldError id={errorId}>{error}</FieldError> : null

  const heightCls = 'h-lh'

  const inputCls = isBare ? `p-0 bg-transparent border-none outline-none field-sizing-content ${inputClassName}`.trim() : [
    'kol-input-value min-w-0 bg-transparent border-none outline-none text-auto',
    heightCls,
    hug ? 'field-sizing-content' : unitHug ? 'shrink-0' : !fixedChars && !isProperty && 'flex-1',
    prefix !== undefined && 'kol-input-value--lead',
    suffix !== undefined && 'kol-input-value--suffix',
    isNumber && 'hide-number-spinners',
    type === 'search' && 'appearance-none [&::-webkit-search-cancel-button]:hidden',
    inputClassName,
  ].filter(Boolean).join(' ')

  const input = (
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
      style={isProperty ? { width: `calc(${propertyLen}ch + 2px)` } : isBare ? { minWidth: `${minChars}ch` } : unitHug ? { gridArea: '1 / 1', width: 0, minWidth: '100%' } : undefined}
      {...inputProps}
      aria-describedby={[inputProps['aria-describedby'], typeof error === 'string' && error && errorId].filter(Boolean).join(' ') || undefined}
      aria-invalid={invalid || undefined}
      {...(commitProps || {})}
      onMouseDown={(e) => { inputProps.onMouseDown?.(e); selectOnFirstPress(e) }}
      ref={(el) => { inputRef.current = el; const r = inputProps.ref; if (typeof r === 'function') r(el); else if (r) r.current = el }}
    />
  )
  const unitMark = <span aria-hidden="true" className={`${!isBare ? 'text-meta ' : unitQuiet ? 'ml-0.5 text-body ' : ''}${unitHug ? 'min-w-0 flex-1 cursor-text' : 'shrink-0'}`}>{unit}</span>

  const shell = (
    <label
      className={shellCls}
      style={width ? { width: typeof width === 'number' ? `${width}px` : width } : undefined}
      aria-disabled={disabled || undefined}
      aria-invalid={invalid || undefined}
    >
      {slotLeft && (
        <span className="kol-input-slot flex items-center shrink-0">{slotLeft}</span>
      )}
      {iconLeft && (
        <span aria-hidden="true" className={`kol-input-icon flex items-center shrink-0${scrubCls}`} {...scrubProps}>
          <IconLoader name={iconLeft} size={iconSize ?? `var(--kol-input-icon, ${resolvedIconSize}px)`} />
        </span>
      )}
      {prefix !== undefined && (
        <span aria-hidden="true" className={`kol-input-lead shrink-0${scrubCls}`} {...scrubProps}>{prefix}</span>
      )}
      {affordance !== undefined && (
        <span aria-hidden="true" className="text-meta pr-1.5 shrink-0 inline-flex items-center">{affordance}</span>
      )}
      {unitHug ? <span className="flex min-w-0 flex-1 items-center"><span className="inline-grid min-w-0 shrink-0"><span aria-hidden="true" className={`${inputCls} invisible col-start-1 row-start-1 whitespace-pre select-none`}>{unitText}</span>{input}</span>{unitMark}</span> : <>{input}{unit !== undefined && unitMark}</>}
      {suffix !== undefined && (
        <span aria-hidden="true" className="kol-input-suffix shrink-0">{suffix}</span>
      )}
      {onClear && value && (
        <ButtonBase aria-label={clearLabel} onMouseDown={keepFocus} onClick={() => { onClear(); inputRef.current?.focus() }}
          className="ml-auto inline-flex size-4 shrink-0 items-center justify-center border-0 bg-transparent p-0 text-oq-64 [--kol-press-hover-fg:var(--kol-oq-96)]">
          <IconLoader name="x" size={12} />
        </ButtonBase>
      )}
      {slotRight && (
        <span className="kol-input-trail flex items-center shrink-0 ml-auto">{slotRight}</span>
      )}
      {stepper && commitProps && (
        <span className="kol-input-step flex flex-col shrink-0">
          <ButtonBase tabIndex={-1} aria-label="Step up" disabled={disabled} className="kol-input-step-btn" onMouseDown={keepFocus} onClick={stepKey('ArrowUp')}><IconLoader name="chevron-up" size={10} /></ButtonBase>
          <ButtonBase tabIndex={-1} aria-label="Step down" disabled={disabled} className="kol-input-step-btn" onMouseDown={keepFocus} onClick={stepKey('ArrowDown')}><IconLoader name="chevron-down" size={10} /></ButtonBase>
        </span>
      )}
      {errorMark}
    </label>
  )
  return errorText ? <span className={`${fixedChars || hug ? 'inline-flex' : 'flex min-w-0'} flex-col gap-1.5`} style={width ? { width: typeof width === 'number' ? `${width}px` : width } : undefined}>{shell}{errorText}</span> : shell
}
