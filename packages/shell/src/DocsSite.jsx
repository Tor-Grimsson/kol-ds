import { useState } from 'react'
import { Button, Input, Kbd, TabsRow } from '@kolkrabbi/kol-component'
import DocsCards from './DocsCards.jsx'

/* taxonomy-ok: organism, a docs site's top rail, search field, front page and Copy page key, on KOL's Input, Button,
   TabsRow, Kbd and DocsCards */

/** DocsSearchField: the docs search field. A read-only field that opens the left rail's filter, ⌘K at its end.
 * @param {Function} onSearch  @param {string} [className] */
export function DocsSearchField({ onSearch, className = '' }) {
  return (
    <Input type="search" readOnly placeholder="Search the docs" aria-label="Search the docs" aria-keyshortcuts="Meta+K" onClick={onSearch} onKeyDown={(e) => e.key === 'Enter' && onSearch()} shortcut="⌘K" className={className} />
  )
}

/** DocsTopRail: the docs site's top bar. The mark (an SVG's markup), the name and a Docs tag linking `home`; the sections as tabs (from 1024);
 * search; the way back to the app (from 1280); under 1024 the Menu button.
 * @param {string} markSvg  @param {string} name  @param {string} [home='/docs']  @param {Array} sections [[label, href]]
 * @param {string} [current]  @param {Function} onGo (href)  @param {Function} onSearch  @param {boolean} menuOpen
 * @param {Function} onMenu  @param {Object} [back] { label, href } */
export function DocsTopRail({ markSvg, name, home = '/docs', sections = [], current, onGo, onSearch, menuOpen, onMenu, back }) {
  return (
    <header className="fixed inset-x-0 top-0 z-40 flex h-18 items-center gap-6 border-b border-(--kol-ui-line) bg-surface-secondary px-4 max-md:gap-3 md:px-6">
      <a href={home} aria-label={`${name} docs, home`} className="flex shrink-0 items-center gap-3 text-surface-on-primary no-underline">
        {markSvg && <span aria-hidden="true" className="size-8 [&>svg]:size-full" dangerouslySetInnerHTML={{ __html: markSvg }} />}
        <span className="font-[family-name:var(--kol-font-family-sans-set)] text-xl leading-none font-medium">{name}</span>
        <span className="rounded-[var(--kol-radius-2)] border border-(--kol-ui-line) px-1.5 py-0.5 font-[family-name:var(--kol-type-text-font,var(--kol-font-family-mono))] text-[11px] text-oq-64 max-sm:hidden">Docs</span>
      </a>
      <nav aria-label="Sections" className="max-lg:hidden">
        <TabsRow variant="track" size="md" tabs={sections.map(([label]) => ({ value: label, label }))} value={current}
          onChange={(v) => onGo?.(sections.find(([label]) => label === v)[1])} className="bg-transparent!" />
      </nav>
      <div className="ml-auto flex items-center gap-4 max-md:gap-2">
        <DocsSearchField onSearch={onSearch} className="max-md:hidden md:w-60 lg:w-44 xl:w-60" />
        <Button variant="ghost" iconOnly="search" aria-label="Search the docs" onClick={onSearch} className="md:hidden" />
        {back && <Button variant="ghost" href={back.href} iconRight="arrow-right" className="max-xl:hidden">{back.label}</Button>}
        <Button variant="ghost" iconOnly={menuOpen ? 'close' : 'hamburger'} aria-label="Menu" aria-expanded={menuOpen} aria-controls="docs-rail" onClick={onMenu} className="lg:hidden" />
      </div>
    </header>
  )
}

/** DocsHome: the docs front page. The eyebrow, the title, a line, the search field, then per section its heading and DocsCards.
 * @param {string} [eyebrow='Docs']  @param {ReactNode} title  @param {ReactNode} [line]  @param {Function} [onSearch]
 * @param {Array} sections [{ id, label, items }] (DocsCards' items) */
export function DocsHome({ eyebrow = 'Docs', title, line, onSearch, sections = [] }) {
  return (
    <div data-markdown="docs">
      <section className="flex flex-col gap-5 py-12">
        <p className="m-0 font-[family-name:var(--kol-type-text-font,var(--kol-font-family-mono))] text-[11px] tracking-wider text-oq-64 uppercase">{eyebrow}</p>
        <h1 id="page-top" className="m-0 font-[family-name:var(--kol-font-family-sans-set)] text-5xl leading-none font-medium text-balance">{title}</h1>
        {line && <p className="m-0 max-w-120 text-base text-oq-64">{line}</p>}
        {onSearch && <DocsSearchField onSearch={onSearch} className="w-full max-w-90" />}
      </section>
      {sections.map((s) => (
        <section key={s.id} className="pb-8">
          <h2 id={s.id}>{s.label}</h2>
          <DocsCards items={s.items} className="my-5" />
        </section>
      ))}
    </div>
  )
}

/** DocsCopyPage: the Copy page key. It sits in ReaderPage's `aside`; a tick for a moment after.
 * @param {string} markdown  @param {string} [label='Copy page'] */
export function DocsCopyPage({ markdown, label = 'Copy page' }) {
  const [done, setDone] = useState(false)
  return (
    <Button variant="ghost" iconLeft={done ? 'check' : 'copy'} className="self-start"
      onClick={() => { navigator.clipboard?.writeText(markdown); setDone(true); setTimeout(() => setDone(false), 1200) }}>{label}</Button>
  )
}
