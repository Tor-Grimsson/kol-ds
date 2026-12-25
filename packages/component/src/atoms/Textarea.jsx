import { useLayoutEffect, useRef } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { warnOnce } from './buttonOldNames.jsx'

const grow = (ta) => {
  if (ta && ta.scrollHeight > ta.clientHeight) ta.style.height = `${ta.scrollHeight + ta.offsetHeight - ta.clientHeight}px`
}

/**
 * Textarea — A field for longer text. Over several lines.
 *
 * @param {string}              [value]             the text
 * @param {Function}            [onChange]          called with the event on every key
 * @param {string}              [placeholder]       the words shown while it is empty
 * @param {'primary'|'outline'} [variant='primary'] the field's fill, or a line with no fill; while you type, the blue line with no fill
 * @param {'xs'|'sm'|'md'|'lg'} [size='xs']         the text, line height, spacing and corner; never the width, which comes from where it stands
 * @param {number}              [rows=3]            how many lines it shows before it grows with the text
 * @param {'both'|'y'}          [axis='both']       the directions its corner drags in
 * @param {boolean}             [disabled=false]    cannot be changed
 * @param {string}              [className]         extra classes
 */

export default function Textarea({
  value,
  onChange,
  variant = 'primary',
  size = 'xs',
  rows,
  axis = 'both',
  placeholder,
  disabled = false,
  className = '',
  ...props
}) {
  if (variant === 'filled') warnOnce('Textarea:filled', 'Textarea: variant="filled" is now variant="primary"')
  const resolvedVariant = variant === 'ghost' ? 'outline' : variant === 'primary' ? 'filled' : variant
  const ref = useRef(null)
  useLayoutEffect(() => grow(ref.current), [value])

  const wrapperCls = [
    'kol-control',
    'kol-textarea',
    resolvedVariant && `kol-control--${resolvedVariant}`,
    'kol-control--textarea',
    `kol-control-${size}`,
    'relative block w-full',
    className,
  ].filter(Boolean).join(' ')

  const valueProps = onChange
    ? { value: value ?? '', onChange }
    : { defaultValue: value ?? '' }

  return (
    <label className={wrapperCls} aria-disabled={disabled || undefined}>
      <textarea
        ref={ref}
        {...valueProps}
        rows={rows ?? 3}
        placeholder={placeholder}
        disabled={disabled}
        spellCheck={false}
        className="block w-full bg-transparent border-none outline-none text-auto"
        {...props}
        onInput={(e) => { grow(e.currentTarget); props.onInput?.(e) }}
      />
      <span
        aria-hidden="true"
        className="kol-textarea-resize-icon"
        onPointerDown={(e) => {
          const shell = e.currentTarget.parentElement
          const ta = shell?.querySelector('textarea')
          if (!shell || !ta) return
          e.preventDefault()
          const startX = e.clientX
          const startY = e.clientY
          const startW = shell.offsetWidth
          const startH = ta.offsetHeight
          let clip = shell.parentElement
          while (clip && clip !== document.body && getComputedStyle(clip).overflowX === 'visible') clip = clip.parentElement
          const right = clip && clip !== document.body
            ? clip.getBoundingClientRect().left + clip.clientLeft + clip.clientWidth - parseFloat(getComputedStyle(clip).paddingRight)
            : document.documentElement.clientWidth
          const maxW = right - shell.getBoundingClientRect().left
          const move = (ev) => {
            if (axis !== 'y') {
              shell.style.width = `${Math.max(Math.min(startW + ev.clientX - startX, maxW), 120)}px`
            }
            ta.style.height = `${Math.max(startH + ev.clientY - startY, 40)}px`
          }
          const up = () => {
            window.removeEventListener('pointermove', move)
            window.removeEventListener('pointerup', up)
          }
          window.addEventListener('pointermove', move)
          window.addEventListener('pointerup', up)
        }}
      >
        <IconLoader name="resize-grip" size={12} />
      </span>
    </label>
  )
}
