import { Button } from '@kolkrabbi/kol-component'

/* taxonomy-ok: organism — a whole page: the head (Back, the name, its line), the sections, the actions and the preview */
/**
 * CatalogFile — One file's own page in a catalog. one file's own page in a catalog, the page a `CatalogPage` card opens, from kol-fxr's
 * `editor/library/LibraryFile.jsx` (kol-ds-ui plan-2026-12-09-fxr-forks-home 3.6): Back, the `title`, the `subtitle`;
 * the `actions` beside the name; then a rule, the `sections` down the left and the `preview` in a well beside them.
 * Without `sections` the page is the head alone (a file not found). Every word is the host's. Other props (a data
 * attribute) go on the page.
 *
 * @param {Object}   back       { label, onClick }
 * @param {ReactNode} title
 * @param {ReactNode} [subtitle]
 * @param {Array}    [sections] [{ title, text }] a line of prose, or [{ title, lines, numbered }] mono lines, numbered 1, 2, ...
 * @param {Array}    [actions]  [{ label, onClick, primary }]
 * @param {ReactNode} [preview] what the well holds
 */
const Section = ({ title, text, lines = [], numbered }) => (
  <section className="flex flex-col gap-2">
    <h2 className="text-[length:var(--kol-kolbox-text)] leading-[var(--kol-kolbox-text-lh)] tracking-[var(--kol-kolbox-text-ls)] font-[var(--kol-kolbox-title-weight,500)] text-surface-on-primary">{title}</h2>
    {text != null && <p className="text-[11px] leading-[15px] text-oq-64">{text}</p>}
    {lines.map((l, i) => numbered
      ? <p key={i} className="flex gap-3 font-[family-name:var(--kol-type-text-font,var(--kol-font-family-mono))] text-[12px] leading-4 text-oq-64"><span>{i + 1}</span>{l}</p>
      : <p key={i} className="font-[family-name:var(--kol-type-text-font,var(--kol-font-family-mono))] text-[12px] leading-4 text-oq-64">{l}</p>)}
  </section>
)

export default function CatalogFile({ back, title, subtitle, sections, actions = [], preview, ...rest }) {
  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-8 pt-3 pb-8" {...rest}>
      <Button variant="ghost" iconLeft="chevron-left" onClick={back.onClick} className="-ml-3 self-start">{back.label}</Button>
      <div className="mt-2 flex items-center gap-4">
        <h1 className="min-w-0 flex-1 truncate text-[22px]/[28px] font-normal text-surface-on-primary">{title}</h1>
        {actions.length > 0 && <div className="flex shrink-0 gap-2" data-catalog-actions>{actions.map(({ label, primary, ...a }) => <Button key={label} variant={primary ? 'primary' : undefined} {...a}>{label}</Button>)}</div>}
      </div>
      <p className="mt-1 text-[12px] leading-4 text-oq-64">{subtitle}</p>
      {sections && (
        <>
          <div className="mt-6 h-px shrink-0 bg-(--kol-ui-line)" />
          <div className="mt-6 grid min-h-0 flex-1 grid-cols-2 gap-12">
            <div className="flex flex-col gap-6">
              {sections.map((s) => <Section key={s.title} {...s} />)}
            </div>
            <div className="flex items-start">
              <div className="w-full rounded-[var(--kol-radius-4)] bg-(--kol-kolbox-canvas) p-6" data-catalog-preview>{preview}</div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
