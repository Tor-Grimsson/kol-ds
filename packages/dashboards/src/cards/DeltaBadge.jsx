import { IconLoader } from '@kolkrabbi/kol-icons'
import { formatDuration } from '../shared/formatSeries.js'

export default function DeltaBadge({ kind = 'count', now, then, variant }) {
  if (then == null || now == null) return null
  let up, text, good
  if (kind === 'duration') { const d = Math.round(now - then); up = d >= 0; text = formatDuration(Math.abs(d)); good = up }
  else if (kind === 'rate') { const d = Math.round((now - then) * 10) / 10; up = d >= 0; text = `${Math.abs(d)} pts`; good = !up }
  else { const d = then ? Math.round(((now - then) / then) * 1000) / 10 : 100; up = d >= 0; text = `${Math.abs(d)}%`; good = up }
  if (variant === 'canvas') return <span className="text-[length:var(--kol-ui-label-text,12px)] font-[var(--kol-ui-label-weight,400)]" style={{ color: good ? 'var(--ui-success)' : 'var(--ui-error)' }}>{up ? '↗' : '↘'} {text}</span>
  return (
    <span className="inline-flex items-center gap-0.5 kol-helper-12" style={{ color: good ? 'var(--ui-success)' : 'var(--ui-error)' }}>
      <IconLoader name={up ? 'arrow-upright' : 'arrow-downright'} size={12} />{text}
    </span>
  )
}
