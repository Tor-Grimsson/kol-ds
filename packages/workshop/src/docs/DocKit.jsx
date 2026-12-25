/**
 * DocKit — the Doc* composer family over the kol-theme `.kol-doc-*` role set
 * (theme ≥ 0.11.9). The packaged successors of the showcase-local doc kit
 * (2026-07-28 doc+card sets epic): thin composers, zero styling of their own —
 * every text rule lives in kol-type-roles.css.
 *
 *   DocHeader  — eyebrow → h1 → lede page header
 *   DocSection — anchored section: rule + h2 + optional lede + content
 *   HeadingLink — the link inside an h2 or h3, with its # on hover
 */

export function DocHeader({ eyebrow, title, lede, children }) {
  return (
    <header className="flex flex-col gap-3">
      {eyebrow && <p className="kol-doc-eyebrow">{eyebrow}</p>}
      <h1 className="kol-doc-heading">{title}</h1>
      {lede && <p className="kol-doc-lede">{lede}</p>}
      {children}
    </header>
  )
}

export function DocSection({ id, title, lede, children }) {
  return (
    <section id={id} className="flex flex-col gap-4 border-t border-fg-08 pt-8 scroll-mt-20 [:not(.flex)>*+&]:mt-10">
      {title && <h2 className="kol-doc-section-title">{title}</h2>}
      {lede && <p className="kol-doc-body max-w-[var(--kol-content-measure)]">{lede}</p>}
      {children}
    </section>
  )
}

/** A heading's own address: hover underlines it and shows the #, a click links to it. Goes inside the h2 or h3. */
export function HeadingLink({ id, children }) {
  return (
    <a href={`#${id}`} className="group text-inherit no-underline after:ml-2 after:text-(--kol-fg-meta) after:opacity-0 after:transition-opacity after:content-['#'/''] hover:after:opacity-100 focus-visible:after:opacity-100 motion-reduce:after:transition-none">
      <span className="underline-offset-4 group-hover:underline">{children}</span>
    </a>
  )
}
