import { IconLoader } from '@kolkrabbi/kol-icons'
import { Tooltip } from '@kolkrabbi/kol-component'
import { useTheme } from './theme.js'

/**
 * Theme toggle — Switch between light and dark. Two-position glyph-roll button (the approved 2-variant spec).
 *
 * Clicking cycles **light ↔ dark**. `system` is not a position — see the
 * ruling above MODE_LABEL. Alt- or shift-click clears the choice and hands the
 * page back to the OS (USER law: explicit choice > system > light).
 *
 * ONE glyph, ever (user ruling 2026-07-30): both positions in the roll strip
 * are `mode-toggle-01`, the split circle, told apart by the label / tooltip,
 * never by a second glyph. The strip rolls like a coin: rotation ACCUMULATES
 * −180° per slot on the same 500ms clock as the travel.
 *
 * THE SPEC (approved 2026-07-30 — variants are container GEOMETRY only;
 * everything else is a prop):
 *
 *   variant "button" — padded step + corner radius (THE button container)
 *     fill       'none' (default) | 'subtle'   the one bg element — none = the
 *                                    invisible container (nav rows, sidebars,
 *                                    chrome) · subtle = the grey filled step,
 *                                    for a toggle that IS a button on a page.
 *                                    The old default was 'subtle' and its
 *                                    docstring claimed the filled step suited
 *                                    the brand sidebar; the ruling withdrew
 *                                    that — a sidebar row is not a button.
 *     iconRight  bool                glyph right of the text (left default)
 *     label      bool                text on/off — off pins the square box
 *                                    per size (22/24/32/40; icon-only is a
 *                                    geometry condition, not a variant)
 *     fullWidth  bool                stretches to a sidenav row
 *     size       'xs' | 'sm' | 'md' | 'lg'  moves pad + text + glyph together
 *
 *   variant "flush" — no pad, no radius, no fill, ever
 *     same prop list minus `fill`; no square pinning (there is no box);
 *     size scales text + glyph only.
 *
 *   variant "row" — the sidenav's TREE ROW (user 2026-10-24, site-hub: "this theme toggle is not
 *     the same kind of row item as the rest … just the rolling icon and pair it with a text in the
 *     same as in the rows"): `.kol-sidenav-hop` with the roll at 16 in the 20px icon column and
 *     the target's words in `.kol-sidenav-hop-label`, the rows' voice (kol-helper-12). The box is
 *     the rail's rule, so it collapses as a row does — no `icon` fallback. Takes no size, fill,
 *     label or width: a row is the rail's geometry, not the toggle's. kol-framework's SideNav
 *     passes it to the rail's theme slot.
 *
 * Glyph law: text-adjacent 14/16/18 (stays inside the step line box);
 * solo 16/20/24 (the pinned-square pairing).
 *
 * DEPRECATED aliases (0.6.x variants) — render their old chrome verbatim so
 * no consumer shifts a pixel; migrate at your own pace:
 *   icon     → button + fill none + label off
 *   hop      → button + fill subtle + fullWidth (old: chrome pinned md)
 *   hop-bare → flush + fullWidth. Horizontal pad stays 24px (sidenav gutter);
 *              vertical pad, type and glyph honour `size` since 2026-07-30.
 *
 * Theme state lives in useTheme (./theme.js); this component is only the
 * glyph-roll UI on top of it.
 */
const MODE_LABEL = { light: 'Light mode', dark: 'Dark mode' }
const SLOT = { dark: 0, light: 1 }

export default function ThemeToggle({
  variant = 'button',
  fill = 'none',
  size = 'xs',
  label = true,
  iconRight = false,
  fullWidth = false,
  tone = 'default',
  className = '',
  tooltip = true,
}) {
  const { theme, mode, cycle, clear } = useTheme()
  const TONE_CLASS = { primary: 'kol-tone-primary', secondary: 'kol-tone-secondary', inverted: 'kol-tone-inverted', outline: 'kol-tone-outline', ghost: 'kol-tone-ghost', grey: 'kol-tone-grey', sunken: 'kol-tone-sunken', inverse: 'kol-tone-sunken' }
  const extra = `${TONE_CLASS[tone] ?? ''} ${className}`.trim()

  const shown = theme === 'dark' ? 'dark' : 'light'
  const next = shown === 'dark' ? 'light' : 'dark'

  const slot = SLOT[shown]
  const iconSwap = (px) => (
    <span
      className="kol-roll"
      style={{ width: px, height: px }}
      aria-hidden="true"
    >
      <span
        className="kol-roll-strip"
        style={{ width: px * 2, transform: `translateX(-${slot * px}px)` }}
      >
        {[0, 1].map((i) => (
          <span
            key={i}
            className="kol-roll-slot"
            style={{ transform: `rotate(${slot * -180}deg)` }}
          >
            <IconLoader name="mode-toggle-01" size={px} />
          </span>
        ))}
      </span>
    </span>
  )

  const mono = (size === 'xs' || size === 'sm') ? 'kol-mono-12' : size === 'lg' ? 'kol-mono-16' : 'kol-mono-14'
  const glyphWithText = (size === 'xs' || size === 'sm') ? 14 : size === 'lg' ? 18 : 16
  const glyphSolo = (size === 'xs' || size === 'sm') ? 16 : size === 'lg' ? 24 : 20

  const onClick = (e) => (e.altKey || e.shiftKey ? clear() : cycle())
  const resetHint = mode === 'system' ? ' · following your system' : ' · alt-click to follow your system'

  const shared = {
    type: 'button',
    onClick,
    'aria-label': `Switch to ${next} mode${resetHint}`,
  }
  const tip = 'Theme'
  const wrap = (node) => (tooltip ? <Tooltip label={tip}>{node}</Tooltip> : node)

  if (variant === 'row') {
    return (
      <Tooltip label={tip} placement="right" triggerClassName="block w-full" disabled={!tooltip}>
        <button {...shared} className={`kol-sidenav-hop kol-helper-12 text-emphasis bg-transparent border-0 cursor-pointer text-left ${extra}`.trim()}>
          <span className="kol-sidenav-hop-icon inline-flex items-center justify-center w-5 h-5 shrink-0" aria-hidden="true">
            {iconSwap(16)}
          </span>
          <span className="kol-sidenav-hop-label flex-1 min-w-0">{MODE_LABEL[next]}</span>
        </button>
      </Tooltip>
    )
  }

  if (variant === 'icon') {
    return wrap(
      <button {...shared} className={`kol-theme-toggle kol-theme-toggle-none kol-btn-${size} kol-btn-icon ${extra}`.trim()}>
        {iconSwap(glyphSolo)}
      </button>
    )
  }
  if (variant === 'hop' || variant === 'hop-bare') {
    const bare = variant === 'hop-bare'
    const barePadY = (size === 'xs' || size === 'sm') ? 'py-1' : size === 'lg' ? 'py-2' : 'py-1.5'
    const chromeCls = bare
      ? `w-full inline-flex items-center justify-start gap-2 ${barePadY} px-6 ${mono} bg-transparent text-emphasis`
      : 'kol-theme-toggle kol-theme-toggle-subtle kol-btn-xs kol-mono-14 w-full justify-start gap-2'
    return wrap(
      <button {...shared} className={`${chromeCls} ${extra}`.trim()}>
        <span className="inline-flex items-center justify-center shrink-0" aria-hidden="true">
          {iconSwap(bare ? glyphWithText : glyphSolo)}
        </span>
        <span className="kol-sidenav-hop-label flex-1 min-w-0 text-left">
          {MODE_LABEL[next]}
        </span>
      </button>
    )
  }

  const width = fullWidth ? 'w-full justify-start' : ''

  if (variant === 'flush') {
    const glyph = label ? glyphWithText : glyphSolo
    const cls = `kol-theme-toggle kol-theme-toggle-flush gap-2 ${mono} ${width} ${extra}`
    return wrap(
      <button {...shared} className={cls.replace(/\s+/g, ' ').trim()}>
        {!iconRight && iconSwap(glyph)}
        {label && <span className={fullWidth ? 'flex-1 min-w-0 text-left' : ''}>{MODE_LABEL[next]}</span>}
        {iconRight && iconSwap(glyph)}
      </button>
    )
  }

  const fillCls = fill === 'none' ? 'kol-theme-toggle-none' : 'kol-theme-toggle-subtle'
  if (!label) {
    return wrap(
      <button {...shared} className={`kol-theme-toggle ${fillCls} kol-btn-${size} kol-btn-icon ${width} ${extra}`.replace(/\s+/g, ' ').trim()}>
        {iconSwap(glyphSolo)}
      </button>
    )
  }
  return wrap(
    <button {...shared} className={`kol-theme-toggle ${fillCls} kol-btn-${size} ${mono} gap-2 ${width} ${extra}`.replace(/\s+/g, ' ').trim()}>
      {!iconRight && iconSwap(glyphWithText)}
      <span className={fullWidth ? 'flex-1 min-w-0 text-left' : ''}>{MODE_LABEL[next]}</span>
      {iconRight && iconSwap(glyphWithText)}
    </button>
  )
}
