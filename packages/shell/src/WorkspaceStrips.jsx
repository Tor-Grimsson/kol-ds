import { Button } from '@kolkrabbi/kol-component'

/* taxonomy-ok: molecule — a workspace's strips: Buttons on the Style's type */

/**
 * FooterStrip — The page's foot line of counts and meta. The page's foot line (float-everything W9 row 139, 2026-11-04): counts at the start, meta at the end,
 * both in `kol-mono-12` (oq-64); an array joins with ` / `. The exploration's `Workspace footer`
 * (style-float--kol-ds-ui 9:13452). Redrawn on KOL's tokens 2026-12-13, plan-2026-12-13-component-families 6.1.
 *
 * @param {ReactNode|string[]} start · {ReactNode|string[]} end
 * @param {string} className
 */
export function FooterStrip({ start, end, className = '' }) {
  const words = (x) => (Array.isArray(x) ? x.join('  /  ') : x)
  return (
    <div className={`kol-footer-strip kol-mono-12 text-oq-64 flex items-center justify-between gap-4 ${className}`.trim()}>
      <span>{words(start)}</span>
      <span>{words(end)}</span>
    </div>
  )
}

/**
 * PeriodNav — Previous, next and today for a period. The period's ‹ › Today (float-everything W9 row 142, 2026-11-04): one bar on the secondary surface, radius 4,
 * with its line — the two chevrons as ghost Buttons around the word (a ghost Button, its own type), a press on it returns
 * to now. The exploration's `Go to today` (style-float--kol-ds-ui 9:13720). Redrawn on KOL's tokens 2026-12-13,
 * plan-2026-12-13-component-families 6.1.
 *
 * @param {string}   label     the word (default "Today")
 * @param {Function} onPrev · {Function} onNext · {Function} onToday
 * @param {'solid'|'glass-dark'|'glass-light'} surface  accepted and nothing since 2026-12-13 (6.1): the bar is the secondary surface
 * @param {string}   className
 */
export function PeriodNav({ label = 'Today', onPrev, onNext, onToday, surface = 'solid', className = '' }) {
  return (
    <div className={`kol-period-nav inline-flex items-center bg-surface-secondary border border-ui-line rounded-(--kol-radius-4) ${className}`.trim()}>
      <Button variant="ghost" size="xs" iconOnly="chevron-left" aria-label="Previous" onClick={onPrev} />
      <Button variant="ghost" size="xs" onClick={onToday}>{label}</Button>
      <Button variant="ghost" size="xs" iconOnly="chevron-right" aria-label="Next" onClick={onNext} />
    </div>
  )
}

