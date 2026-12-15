/**
 * ChessClock — One side's clock.
 *
 * The time as the caller formats it, in tabular figures; `active` lights it while that side is to move
 * (plan-2026-12-13-chess-ui-match 4.1).
 *
 * @param {string} time  the time left, formatted (`4:59`, `0:09.4`)
 * @param {boolean} [active=false]  this side's clock is running
 */
export default function ChessClock({ time, active = false, className = '' }) {
  return (
    <span
      className={`kol-mono-14 shrink-0 border px-3 py-1.5 tabular-nums ${
        active ? 'border-fg-24 bg-fg-08 text-fg-96' : 'border-fg-08 text-fg-48'
      } ${className}`.trim()}
    >
      {time}
    </span>
  )
}
