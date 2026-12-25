import { Fragment, useRef, useState } from 'react'
import { InputBridge } from './InputGroup.jsx'

const TINT = {
  error: 'text-ui-error [--kol-input-bg:color-mix(in_srgb,var(--ui-error)_15%,var(--kol-ui-base,var(--kol-ui-field)))]',
  success: 'text-(--ui-success) [&_.kol-input-value]:text-(--ui-success) [--kol-input-bg:color-mix(in_srgb,var(--ui-success)_15%,var(--kol-ui-base,var(--kol-ui-field)))]',
}

const fit = (text, length, digits) => (digits ? text.replace(/\D/g, '') : text.replace(/\s/g, '')).slice(0, length)

/**
 * SegmentedField — A code typed one character to a box. Such as the one a sign-in sends by email.
 *
 * @param {number}              [length=6]        how many boxes
 * @param {number[]}            [groups]          the boxes in each group, as many groups as you like, with a bridge between, such as `[3, 3]`
 * @param {string}              [value]           the code so far
 * @param {string}              [defaultValue=''] the first code, when `value` is not given
 * @param {Function}            [onChange]        `(code) => void`, on every change
 * @param {Function}            [onComplete]      `(code) => void`, once every box is filled
 * @param {boolean}             [digits=false]    takes numbers only
 * @param {boolean}             [invalid=false]   marks the code as wrong, in red
 * @param {boolean}             [valid=false]     marks the code as right, in green
 * @param {boolean}             [disabled=false]  nothing can be changed
 * @param {'xs'|'sm'|'md'|'lg'} [size='xs']       the height, and the width of each box
 * @param {string}              [aria-label]      the name of the field
 * @param {string}              [className]       extra classes
 */
export default function SegmentedField({ length = 6, groups, value, defaultValue = '', onChange, onComplete, digits = false, invalid = false, valid = false, disabled = false, size = 'xs', className = '', ...props }) {
  const [own, setOwn] = useState(defaultValue)
  const [sel, setSel] = useState(null)
  const ref = useRef(null)
  const code = fit(value ?? own, length, digits)

  const place = (p, text = code) => {
    const el = ref.current
    if (!el) return
    const at = Math.min(p, text.length, length - 1)
    const go = () => el.setSelectionRange(at, at < text.length ? at + 1 : at)
    if (text === code) go()
    else requestAnimationFrame(go)
  }
  const set = (next) => {
    if (next === code) return
    if (value === undefined) setOwn(next)
    onChange?.(next)
    if (next.length === length) onComplete?.(next)
  }
  const track = () => {
    const el = ref.current
    const { selectionStart: s, selectionEnd: e } = el
    if (s === e && s < el.value.length) el.setSelectionRange(s, s + 1)
    else if (s === e && s === length) el.setSelectionRange(length - 1, length)
    setSel(Math.min(el.selectionStart, length - 1))
  }
  const keyDown = (e) => {
    const s = e.currentTarget.selectionStart
    const one = e.currentTarget.selectionEnd - s === 1
    if (e.key === 'ArrowLeft') { e.preventDefault(); place(Math.max(s - 1, 0)) }
    else if (e.key === 'ArrowRight') { e.preventDefault(); place(s + 1) }
    else if (e.key === 'Backspace' && one) {
      e.preventDefault()
      const next = code.slice(0, s) + code.slice(s + 1)
      set(next)
      place(Math.max(s - 1, 0), next)
    }
  }
  const paste = (e) => {
    e.preventDefault()
    const el = e.currentTarget
    const next = fit(code.slice(0, el.selectionStart) + e.clipboardData.getData('text') + code.slice(el.selectionEnd), length, digits)
    set(next)
    place(next.length, next)
  }
  const press = (i) => (e) => {
    e.preventDefault()
    if (disabled) return
    ref.current.focus()
    place(i)
  }

  const sizes = groups?.length ? groups : [length]
  const starts = sizes.map((_, g) => sizes.slice(0, g).reduce((a, b) => a + b, 0))
  const box = (i) => {
    const on = sel === i && (i < code.length || i === code.length)
    return (
      <span key={i} onMouseDown={press(i)} className={`kol-input-value flex aspect-square h-full items-center justify-center ${on ? 'bg-(--kol-ui-field-hover)' : ''}`}>
        {code[i] ?? (on && <span aria-hidden="true" className="kol-segmented-field-caret h-4 w-px bg-current" />)}
      </span>
    )
  }

  const tint = invalid ? TINT.error : valid ? TINT.success : ''
  return (
    <div className={`relative inline-flex items-center ${className}`.trim()}>
      {sizes.map((n, g) => (
        <Fragment key={g}>
          {g > 0 && <InputBridge className={tint ? `${tint} text-(--kol-input-bg)!` : ''} />}
          <div className={`kol-control kol-input kol-control-${size} !gap-0 !p-0 overflow-hidden ${tint}`.trim()} aria-disabled={disabled || undefined} aria-hidden="true">
            {Array.from({ length: n }, (_, k) => starts[g] + k).map((i, k) => (
              <Fragment key={i}>
                {k > 0 && <span className="w-px shrink-0 self-stretch bg-ui-line" />}
                {box(i)}
              </Fragment>
            ))}
          </div>
        </Fragment>
      ))}
      <input
        ref={ref}
        value={code}
        maxLength={length}
        disabled={disabled}
        inputMode={digits ? 'numeric' : 'text'}
        autoComplete="one-time-code"
        spellCheck={false}
        aria-invalid={invalid || undefined}
        className="pointer-events-none absolute inset-0 h-full w-full bg-transparent text-transparent caret-transparent outline-none selection:bg-transparent"
        onChange={(e) => set(fit(e.target.value, length, digits))}
        onSelect={track}
        onFocus={() => place(code.length)}
        onBlur={() => setSel(null)}
        onKeyDown={keyDown}
        onPaste={paste}
        {...props}
      />
    </div>
  )
}
