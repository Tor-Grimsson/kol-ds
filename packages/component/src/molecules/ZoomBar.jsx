import { useEffect, useRef, useState } from 'react'
import ButtonBase from '../atoms/ButtonBase.jsx'

const STEP = 'kol-helper-12 text-meta cursor-pointer select-none [--kol-press-hover-bg:transparent] [--kol-press-hover-fg:var(--kol-fg-96)]'

/**
 * ZoomBar: The canvas zoom, in steps or typed. The canvas zoom, with a step down, a step up and a field to type it in, and your actions at the other end.
 *
 * Type a percent and press Enter, or leave the field. What is no number goes back to the zoom it was.
 *
 * @param {number}    value       the zoom, 1 for 100%
 * @param {Function}  onChange    `(value) => void`, on a step or a typed percent, held between `min` and `max`
 * @param {number}    [min=0.1]   the smallest zoom
 * @param {number}    [max=2]     the largest zoom
 * @param {number}    [step=0.1]  what one step adds or takes
 * @param {ReactNode} [actions]   your actions, at the far end
 * @param {ReactNode} [children]  something beside the zoom, a link for one
 * @param {string}    [className] extra classes
 * @param {Object}    [style]     where the bar stands
 */
export default function ZoomBar({ value = 1, onChange, min = 0.1, max = 2, step = 0.1, actions, children, className = '', style }) {
  const percent = String(Math.round(value * 100))
  const [text, setText] = useState(percent)
  const typing = useRef(false)
  useEffect(() => { if (!typing.current) setText(percent) }, [percent])
  const set = (next) => onChange?.(Math.min(max, Math.max(min, next)))
  const commit = () => {
    typing.current = false
    const n = parseInt(text, 10)
    setText(percent)
    if (!isNaN(n)) set(n / 100)
  }
  return (
    <div className={`flex items-center justify-between ${className}`.trim()} style={style}>
      <div className="flex items-center gap-2">
        <ButtonBase aria-label="Zoom out" onClick={() => set(value - step)} className={STEP}>−</ButtonBase>
        <input
          type="text"
          inputMode="numeric"
          value={text}
          onFocus={(e) => { typing.current = true; e.target.select() }}
          onChange={(e) => setText(e.target.value)}
          onBlur={commit}
          onKeyDown={(e) => { if (e.key === 'Enter') e.target.blur() }}
          className="kol-helper-12 w-8 text-body mobile:text-[16px] bg-transparent text-right border-none outline-none"
          aria-label="Zoom"
        />
        <span className="kol-helper-12 text-meta">%</span>
        <ButtonBase aria-label="Zoom in" onClick={() => set(value + step)} className={STEP}>+</ButtonBase>
        {children}
      </div>
      {actions && <div className="flex items-center gap-1">{actions}</div>}
    </div>
  )
}
