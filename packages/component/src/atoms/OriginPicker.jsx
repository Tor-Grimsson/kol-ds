import { useRef } from 'react'
import { toneClass } from '../utilities/tone.js'

const STEPS = [0, 0.5, 1]
const X_NAME = ['left', 'center', 'right']
const Y_NAME = ['top', 'center', 'bottom']
const pointName = (xi, yi) => (xi === 1 && yi === 1 ? 'center' : `${X_NAME[xi]} ${Y_NAME[yi]}`)

const SIZE = {
  '2xs': 'gap-0.5 [--op-cell:4px] [--op-dot:4px] [--kol-tone-bg:transparent] rounded-[var(--kol-radius-2)]',
  xs: 'p-0 pointer-coarse:p-px [--op-cell:8px] [--op-dot:4px] rounded-[var(--kol-radius-4)] pointer-coarse:[--op-cell:10px] pointer-coarse:[--op-dot:6px]',
  sm: 'p-0 pointer-coarse:p-px [--op-cell:8px] [--op-dot:4px] rounded-[var(--kol-radius-4)] pointer-coarse:[--op-cell:10px] pointer-coarse:[--op-dot:6px]',
  md: 'p-px [--op-cell:10px] [--op-dot:6px] rounded-[var(--kol-radius-4)] pointer-coarse:p-0.75',
}

const FLOW_BOX = 'w-full px-px py-1 grid-rows-3 h-[calc(var(--kol-ctl)*2+var(--kol-spacing-2))] rounded-[var(--kol-radius-4)]'
const ALIGN = ['items-start', 'items-center', 'items-end']
const BARS = { horizontal: ['h-1.75', 'h-2.5', 'h-1.25'], vertical: ['w-1.75', 'w-2.5', 'w-1.25'] }

/**
 * OriginPicker — Pick one of nine points on a box: a corner, an edge's middle or the centre.
 *
 * The square is a field's height at the same size, so it sits beside an Input. The arrow keys move the point.
 *
 * @param {[number, number]} value  the point, `[x, y]`, each 0, 0.5 or 1 from the top left
 * @param {(value: [number, number]) => void} onChange  called with the new point
 * @param {'2xs'|'xs'|'sm'|'md'} [size='xs']  the square matches a field of this size; `2xs` is a 16 icon
 * @param {'horizontal'|'vertical'} [flow]  for auto layout: the picked point draws three bars, and the box fills its cell, two fields tall
 * @param {boolean} [wide=false]  the box fills its cell, two fields tall
 * @param {string} [tone='default']  the ground's tone
 * @param {string} [ariaLabel='Origin']  its name for a screen reader
 * @param {string} [className]  on the square
 */
export default function OriginPicker({
  value = [0.5, 0.5],
  onChange,
  flow,
  wide = false,
  size = 'xs',
  tone = 'default',
  ariaLabel = 'Origin',
  className = '',
}) {
  const refs = useRef([])
  const sel = [STEPS.indexOf(value?.[0]), STEPS.indexOf(value?.[1])]

  const pick = (xi, yi, focus) => {
    onChange?.([STEPS[xi], STEPS[yi]])
    if (focus) refs.current[yi * 3 + xi]?.focus()
  }

  const onKeyDown = (e, xi, yi) => {
    const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]
    if (!d) return
    e.preventDefault()
    const nx = Math.min(2, Math.max(0, xi + d[0]))
    const ny = Math.min(2, Math.max(0, yi + d[1]))
    if (nx !== xi || ny !== yi) pick(nx, ny, true)
  }

  const tabStop = sel[0] < 0 || sel[1] < 0 ? [1, 1] : sel

  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      className={[
        `kol-origin-picker ${flow || wide ? 'grid' : 'inline-grid'} grid-cols-3 shrink-0`,
        flow || wide ? 'bg-[var(--kol-input-bg,var(--kol-tone-bg,var(--kol-surface-secondary)))]' : 'bg-[var(--kol-tone-bg,var(--kol-surface-secondary))]',
        'has-[:focus-visible]:outline has-[:focus-visible]:outline-1 has-[:focus-visible]:outline-[var(--kol-focus-ring-quiet)] has-[:focus-visible]:-outline-offset-2',
        flow || wide ? FLOW_BOX : SIZE[size] ?? SIZE.xs,
        toneClass(tone),
        className,
      ].filter(Boolean).join(' ')}
    >
      {STEPS.map((_, yi) => STEPS.map((__, xi) => {
        const on = sel[0] === xi && sel[1] === yi
        const stop = tabStop[0] === xi && tabStop[1] === yi
        return (
          <button
            key={`${xi}${yi}`}
            ref={(el) => { refs.current[yi * 3 + xi] = el }}
            type="button"
            role="radio"
            aria-checked={on}
            aria-label={pointName(xi, yi)}
            tabIndex={stop ? 0 : -1}
            onClick={() => pick(xi, yi, false)}
            onKeyDown={(e) => onKeyDown(e, xi, yi)}
            className={`group grid place-items-center p-0 border-0 bg-transparent cursor-pointer outline-none ${flow || wide ? 'size-full' : 'size-[var(--op-cell)]'}`}
          >
            {flow && on ? (
              <span aria-hidden="true" className={`flex size-2.5 justify-center gap-0.5 ${flow === 'vertical' ? 'flex-col' : ''} ${ALIGN[flow === 'vertical' ? xi : yi]}`}>
                {BARS[flow === 'vertical' ? 'vertical' : 'horizontal'].map((len) => (
                  <span key={len} className={`block rounded-full bg-[var(--kol-accent-primary)] ${len} ${flow === 'vertical' ? 'h-0.5' : 'w-0.5'}`} />
                ))}
              </span>
            ) : wide && on ? (
              <span aria-hidden="true" className="block size-2.5 rounded-[var(--kol-radius-2)] bg-[var(--kol-accent-primary)]" />
            ) : flow || wide ? (
              <span aria-hidden="true" className="block size-0.5 rounded-full transition-colors bg-[var(--kol-oq-48)] group-hover:bg-[var(--kol-oq-64)]" />
            ) : <span
              aria-hidden="true"
              className={`block rounded-full transition-colors size-[var(--op-dot)] ${on
                ? 'bg-[var(--kol-accent-primary)]'
                : 'bg-[var(--kol-oq-24)] group-hover:bg-[var(--kol-oq-48)]'}`}
            />}
          </button>
        )
      }))}
    </div>
  )
}
