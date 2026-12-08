import { forwardRef } from 'react'
import { Menu } from './Menu.jsx'
import { Tooltip } from '../utilities/Popover.jsx'

/**
 * ParamBindDot — A dot showing a param is bound. Show a param is bound and open its menu. the small dot beside a param row: hollow at rest,
 * filled in the accent once the param is bound (modulated); a click opens a menu of actions.
 *
 * Lobby ParamBindDot (kol-fxr, 2026-10-31): fxr's `params/BindDot.jsx` was a raw `<button>` dot and a
 * hand-wired PopoverPanel beside every animatable row. This is that dot on KOL's `Menu` — the menu panel,
 * rows and dismissal are the Menu family's, so `items` take every Menu row key (`checked`, `divider`,
 * `heading`, `icon`, `disabled`…), not just `{ label, onClick }`.
 *
 * ON THE CONTROL RAMP. The hit box is a field's height at the same `size` (xs 22 · sm 24 · md 32) and narrow,
 * so it sits in a `SettingsRow`'s trailing slot level with the control. The dot itself: xs 6 · sm 7 · md 8.
 *
 * STATES (the icon ink law — oq, never fg): at rest a hollow ring in oq-48, hover lifts it to oq-80, bound
 * fills it and its ring in the accent. Open, the ring holds its hover ink. The `mode` names what it is bound
 * to — it rides the tooltip and the accessible name.
 *
 *   <ParamBindDot bound={isBound} mode="LFO" label="Opacity" items={[
 *     { label: 'Constant', checked: !isBound, onClick: unbind },
 *     { label: 'LFO', checked: mode === 'lfo', onClick: () => bind('lfo') },
 *   ]} />
 *
 * @param {boolean} [bound=false] - The param is bound (modulated) — fills the dot in the accent
 * @param {string} [mode] - What it is bound to ("LFO", "Keyframes"…) — shown in the tooltip and the name while bound
 * @param {Array<Object>} [items=[]] - The menu rows — `{ label, onClick }` and every other Menu row key
 * @param {string} [label] - The param's name, for the accessible name ("Modulate Opacity")
 * @param {string} [tooltip] - Overrides the tooltip (default "Modulate", or "Bound · <mode>" while bound)
 * @param {'xs'|'sm'|'md'} [size='sm'] - The control step — the hit box matches a field of this size
 * @param {'start'|'end'} [align='end'] - The menu's edge against the dot
 * @param {number} [minWidth=180] - The menu's minimum width
 * @param {string} [className] - Extra classes on the trigger
 *
 * ONE DOT, ITS LOOK THE THEME'S (plan-2026-11-29-one-set-fold W2 run 4): the hit box, the dot, its ring and the focus line are
 * `--kol-bind-*` (kol-theme `.kol-param-bind-dot`), the default theme leaving them unset (the step's box and dot, a 1.5
 * ring in oq-48, oq-80 on hover and open, the quiet focus line) and `data-theme-variant="kolbox"` setting kolbox's (a 6
 * dot in a round 16 box at every step, a 1px ring in oq-64, the accent focus line). The menu is the one `Menu` with
 * `items` (kolbox's `{ label, checked, onClick }` rows are Menu rows; the kolbox theme draws them as kolbox's menu). The
 * kolbox Menu bridge left with the Menu fold (W3): `variant="kolbox"` and `"folio"` are accepted, open the one Menu and
 * keep kolbox's place for it, under the dot from its left edge (`align` unset reads `start`). The bridge is in
 * `_tmp/2026-11-29-one-set-fold/ParamBindDot.pre-menu.jsx`.
 */
const THEME_WORDS = ['kolbox', 'folio']
export default function ParamBindDot({ variant, align, ...props }) {
  return <ParamBindDotMenu {...props} align={align ?? (THEME_WORDS.includes(variant) ? 'start' : 'end')} />
}

/* the dot itself, the same button for both menus */
const Dot = forwardRef(function Dot({ bound, className = '', size = 'sm', accent, open, ...rest }, ref) {
  return (
    <button
      ref={ref}
      type="button"
      data-accent={accent === 'secondary' ? accent : undefined}
      data-size={['xs', 'sm', 'md'].includes(size) ? size : 'sm'}
      {...rest}
      className={`kol-param-bind-dot group inline-flex shrink-0 items-center justify-center p-0 border-0 bg-transparent cursor-pointer outline-none${open ? ' is-open' : ''} ${className}`.trim()}
    >
      <span aria-hidden="true" className={`kol-bind-dot-mark block rounded-full border-solid transition-colors${bound ? ' is-bound' : ''}`} />
    </button>
  )
})

function ParamBindDotMenu({
  bound = false,
  mode,
  items = [],
  label,
  tooltip,
  size = 'sm',
  align = 'end',
  minWidth = 180,
  className = '',
  accent,
}) {
  const tip = tooltip ?? (bound ? (mode ? `Bound · ${mode}` : 'Bound') : 'Modulate')
  const name = [`Modulate${label ? ` ${label}` : ''}`, bound && mode ? `(${mode})` : ''].filter(Boolean).join(' ')
  return (
    <Menu align={align} minWidth={minWidth} items={items} trigger={({ open, props }) => (
      <Tooltip label={open ? null : tip}>
        <Dot data-bind-dot aria-label={name} bound={bound} size={size} className={className} accent={accent} open={open} {...props} />
      </Tooltip>
    )} />
  )
}
