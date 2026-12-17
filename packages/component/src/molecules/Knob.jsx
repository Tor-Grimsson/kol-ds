import { useEffect, useRef, useState } from 'react'
import KnobPanel from './KnobPanel.jsx'

/** Clamp to min–max, snapped to the nearest step from min. */
const snapTo = (v, min, max, step) => {
  const stepped = min + Math.round((v - min) / step) * step
  return Math.max(min, Math.min(max, stepped))
}

/**
 * Knob — A dial you drag up and down to set a number.
 *
 * Up and Right step it up, Down and Left step it down. Alt and a click put it back to `defaultValue`.
 *
 * @param {string}   [label]          the name under the dial; with it, the value shows under the name
 * @param {number}   [value=0]        the number, from `min` to `max`
 * @param {Function} [onChange]       `(next) => void`, while dragging and on release
 * @param {number}   [min=0]          the lowest number
 * @param {number}   [max=100]        the highest number
 * @param {number}   [step=1]         the step for a drag and a key
 * @param {number|'sm'|'md'|'lg'|'xl'} [size=80]  `dial`: its size in px; `panel`: 24, 32, 40 or 64 by name
 * @param {boolean}  [disabled=false] cannot be turned
 * @param {Function} [formatValue]    `(value) => string`, the value under the name; the default adds %
 * @param {number}   [defaultValue]   the number Alt and a click go back to
 * @param {'dial'|'panel'} [variant='dial']  `panel` is the small knob of a hardware rack
 * @param {'column'|'row'|'row-left'|'row-right'} [labelPlacement='column']  `panel`: where the name sits
 * @param {boolean}  [bipolar=false]  `panel`: runs from -100 to 100 with the middle as rest
 * @param {number}   [labelMinWidth]  `panel`, `row-right`: the name's least width
 * @param {Function} [onHold]         `panel`: `({ label, value, min, max, defaultValue }) => void` on a long press
 */
export default function Knob({
  label,
  value = 0,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  size = 80,
  disabled = false,
  formatValue,
  defaultValue,
  variant = 'dial',
  labelPlacement,
  bipolar,
  labelMinWidth,
  onHold,
}) {
  const [isDragging, setIsDragging] = useState(false)
  const [localValue, setLocalValue] = useState(value)
  const dragRef = useRef({ startY: 0, startValue: 0 })
  const rafRef = useRef(null)
  const onChangeRef = useRef(onChange)
  onChangeRef.current = onChange

  useEffect(() => {
    if (!isDragging) setLocalValue(value)
  }, [value, isDragging])

  useEffect(() => {
    if (!isDragging) return
    let current = dragRef.current.startValue
    const handleMove = (e) => {
      const deltaY = dragRef.current.startY - e.clientY
      current = snapTo(dragRef.current.startValue + deltaY * ((max - min) / 200), min, max, step)
      setLocalValue(current)
      if (!rafRef.current) {
        rafRef.current = requestAnimationFrame(() => {
          onChangeRef.current?.(current)
          rafRef.current = null
        })
      }
    }
    const handleUp = () => {
      setIsDragging(false)
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current)
        rafRef.current = null
      }
      onChangeRef.current?.(current)
    }
    window.addEventListener('pointermove', handleMove)
    window.addEventListener('pointerup', handleUp)
    window.addEventListener('pointercancel', handleUp)
    return () => {
      window.removeEventListener('pointermove', handleMove)
      window.removeEventListener('pointerup', handleUp)
      window.removeEventListener('pointercancel', handleUp)
    }
  }, [isDragging, min, max, step])

  const handlePointerDown = (e) => {
    setIsDragging(true)
    dragRef.current = { startY: e.clientY, startValue: localValue }
  }

  const handleKeyDown = (e) => {
    let next = null
    if (e.key === 'ArrowUp' || e.key === 'ArrowRight') next = snapTo(localValue + step, min, max, step)
    else if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') next = snapTo(localValue - step, min, max, step)
    if (next === null) return
    e.preventDefault()
    setLocalValue(next)
    onChange?.(next)
  }

  const handlePointerDownOrReset = (e) => {
    if (e.altKey) {
      e.preventDefault()
      const next = defaultValue ?? min
      setLocalValue(next)
      onChange?.(next)
      return
    }
    handlePointerDown(e)
  }

  if (variant === 'panel') {
    return <KnobPanel value={value} onChange={onChange} min={bipolar && min === 0 ? undefined : min} max={max} label={label} variant={labelPlacement} bipolar={bipolar} labelMinWidth={labelMinWidth} size={typeof size === 'string' ? size : undefined} defaultValue={defaultValue} onHold={onHold} />
  }

  const outerRadius = size / 2
  const innerRadius = (size * 0.7) / 2
  const strokeWidth = 2
  const angle = -135 + ((localValue - min) / (max - min || 1)) * 270

  return (
    <div className={`flex flex-col items-center gap-2 ${disabled ? 'opacity-50' : ''}`}>
      <div
        role="slider"
        tabIndex={disabled ? -1 : 0}
        aria-label={label}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={localValue}
        aria-disabled={disabled || undefined}
        className={`relative select-none touch-none ${disabled ? 'cursor-default' : 'cursor-pointer'}`}
        style={{
          width: size,
          height: size,
          transform: `rotate(${angle}deg)`,
          willChange: isDragging ? 'transform' : 'auto',
        }}
        onPointerDown={disabled ? undefined : handlePointerDownOrReset}
        onKeyDown={disabled ? undefined : handleKeyDown}
      >
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ overflow: 'visible' }}>
          <circle
            cx={outerRadius}
            cy={outerRadius}
            r={outerRadius - strokeWidth}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeDasharray="4 4"
            className="text-subtle"
          />
          <circle cx={outerRadius} cy={outerRadius} r={innerRadius} fill="currentColor" className="text-scream" />
          <line
            x1={outerRadius}
            y1={outerRadius}
            x2={outerRadius}
            y2={outerRadius - innerRadius + 4}
            stroke="var(--kol-surface-primary)"
            strokeWidth={2}
            strokeLinecap="round"
          />
        </svg>
      </div>
      {label && <div className="kol-helper-12 text-body">{label}</div>}
      {label && (
        <div className="kol-helper-12 text-scream">
          {formatValue ? String(formatValue(value)) : `${value}%`}
        </div>
      )}
    </div>
  )
}
