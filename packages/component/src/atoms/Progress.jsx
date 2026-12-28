/**
 * Progress: How far along something is.
 *
 * @param {number}                             [value=0]    how much is done
 * @param {number}                             [max=100]    how much there is to do
 * @param {boolean|ReactNode|Function}         [caption]    `true` shows `value/max`; or your own words, or `(value, max) => words`
 * @param {'success'|'warning'|'error'|'info'} [tone]       the color of the filled part
 * @param {string}                             [ariaLabel]  its name for screen readers
 * @param {string}                             [className]  extra classes
 */
const TONE = { success: 'var(--ui-success)', warning: 'var(--ui-warning)', error: 'var(--ui-error)', info: 'var(--ui-info)' }

export default function Progress({ value = 0, max = 100, caption, tone, ariaLabel, className = '' }) {
  const pct = max > 0 ? Math.max(0, Math.min(100, (value / max) * 100)) : 0
  const text = caption === true ? `${value}/${max}` : typeof caption === 'function' ? caption(value, max) : caption
  return (
    <div className={`flex flex-col gap-1 ${className}`.trim()}>
      <div role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={max} aria-label={ariaLabel} className="kol-track [--kol-track-h:4px] [--kol-track-r:var(--kol-radius-full)]">
        <div className="kol-track-run animate-[kol-progress-fill_600ms_var(--kol-ease-house)] transition-[width] duration-300 motion-reduce:animate-none motion-reduce:transition-none" style={{ width: `${pct}%`, ...(TONE[tone] && { '--kol-track-run': TONE[tone] }) }} />
      </div>
      {text != null && text !== false && <span className="kol-mono-10 text-(--kol-fg-meta)">{text}</span>}
    </div>
  )
}
