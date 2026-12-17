/** ProjectCard — A project's card with status and progress. a project's card: a mono eyebrow and a status pill, the name, a line about it, its completion as a
 * progress line, and one action (float-everything W7 row 105, 2026-11-04; the exploration's "REPO · Active ·
 * kol-studio · Completion 50% · Details →"). Redrawn on KOL's tokens 2026-12-13, plan-2026-12-13-component-families 6.1.
 *
 * `eyebrow` ("REPO") in `kol-mono-12`, `status` ("Active") a kol-component `Tag` at the right, `title` in `kol-mono-20`, `description`
 * `kol-mono-14`, `progress` = `{ label, pct, note }` (the 6px line), `action` the label of the Button `onAction` fires. */
import { Button, Tag } from '@kolkrabbi/kol-component'
import { SHEET } from './_shared/card.js'
import ProgressLine from './_shared/ProgressLine.jsx'

export default function ProjectCard({ eyebrow, status, title, description, progress, action, onAction, className = '' }) {
  return (
    <section className={`${SHEET} flex flex-col p-7 ${className}`.trim()}>
      <header className="flex items-center justify-between gap-4">
        <span className="kol-mono-12 text-fg-64 uppercase">{eyebrow}</span>
        {status && <Tag hash={false}>{status}</Tag>}
      </header>
      <h3 className="kol-mono-20 text-fg-96 mt-9">{title}</h3>
      {description && <p className="kol-mono-14 text-fg-64 mt-3 max-w-[60ch]">{description}</p>}
      {progress && <div className="mt-16"><ProgressLine label={progress.label} pct={progress.pct} note={progress.note} thick /></div>}
      {action && <div className="flex justify-end mt-8"><Button variant="secondary" onClick={onAction} iconRight="arrow-right">{action}</Button></div>}
    </section>
  )
}
