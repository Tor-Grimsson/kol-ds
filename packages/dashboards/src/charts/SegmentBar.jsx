export default function SegmentBar({ segments, total }) {
  const sum = total ?? segments.reduce((a, s) => a + s.value, 0)
  return (
    <div className="flex h-2 rounded-full overflow-hidden bg-[var(--kol-kolbox-track,var(--kol-kolbox-field,var(--kol-fg-08)))] mt-4">
      {segments.map((s) => <div key={s.key ?? s.label} style={{ width: `${(s.value / sum) * 100}%`, background: s.color }} />)}
    </div>
  )
}
