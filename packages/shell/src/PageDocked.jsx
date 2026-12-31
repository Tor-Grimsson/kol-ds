/**
 * PageDocked: A page between a docked screen's rails. The ground, the title with its controls, and what scrolls
 * under them.
 *
 * It fills the middle an `ChassisEditor docked` gives it. `PageShell` is a page that is the whole window, and `DocsArticle` a
 * written one. Lifted from chess's Statistics (plan-2026-12-26-chess-phone-and-parts 4.2).
 *
 * @param {ReactNode} title      the page's h1
 * @param {ReactNode} [actions]  at the right of the title: filters, buttons; they wrap under it when there is no room
 * @param {ReactNode} children   the page
 */
export default function PageDocked({ title, actions, children, ...rest }) {
  return (
    <div {...rest} className="h-full overflow-y-auto bg-surface-primary p-6">
      <header className="flex flex-wrap items-center justify-between gap-4 pb-6" data-doc-roles="docs">
        <h1 className="kol-doc-heading m-0 text-surface-on-primary">{title}</h1>
        {actions}
      </header>
      {children}
    </div>
  )
}
