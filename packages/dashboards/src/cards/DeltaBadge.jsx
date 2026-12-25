import { IconLoader } from '@kolkrabbi/kol-icons'
import { formatDuration } from '../shared/formatSeries.js'

/**
 * DeltaBadge — How far a number has moved. How far a number moved since the last period: an arrow and the change, green when it is good.
 *
 * @param {'count'|'rate'|'duration'} [kind='count']  the change in percent, in points, or in time
 * @param {number}   now               the number
 * @param {number}   then              the number before; without it nothing is drawn
 * @param {boolean}  [lowerIsBetter]   a fall is the good one; on by itself for a `rate`
 * @param {'canvas'} [variant]         the label text of the canvas, with a text arrow
 */
export default function DeltaBadge({ kind = 'count', now, then, lowerIsBetter = kind === 'rate', variant }) {
  if (then == null || now == null) return null
  let d, text
  if (kind === 'duration') { d = Math.round(now - then); text = formatDuration(Math.abs(d)) }
  else if (kind === 'rate') { d = Math.round((now - then) * 10) / 10; text = `${Math.abs(d)} pts` }
  else { d = then ? Math.round(((now - then) / then) * 1000) / 10 : now ? 100 : 0; text = `${Math.abs(d)}%` }
  const up = d >= 0
  const color = d === 0 ? undefined : up !== lowerIsBetter ? 'var(--ui-success)' : 'var(--ui-error)'
  if (variant === 'canvas') return <span className="text-[length:var(--kol-ui-label-text,12px)] font-[var(--kol-ui-label-weight,400)]" style={{ color }}>{d !== 0 && `${up ? '↗' : '↘'} `}{text}</span>
  return (
    <span className="inline-flex items-center gap-0.5 kol-helper-12" style={{ color }}>
      {d !== 0 && <IconLoader name={up ? 'arrow-upright' : 'arrow-downright'} size={12} />}{text}
    </span>
  )
}
