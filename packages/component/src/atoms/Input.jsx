import { useEffect, useId, useRef, useState } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { toneClass } from '../utilities/tone.js'
import { glyphSize } from '../hooks/glyphLadders.js'
import ButtonBase from './ButtonBase.jsx'
import FieldError from './FieldError.jsx'
import Kbd from './Kbd.jsx'
import { warnOnce } from './buttonOldNames.jsx'

/**
 * Input — A field for one line of text. A field for one line of text or a number.
 *
 * @param {string}                                                      [value]               the text
 * @param {Function}                                                    [onChange]            called with the event on every key
 * @param {Function}                                                    [onCommit]            `(text) => void`, called on Enter or when the field is left; Escape puts the old text back
 * @param {string}                                                      [type='text']         the input type; `search` brings its icon and its spacing, `password` the eye that shows what was typed
 * @param {string}                                                      [placeholder]         the words shown while it is empty
 * @param {'primary'|'outline'|'ghost'|'property'|'bare'}              [variant]             the field's fill, a line only, nothing until you type, a small value with its letter, or no box at all. While you type, primary, outline and ghost lose their fill and take the blue line
 * @param {'primary'|'secondary'|'inverted'|'outline'|'ghost'|'sunken'} [tone]                the fill, as on a Button
 * @param {'xs'|'sm'|'md'|'lg'}                                         [size='xs']           the height
 * @param {'rail'}                                                      [preset]              the spacing for a row in a rail
 * @param {string}                                                      [iconLeft]            an icon at the start
 * @param {number}                                                      [iconSize]            the size of that icon
 * @param {ReactNode}                                                   [prefix]              small text at the start, such as #
 * @param {ReactNode}                                                   [suffix]              small text at the end
 * @param {ReactNode}                                                   [affordance]          the letter or icon of a `property` field
 * @param {ReactNode}                                                   [unit]                the unit, right after the value; with `onCommit` it is part of the text, and `onCommit` gets the value without it
 * @param {boolean}                                                     [unitQuiet=false]     a faded unit in a `bare` field
 * @param {ReactNode}                                                   [slotLeft]            your own part at the start
 * @param {ReactNode}                                                   [slotRight]           your own part at the end
 * @param {string}                                                      [shortcut]            a key shown at the end while it is empty, such as ⌘K
 * @param {boolean}                                                     [expanding=false]     an icon until it is pressed, then the field; its name is the `aria-label`, `width` its open width, 280 when unset
 * @param {Function}                                                    [onClear]             shows an x while there is text, and is called by it
 * @param {string}                                                      [clearLabel='Clear']  the name of the x
 * @param {boolean}                                                            [stepper=false]       up and down arrows for a number, inside `min` and `max` and `step` at a time; needs `onCommit`
 * @param {Array}                                                              [options]             with `stepper`: a list the arrows go through in place of numbers; it starts again at each end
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
  const places = Math.max((m[1].split('.')[1] ?? '').length, (String(by).split('.')[1] ?? '').length)
  return `${Number((parseFloat(m[1]) + by).toFixed(places))}${m[2] ?? ''}`
}

export function useFieldCommit(value, commit, { step = true, by = 1 } = {}) {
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
        const next = stepText(live.current ?? shown, (e.key === 'ArrowUp' ? 1 : -1) * (e.shiftKey ? 10 : 1) * by)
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

function Reveal({ shown, onPress }) {
  return (
    <ButtonBase aria-label={shown ? 'Hide password' : 'Show password'} aria-pressed={shown} onMouseDown={(e) => e.preventDefault()} onClick={onPress}
      className="inline-flex shrink-0 items-center justify-center rounded-full text-oq-64 hover:text-oq-96">
      <IconLoader name={shown ? 'eye-off' : 'eye-on'} size={16} />
    </ButtonBase>
  )
}

function Opening({ name, size, width = 280, filled, field, onClose, className, children }) {
  const [pressed, setOpen] = useState(false)
  const open = pressed || filled
  const box = useRef(null)
  useEffect(() => {
    if (pressed) field.current?.focus()
  }, [pressed, field])
  useEffect(() => {
    if (!open) return undefined
    const away = (e) => { if (!box.current?.contains(e.target) && !field.current?.value) setOpen(false) }
    const esc = (e) => { if (e.key === 'Escape' && box.current?.contains(document.activeElement)) { onClose?.(); setOpen(false) } }
    document.addEventListener('mousedown', away)
    document.addEventListener('keydown', esc)
    return () => { document.removeEventListener('mousedown', away); document.removeEventListener('keydown', esc) }
  }, [open]) // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div ref={box} data-state={open ? 'open' : 'closed'} className={`kol-motion-open ${className}`.trim()}
      style={{ '--kol-open-from': `var(--kol-size-${size})`, '--kol-open-to': typeof width === 'number' ? `${width}px` : width }}>
      <div inert={!open} className="w-full min-w-0">{children}</div>
      {!open && <ButtonBase aria-label={name} aria-expanded={false} onClick={() => setOpen(true)} className="kol-open-trigger absolute inset-0" />}
    </div>
  )
}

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
  iconLeft = type === 'search' ? 'search' : undefined,
  iconSize = null,
  placeholder = type === 'search' ? 'Search…' : undefined,
  disabled = false,
  error,
  width,
  className = '',
  inputClassName = '',
  hug = false,
  text = type === 'search',
  shortcut,
  expanding = false,
  stepper = false,
  options,
  scrub = false,
  onScrubStart,
  onScrubEnd,
  ...inputProps
}) {
  const size = sizeProp ?? 'xs'
  const isNumber = type === 'number'
  const isSearch = type === 'search'
  const isPassword = type === 'password'
  const [revealed, setRevealed] = useState(false)
  const spacing = preset ?? (isSearch && size === 'md' ? 'rail' : undefined)
  const fixedChars = typeof chars === 'number'
  const resolvedIconSize = iconSize ?? glyphSize(size)

  const isProperty = variant === 'property'
  const isBare = variant === 'bare'
  if (variant === 'filled') warnOnce('Input:filled', 'Input: variant="filled" is now variant="primary"')
  const resolvedVariant = variant === 'primary' || variant === 'filled' || isProperty ? 'filled' : isBare ? undefined : variant

  const shellCls = isBare ? `inline-flex min-w-0 items-center cursor-text ${className}`.trim() : [
    'kol-control',
    'kol-input',
    resolvedVariant && `kol-control--${resolvedVariant}`,
    `kol-control-${size}`,
    spacing && `kol-control--${spacing}`,
    isSearch && 'kol-search-field',
    isSearch && inputProps.onClick && !onChange ? 'cursor-pointer [&_input]:cursor-pointer' : 'cursor-text',
    toneClass(tone),
    text && 'kol-input--text',
    isProperty && 'w-full',
    expanding ? 'w-full' : className,
  ].filter(Boolean).join(' ')

  const inLimits = (next) => {
    const m = stepper ? STEPPABLE.exec(next) : null
    const within = m && `${Math.max(inputProps.min ?? -Infinity, Math.min(inputProps.max ?? Infinity, parseFloat(m[1])))}`
    onCommit(m && Number(within) !== parseFloat(m[1]) ? `${within}${m[2] ?? ''}` : next)
  }
  const unitInside = !!onCommit && typeof unit === 'string' && unit !== '' && !/\d/.test(unit) && !isBare && !isProperty
  const bareValue = value == null ? '' : String(value)
  const commitText = (next) => {
    const plain = next.endsWith(unit) ? next.slice(0, -unit.length).trim() : next
    if (plain !== bareValue) inLimits(plain)
  }
  const field = useFieldCommit(unitInside && bareValue ? bareValue + unit : value, onCommit && (unitInside ? commitText : inLimits), { by: Number(inputProps.step) || 1 })
  const list = stepper && options
  const walk = (e) => {
    if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return
    e.preventDefault()
    const i = options.indexOf(value)
    onCommit(options[i < 0 ? 0 : (i + (e.key === 'ArrowUp' ? 1 : -1) + options.length) % options.length])
  }
  const commitProps = onCommit
    ? { ...field, onChange: (e) => { field.onChange(e); onChange?.(e) }, ...(list ? { readOnly: true, onKeyDown: walk } : {}) }
    : null

  const scrubDown = useFieldScrub(value, onCommit, { min: inputProps.min, max: inputProps.max, onScrubStart, onScrubEnd })
  const scrubProps = scrub && commitProps && !disabled ? { onPointerDown: scrubDown } : null
  const scrubCls = scrubProps ? ' cursor-ew-resize touch-none' : ''

  const inputRef = useRef(null)
  const errorId = useId()
  const ownId = useId()
  const inputId = inputProps.id ?? (slotLeft ? ownId : undefined)
  const stepKey = (key) => (e) => commitProps?.onKeyDown({ key, shiftKey: e.shiftKey, metaKey: false, ctrlKey: false, altKey: false, preventDefault() {}, stopPropagation() {}, currentTarget: inputRef.current })
  const keepFocus = (e) => e.preventDefault()
  const beside = (e) => {
    const el = inputRef.current
    const own = e.target.closest('input, button, a, select, textarea, [role]')
    return el && !el.disabled && !el.readOnly && e.button === 0 && !e.defaultPrevented && e.currentTarget.contains(e.target) && !(own && e.currentTarget.contains(own)) ? el : null
  }
  const pressBeside = (e) => {
    const el = beside(e)
    if (!el) return
    e.preventDefault()
    if (document.activeElement !== el) { el.focus(); el.select() }
    else if (el.selectionStart !== null) { const at = e.clientX < el.getBoundingClientRect().left ? 0 : el.value.length; el.setSelectionRange(at, at) }
  }
  const clickBeside = (e) => {
    const el = beside(e)
    if (el && document.activeElement !== el) { el.focus(); el.select() }
  }

  const propertyLen = Math.max(String(value ?? placeholder ?? '').length, 1)
  const unitHug = unit !== undefined && !unitInside && !isBare && !isProperty && !fixedChars && !hug
  const unitText = String((commitProps ? commitProps.value : value) || placeholder || '') || '0'

  const invalid = Boolean(error) || inputProps['aria-invalid'] === true || inputProps['aria-invalid'] === 'true'
  const errorMark = invalid ? <span aria-hidden="true" className="kol-control-error flex items-center shrink-0 pl-2 text-[var(--ui-error)]"><IconLoader name="alert-triangle" size={14} /></span> : null
  const errorText = typeof error === 'string' && error ? <FieldError id={errorId} size={size}>{error}</FieldError> : null

  const heightCls = 'h-lh'

  const inputCls = isBare ? `p-0 bg-transparent border-none outline-none field-sizing-content ${inputClassName}`.trim() : [
    'kol-input-value min-w-0 bg-transparent border-none outline-none text-auto',
    heightCls,
    hug ? 'field-sizing-content' : unitHug ? 'shrink-0' : !fixedChars && !isProperty && 'flex-1',
    prefix !== undefined && 'kol-input-value--lead',
    suffix !== undefined && 'kol-input-value--suffix',
    isNumber && 'hide-number-spinners',
    isSearch && 'appearance-none [&::-webkit-search-cancel-button]:hidden',
    inputClassName,
  ].filter(Boolean).join(' ')

  const input = (
    <input
      type={revealed ? 'text' : type}
      autoComplete={isPassword ? 'current-password' : undefined}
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
      id={inputId}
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
      htmlFor={inputId}
      className={shellCls}
      onMouseDown={pressBeside}
      onClick={clickBeside}
      style={width && !expanding ? { width: typeof width === 'number' ? `${width}px` : width } : undefined}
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
      {unitHug ? <span className="flex min-w-0 flex-1 items-center"><span className="inline-grid min-w-0 shrink-0"><span aria-hidden="true" className={`${inputCls} invisible col-start-1 row-start-1 whitespace-pre select-none`}>{unitText}</span>{input}</span>{unitMark}</span> : <>{input}{unit !== undefined && !unitInside && unitMark}</>}
      {suffix !== undefined && (
        <span aria-hidden="true" className="kol-input-suffix shrink-0">{suffix}</span>
      )}
      {onClear && value && (
        <ButtonBase aria-label={clearLabel} onMouseDown={keepFocus} onClick={() => { onClear(); inputRef.current?.focus() }}
          className="kol-input-clear">
          <IconLoader name="x" size={16} />
        </ButtonBase>
      )}
      {(slotRight || isPassword || (shortcut && !value)) && (
        <span className="kol-input-trail flex items-center shrink-0 ml-auto">
          {slotRight}
          {shortcut && !value && <Kbd size="sm" icon={shortcut.startsWith('⌘') ? 'command' : undefined}>{shortcut.replace('⌘', '')}</Kbd>}
          {isPassword && <Reveal shown={revealed} onPress={() => setRevealed(!revealed)} />}
        </span>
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
  if (expanding) return <Opening name={inputProps['aria-label'] ?? placeholder} size={size} width={width} filled={!!value} field={inputRef} onClose={value ? onClear : undefined} className={className}>{shell}</Opening>
  return errorText ? <span className={`${fixedChars || hug ? 'inline-flex' : 'flex min-w-0'} flex-col gap-1.5`} style={width ? { width: typeof width === 'number' ? `${width}px` : width } : undefined}>{shell}{errorText}</span> : shell
}
