/** TaskCard — A task as a row with a date. a task as a row: a checkbox, the title, its group under it, a date pill at the right (float-everything W7
 * row 112, 2026-11-04; the exploration's "Design the Tasks tab · Brief · 2026-07-01"). Redrawn on KOL's tokens 2026-12-13,
 * plan-2026-12-13-component-families 6.1.
 *
 * `size="lg"` (default) is the card: title in `kol-mono-16` medium, `group` under it, the `date` a kol-component `Tag`,
 * radius 4 (`--kol-radius-4`); `selected` lifts it to fg-16. `size="sm"` is the row inside a group card (rows 98 ·
 * 99 · 101): title in `kol-mono-14`, `date` or a `chip` ("S" — a size, a `Tag`) at the right. `done` + `onToggle` drive the checkbox;
 * `onClick` makes the row itself pressable. */
import { ToggleCheckbox, Tag as Chip } from '@kolkrabbi/kol-component'
import { PRESS } from './_shared/card.js'

export default function TaskCard({ title, group, date, chip, done = false, onToggle, selected = false, onClick, size = 'lg', className = '' }) {
  const lg = size === 'lg'
  const Tag = onClick ? 'button' : 'div'
  return (
    <Tag type={onClick ? 'button' : undefined} onClick={onClick} aria-pressed={onClick ? selected : undefined}
      className={`flex items-start gap-4 min-w-0 text-left w-full rounded-(--kol-radius-4) ${lg ? 'px-5 py-6' : 'py-1'} ${onClick ? PRESS : ''} ${className}`.trim()}
      style={selected ? { background: 'var(--kol-fg-16)' } : undefined}>
      <ToggleCheckbox checked={done} onChange={onToggle} className={lg ? 'mt-1' : 'mt-0.5'} aria-label={`Mark ${title} done`} />
      <span className="flex-1 min-w-0 flex flex-col gap-1">
        <span className={`${lg ? 'kol-mono-16 font-medium' : 'kol-mono-14'} text-fg-96 ${lg ? '' : 'truncate'}`}>{title}</span>
        {group && <span className="kol-mono-10 text-fg-64">{group}</span>}
      </span>
      {date && (
        lg
          ? <Chip hash={false} className="shrink-0">{date}</Chip>
          : <span className="kol-mono-12 text-fg-64 shrink-0">{date}</span>
      )}
      {chip && <Chip hash={false} className="shrink-0">{chip}</Chip>}
    </Tag>
  )
}
