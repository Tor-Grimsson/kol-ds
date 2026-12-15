/** KanbanColumn — A board column with its stacked cards. a board column: the lane's title with its count, then its cards stacked (float-everything W7 row 104,
 * 2026-11-04; the exploration's "Lobby · 1" holding a CaptureCard). Redrawn on KOL's tokens 2026-12-13, plan-2026-12-13-component-families 6.1.
 *
 * The column sits on the field fill (`bg-ui-field`) so the sheets inside it read as cards on a lane; radius 4, 12 inset.
 * `title` in `kol-mono-14`, `count` in `kol-mono-12` at the right (both the Style's face). `children` are the cards (CaptureCard, TaskCard…). */
export default function KanbanColumn({ title, count, children, className = '' }) {
  return (
    <section className={`flex flex-col rounded-(--kol-radius-4) bg-ui-field p-3 min-w-0 ${className}`.trim()}>
      <header className="flex items-baseline justify-between gap-3 px-2 pt-1.5 pb-4">
        <span className="kol-mono-14 text-fg-96 truncate">{title}</span>
        {count != null && <span className="kol-mono-12 text-fg-64 shrink-0 tabular-nums">{count}</span>}
      </header>
      <div className="flex flex-col gap-3">{children}</div>
    </section>
  )
}
