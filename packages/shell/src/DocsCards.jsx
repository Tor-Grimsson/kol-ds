import { IconLoader } from '@kolkrabbi/kol-icons'

/* taxonomy-ok: molecule, a grid of link cards: icon, title with an arrow, one line */

/**
 * DocsCards: A docs front page's cards. The front page's grid (plan-2026-12-08-ds-owns-the-ui 3.1), lifted from
 * kol-fxr's (`src/docs/docs.css` `.docs-cards`, read 2026-12-09): each card a link with an icon, a title with an arrow
 * and one line, 240 at the least, as many across as fit. Draw it inside a `data-markdown` block; the type is the set's
 * `card-title` and `card-line`.
 *
 * @param {Array}    items  `[{ href, title, line, icon }]`
 * @param {Function} [linkComponent]  a router's Link (given `to`); else an anchor
 * @param {string}   [className]
 */
export default function DocsCards({ items = [], linkComponent: Link, className = '' }) {
  const cls = 'flex h-full min-w-0 flex-col gap-1 wrap-anywhere rounded-[var(--kol-radius-lg)] bg-[var(--kol-ui-field)] p-4 no-underline transition-colors hover:bg-[var(--kol-ui-field-hover)]'
  return (
    <ul className={`m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(min(100%,240px),1fr))] gap-3 p-0 ${className}`.trim()}>
      {items.map((c) => {
        const inner = (
          <>
            {c.icon && <IconLoader name={c.icon} size={20} className="mb-3 text-oq-48" />}
            <span className="kol-md-card-title flex items-center justify-between gap-2">{c.title}<IconLoader name="arrow-right" size={16} /></span>
            {c.line && <span className="kol-md-card-line">{c.line}</span>}
          </>
        )
        return <li key={c.href} className="m-0 min-w-0">{Link ? <Link to={c.href} className={cls}>{inner}</Link> : <a href={c.href} className={cls}>{inner}</a>}</li>
      })}
    </ul>
  )
}
