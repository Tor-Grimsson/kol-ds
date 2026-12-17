import { DocsToc } from '@kolkrabbi/kol-component'

export const title = 'DocsToc'
export const text = 'The headings in the side column of a page, the one in view lit.'

const TOC = [
  { id: 'toc-paper', label: 'Paper' },
  { id: 'toc-sizes', label: 'Sizes' },
  { id: 'toc-framing', label: 'Framing' },
  { id: 'toc-shipping', label: 'Shipping' },
]

export default function DocsTocBasic() {
  return (
    <div className="flex w-full max-w-lg gap-6">
      <div data-toc-basic className="kol-field-description scrollbar-none h-56 flex-1 overflow-y-auto">
        {TOC.map((t) => (
          <section key={t.id} id={t.id} className="flex min-h-40 flex-col gap-2 pb-6">
            <h3 className="kol-field-label m-0">{t.label}</h3>
            <p className="m-0">Scroll this box and watch the list beside it follow the heading you are reading.</p>
          </section>
        ))}
      </div>
      <div className="w-40 shrink-0"><DocsToc toc={TOC} root="[data-toc-basic]" rootMargin="0px 0px -70% 0px" /></div>
    </div>
  )
}
