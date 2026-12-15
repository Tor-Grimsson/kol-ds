export default function ProgressLine({ label, pct = 0, note, thick = false, light = false }) {
  const h = thick ? 'h-1.5' : 'h-1'
  return (
    <div className="flex flex-col gap-2 min-w-0">
      <div className="flex items-baseline justify-between gap-4">
        <span className="kol-mono-12 text-fg-64 truncate">{label}</span>
        <span className="kol-mono-12 text-fg-96 shrink-0 tabular-nums">{Math.round(pct)}%</span>
      </div>
      <div className={`${h} w-full bg-fg-16 overflow-hidden`} role="progressbar" aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100}>
        <div className={`${h} ${light ? 'bg-fg-64' : 'bg-fg-96'}`} style={{ width: `${Math.min(100, Math.max(0, pct))}%` }} />
      </div>
      {note && <span className="kol-mono-12 text-fg-64">{note}</span>}
    </div>
  )
}
