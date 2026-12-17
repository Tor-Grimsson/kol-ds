import { DocsToc } from '@kolkrabbi/kol-component'

export const title = 'DocsToc as a rail'
export const text = 'A ruler of ticks at the edge of the page. Move the pointer along it and the headings near it grow.'
export const height = 384

const TOC = ['Light', 'Paper', 'Ink', 'Frame', 'Wall'].map((label) => ({ id: `toc-rail-${label.toLowerCase()}`, label }))

export default function DocsTocRail() {
  return (
    <div className="relative h-64 w-full max-w-lg [transform:translateZ(0)]">
      <div data-toc-rail className="kol-field-description scrollbar-none h-full overflow-y-auto pr-32">
        {TOC.map((t) => (
          <section key={t.id} id={t.id} className="flex min-h-48 flex-col gap-2 pb-6">
            <h3 className="kol-field-label m-0">{t.label}</h3>
            <p className="m-0">The rail sits on the right edge of what scrolls.</p>
          </section>
        ))}
      </div>
      <DocsToc variant="rail" toc={TOC} root="[data-toc-rail]" rootMargin="0px 0px -70% 0px" />
    </div>
  )
}
