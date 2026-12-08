import { useRef } from 'react'
import { toneClass } from '../utilities/tone.js'

const STEPS = [0, 0.5, 1]
const X_NAME = ['left', 'center', 'right']
const Y_NAME = ['top', 'center', 'bottom']
const pointName = (xi, yi) => (xi === 1 && yi === 1 ? 'center' : `${X_NAME[xi]} ${Y_NAME[yi]}`)

/* box padding + cell + dot per step: 2·pad + 3·cell = the field's height (22 · 24 · 32; touch 32 · 32 · 36).
 * The xs touch lift skips a hardware panel, as Input's does. */
const SIZE = {
  /* 2xs: the 16 icon slot a rail row's third cell takes (kolbox, plan-2026-11-18-kolbox-system W31.2): nine 4 dots 2 apart,
   * no ground and no touch lift, as an icon has none */
  '2xs': 'gap-0.5 [--op-cell:4px] [--op-dot:4px] [--kol-tone-bg:transparent] rounded-[var(--kol-radius-2)]',
  xs: 'p-[2px] [--op-cell:6px] [--op-dot:4px] rounded-[var(--kol-radius-2)] pointer-coarse:not-[.kol-hw-panel_*]:p-px pointer-coarse:not-[.kol-hw-panel_*]:[--op-cell:10px] pointer-coarse:not-[.kol-hw-panel_*]:[--op-dot:6px]',
  sm: 'p-0 pointer-coarse:p-px [--op-cell:8px] [--op-dot:4px] rounded-[var(--kol-radius-4)] pointer-coarse:[--op-cell:10px] pointer-coarse:[--op-dot:6px]',
  md: 'p-px [--op-cell:10px] [--op-dot:6px] rounded-[var(--kol-radius-4)] pointer-coarse:p-[3px]',
}

/* `flow` (SelectionHeadSplitAndFigmaGaps row 8, kol-fxr 2026-12-05): Figma's auto layout alignment box, picture 15 measured
 * at 2x. The box fills its cell's width and is two field rows and the row gap tall (`--kol-ctl` twice and `--kol-spacing-2`:
 * 24 + 8 + 24 = 56 under kolbox), 1 in at the sides and 4 at top and bottom; the points 2 dots, the picked one three 2
 * wide accent bars 2 apart, 7, 10 and 5 long, standing across a horizontal flow and lying across a vertical one, aligned
 * to the picked side in a 10 box centred on the point. The ground is the field's; the points oq-48 (measured 136; kolbox dark
 * oq-48 draws 143, oq-40 119), oq-64 on hover. */
const FLOW_BOX = 'w-full px-px py-1 grid-rows-3 h-[calc(var(--kol-ctl)*2+var(--kol-spacing-2))] rounded-[var(--kol-radius-4)]'
const ALIGN = ['items-start', 'items-center', 'items-end']
const BARS = { horizontal: ['h-1.75', 'h-2.5', 'h-1.25'], vertical: ['w-1.75', 'w-2.5', 'w-1.25'] }

/**
 * OriginPicker — Pick one of nine anchor points. a 3×3 transform-origin / anchor value picker.
 *
 * Lobby OriginPicker (kol-fxr, 2026-10-31): fxr's layer inspector hand-built it as `AnchorPicker`
 * (nine 6 px radio dots on surface-secondary) beside its X / Y fields. `AlignmentGrid` is not it —
 * that fires align actions and holds no value; this holds one.
 *
 * ON THE CONTROL RAMP. The square is exactly a field's height at the same `size`, so it sits beside
 * an `Input` without a step: xs 22 · sm 24 · md 32 (touch 32 · 32 · 36, as the fields grow). Below the ramp, `2xs` is
 * the 16 icon slot (kolbox's rail row, 2026-11-18): nine 4 dots 2 apart on no ground. The
 * ground is the control's (`--kol-tone-bg`, else surface-secondary), so `tone` and a toned wrapper
 * reach it as they reach an Input. No border — the field family has none.
 *
 * INKS (the icon ink law — oq, never fg): a point rests at oq-24, a hovered one lifts to oq-48, the
 * selected one is the accent. Focus is the segmented strip's quiet ring, drawn on the square.
 *
 * A11y: a radiogroup of nine radios with a roving tabindex — Tab lands on the selected point,
 * ←/→ move x and ↑/↓ move y (selection and focus together, no wrap).
 *
 *   <OriginPicker value={anchor} onChange={setAnchor} ariaLabel="Transform origin" size="sm" />
 *
 * @param {[number, number]} value - The selected point `[x, y]`, each 0 · 0.5 · 1 (0 = left / top)
 * @param {(value:[number, number]) => void} onChange - Fired with the new `[x, y]` on click or arrow key
 * @param {'2xs'|'xs'|'sm'|'md'} [size='sm'] - The control step — the square matches a field of this size; `2xs` is the 16 icon slot
 * @param {string} [tone='default'] - The control set's tone (the ground); default inherits a wrapper's
 * @param {string} [ariaLabel='Origin'] - The group's accessible name
 * @param {string} [className] - Extra classes on the square
 * @param {'horizontal'|'vertical'} [flow] - Auto layout's alignment (Figma's, 2026-12-05): the picked point draws three
 *   bars across the flow instead of the dot, and the box is the cell's width and two field rows tall (`size` unused)
 *
 *   <OriginPicker flow="horizontal" value={align} onChange={setAlign} ariaLabel="Alignment" />
 */
export default function OriginPicker({
  value = [0.5, 0.5],
  onChange,
  flow,
  size = 'sm',
  tone = 'default',
  ariaLabel = 'Origin',
  className = '',
  accent,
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

  /* nothing valid selected → the centre takes the tab stop, so the group is still reachable */
  const tabStop = sel[0] < 0 || sel[1] < 0 ? [1, 1] : sel

  return (
    <div
      data-accent={accent === 'secondary' ? accent : undefined}
      role="radiogroup"
      aria-label={ariaLabel}
      className={[
        /* flow is a block, its cell's width; the square an inline box beside its fields */
        `kol-origin-picker ${flow ? 'grid' : 'inline-grid'} grid-cols-3 shrink-0`,
        /* flow: the field's ground (Figma's box is its fields' fill), the Input's own chain */
        flow ? 'bg-[var(--kol-input-bg,var(--kol-tone-bg,var(--kol-surface-secondary)))]' : 'bg-[var(--kol-tone-bg,var(--kol-surface-secondary))]',
        'has-[:focus-visible]:outline has-[:focus-visible]:outline-1 has-[:focus-visible]:outline-[var(--kol-focus-ring-quiet)] has-[:focus-visible]:-outline-offset-2',
        flow ? FLOW_BOX : SIZE[size] ?? SIZE.sm,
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
            className={`group grid place-items-center p-0 border-0 bg-transparent cursor-pointer outline-none ${flow ? 'size-full' : 'size-[var(--op-cell)]'}`}
          >
            {flow && on ? (
              <span aria-hidden="true" className={`flex size-2.5 justify-center gap-0.5 ${flow === 'vertical' ? 'flex-col' : ''} ${ALIGN[flow === 'vertical' ? xi : yi]}`}>
                {BARS[flow === 'vertical' ? 'vertical' : 'horizontal'].map((len) => (
                  <span key={len} className={`block rounded-full bg-[var(--kol-accent-primary)] ${len} ${flow === 'vertical' ? 'h-0.5' : 'w-0.5'}`} />
                ))}
              </span>
            ) : flow ? (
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
