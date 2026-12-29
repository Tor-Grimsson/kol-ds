import { useEffect, useRef, useState } from 'react'
import { DocsToc, NavRow, Rail } from '@kolkrabbi/kol-component'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { MarkdownBody } from '@kolkrabbi/kol-framework'

/* taxonomy-ok: organism, the reading page: a left rail slot, the reading column, On this page */

/**
 * ReaderPage: A document as a reading page. THE reading page (plan-2026-12-08-ds-owns-the-ui 3.1, his rulings 2026-12-09):
 * three apps had built the same page three times (fxr's docs, folio's reader, the showcase's), each its own left rail, text
 * and right rail. This is the one: an app hands it what to read and it draws the page; the style's name (`variant`, a
 * `data-markdown` set: docs | article | workshop) chooses the look. Lifted from kol-fxr's docs page (`src/docs/`, read
 * 2026-12-09), which stays the reference for `docs`.
 *
 *   [ left ]  [ head · text · previous and next ]  [ On this page · aside ]
 *
 * It fills a flex column parent that has a height (an app's main), and scrolls its own column. The left rail is a slot:
 * an app whose frame already draws one (folio's library rail) passes none; a docs site passes `DocsRail`.
 *
 * @param {string}    [variant]   the text style, `docs` (default) | `article`
 * @param {ReactNode} [left]      the left rail (`DocsRail`, or the app's own); none = the app's frame has one
 * @param {boolean}   [leftOpen]  under 1024 the left rail is an Overlay over the page (fxr's LeftRail): hidden while false,
 *                                over the page on a scrim while true. Unset = the rail stays docked at every width
 * @param {Function}  [onLeftClose]  the Overlay asks to shut: a press on the scrim, or Escape
 * @param {boolean}   [bare]      no reading column: `children` are drawn as they are in the scrolling column, with no
 *                                article, title or 760 measure (a docs home of cards); the rails stay around it
 * @param {boolean}   [ground]    the page stands on the Chassis's canvas ground, and its cards, fields and code blocks on the
 *                                rails' ground. On for `docs`, off for `article`; `false` when the app paints its own (Folio)
 * @param {ReactNode} [top]       a bar over the text and On this page (BrowserTopBar), which stays while the text scrolls; it ends
 *                                where a right rail of `aside` alone begins
 * @param {ReactNode} [crumbs]    over the title, drawn as given: a breadcrumb `<nav>` of links (fxr's docs head)
 * @param {ReactNode} [eyebrow]   the small label over the title (the book and chapter number, a section's name)
 * @param {ReactNode} title       the page's h1
 * @param {ReactNode} [lede]      one line under the title
 * @param {ReactNode} [meta]      under the lede: a date, languages
 * @param {string}    [source]    the document as markdown; or pass `children` to draw the text yourself
 * @param {Function}  [renderLink]  MarkdownBody's, for links that stay in the app
 * @param {Array}     [toc]       `[{ id, label }]`, the headings, listed beside the text as On this page: no line, no head, no ground of its own; fewer than 1 draws none
 * @param {'list'|'rail'} [tocMode]  `list` (default) beside the text; `rail` the tick rail at the page's edge
 * @param {ReactNode} [aside]     more under On this page (tags, related, a Copy page key); under 1024 it is in the opened
 *                                On this page bar, under the headings. With no `toc` it is a right rail of its own, the page's height
 * @param {{label, title, href, onClick}} [prev] · [next]  the foot's two links
 * @param {Function}  [linkComponent]  a router's Link for prev and next (given `to`); else an anchor
 * @param {Function}  [onHeading] (id) => void, a press on a heading in On this page; default scrolls it into view
 * @param {Object}    [scrollRef] · [articleRef]  refs onto the scrolling column and the article, for an app that reads them
 * @param {string}    [className]
 */
export default function ReaderPage({
  variant = 'docs', left, leftOpen, onLeftClose, bare = false, ground = variant !== 'article', top, crumbs, eyebrow, title, lede, meta, source, renderLink, children, toc = [], tocMode = 'list', aside,
  prev, next, linkComponent: LinkComponent, onHeading, scrollRef, articleRef, className = '', ...rest
}) {
  const go = onHeading ?? ((id) => document.getElementById(id)?.scrollIntoView({ block: 'start' }))
  const onNavigate = (e) => { e.preventDefault(); go(e.currentTarget.getAttribute('href').slice(1)) }
  const [bar, setBar] = useState(false)
  const close = useRef(onLeftClose)
  close.current = onLeftClose
  useEffect(() => {
    if (!leftOpen) return
    const f = (e) => e.key === 'Escape' && close.current?.()
    addEventListener('keydown', f)
    return () => removeEventListener('keydown', f)
  }, [leftOpen])
  const paint = ground ? 'bg-[color:var(--kol-ui-canvas)]' : ''
  const onPaint = ground ? '[--kol-codeblock-bg:var(--kol-surface-secondary)] [--kol-ui-field:var(--kol-surface-secondary)]' : ''
  const listed = tocMode === 'list' && toc.length > 0
  const foot = (p, end) => {
    const inner = (
      <>
        {!end && <IconLoader name="arrow-left" size={16} />}
        <span className={`flex min-w-0 flex-col gap-1 ${end ? 'items-end' : ''}`}>
          <span className="kol-md-eyebrow">{p.label}</span>
          <span className="kol-md-h3 truncate text-[color:var(--kol-surface-on-primary)] group-hover:underline">{p.title}</span>
        </span>
        {end && <IconLoader name="arrow-right" size={16} />}
      </>
    )
    const cls = `group flex min-w-0 items-center gap-3 no-underline ${end ? 'text-right' : ''}`
    return LinkComponent && p.href
      ? <LinkComponent to={p.href} onClick={p.onClick} className={cls}>{inner}</LinkComponent>
      : <a href={p.href} onClick={p.onClick} className={cls}>{inner}</a>
  }
  return (
    <div className={`kol-reader-page relative flex min-h-0 flex-1 mobile:flex-col ${paint} ${className}`.trim()} data-reader-page {...rest}>
      {leftOpen === undefined ? left : (
        <>
          {leftOpen && <button type="button" aria-label="Close" onClick={onLeftClose} className="kol-overlay-scrim absolute inset-0 z-20 lg:hidden" />}
          <div className={`flex max-lg:absolute max-lg:inset-y-0 max-lg:left-0 max-lg:z-30 ${leftOpen ? '' : 'max-lg:hidden'}`} data-reader-left>{left}</div>
        </>
      )}
      <div className="flex min-h-0 min-w-0 flex-1 flex-col mobile:flex-none">
      {top}
      <div className="flex min-h-0 flex-1 mobile:flex-none mobile:flex-col">
      <div ref={scrollRef} className={`min-h-0 min-w-0 flex-1 overflow-y-auto px-8 mobile:flex-none mobile:overflow-visible mobile:px-4 max-lg:[&_:is(h1,h2,h3)]:scroll-mt-16 ${paint} ${onPaint}`.trim()} data-reader-text>
        {listed && (
          <div className={`sticky top-0 z-10 -mx-8 border-b border-[color:var(--kol-ui-line)] ${paint || 'bg-[color:var(--kol-surface-primary)]'} px-6 py-2 mobile:-mx-4 mobile:px-2 lg:hidden`}>
            <NavRow icon="text-align-left" label="On this page" aria-expanded={bar} onClick={() => setBar(!bar)}
              trailing={<IconLoader name={bar ? 'chevron-down' : 'chevron-right'} size={16} />} />
            {bar && (
              <div className="flex max-h-[60vh] flex-col gap-1 overflow-y-auto px-2 pb-2">
                <DocsToc toc={toc} root="[data-reader-text]" onNavigate={(e) => { setBar(false); onNavigate(e) }} />
                {aside}
              </div>
            )}
          </div>
        )}
        {bare ? children : (
        <article ref={articleRef} data-markdown={variant} className="mx-auto flex w-full max-w-[760px] flex-col pb-16">
          <header className="flex flex-col pb-6 pt-8">
            {crumbs}
            {eyebrow && <p className="kol-md-eyebrow m-0 pb-3">{eyebrow}</p>}
            <h1 id="page-top" className="break-words">{title}</h1>
            {lede && <p className="kol-md-lede">{lede}</p>}
            {meta && <div className="pt-3">{meta}</div>}
          </header>
          {children ?? <MarkdownBody variant={variant} source={source} renderLink={renderLink} />}
          {(prev || next) && (
            <nav aria-label="Previous and next" className="mt-16 flex justify-between gap-6 border-t border-[color:var(--kol-ui-line)] pt-6">
              {prev ? foot(prev) : <span />}
              {next && foot(next, true)}
            </nav>
          )}
        </article>
        )}
      </div>
      {listed && (
        <aside aria-label="On this page" className="flex w-(--kol-rail-docked-w) shrink-0 flex-col gap-1 overflow-y-auto px-2 pb-3 max-lg:hidden" data-on-this-page>
          <p className="kol-ui-help px-2 pb-1 pt-8 text-oq-64">On this page</p>
          <DocsToc toc={toc} root="[data-reader-text]" onNavigate={onNavigate} />
          {aside}
        </aside>
      )}
      </div>
      </div>
      {aside && !listed && (
        <Rail mode="docked" side="right" aria-label="On this page" className="max-lg:hidden">
          <div className="flex flex-col gap-1 px-2 pb-3">{aside}</div>
        </Rail>
      )}
      {tocMode === 'rail' && toc.length > 0 && <DocsToc variant="rail" toc={toc} root="[data-reader-text]" onNavigate={onNavigate} className="max-xl:hidden" />}
    </div>
  )
}
