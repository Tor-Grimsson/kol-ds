/* taxonomy-ok: atom — one line of the float's mono role */

/**
 * Timecode — Where the playhead is, and how long the whole thing runs.
 *
 * @param {string} current  the position, "00:04:12"
 * @param {string} [total]  the length, "00:12:00"; unset, the position alone
 * @param {string} [className]  on the line
 */
export default function Timecode({ current, total, className = '' }) {
  return (
    <span className={`kol-timecode kol-app-timecode inline-flex items-center gap-3 tabular-nums ${className}`.trim()}>
      <span className="text-emphasis">{current}</span>
      {total && <span className="text-oq-48">/ {total}</span>}
    </span>
  )
}
