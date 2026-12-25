import { useEffect, useMemo, useRef, useState } from 'react'
import { Rail, SectionText, useMediaQuery } from '@kolkrabbi/kol-component'
import CatalogListing from './CatalogListing.jsx'
import { BrowseBar, BrowseControls } from './BrowseControls.jsx'
import { BrowserMenuContext } from './browserMenu.js'

let arriving = null

/**
 * CatalogFrame — The frame a file browser stands in. A rail beside the page.
 *
 * CatalogHome is drawn in it. Use it on its own for a page beside the same rail that is not a listing of files. Under 768
 * the page comes first and the rail opens from BrowserTopBar's Menu button; a tap on a row in it closes it and goes to the
 * top of the page.
 *
 * @param {ReactNode} [sidebar]     the rail
 * @param {boolean}   [home=false]  under 768 the rail stays in the column over the page, as on a home screen
 * @param {ReactNode} children      the page
 * @param {string}    [className]   extra classes
 */
export function CatalogFrame({ sidebar, home = false, children, className = '' }) {
  const phone = useMediaQuery('(max-width: 767px)')
  const railed = phone && !home && !!sidebar
  const [open, setOpen] = useState(false)
  const frame = useRef(null)
  const main = useRef(null)
  const menu = useMemo(() => (railed ? { open, onOpen: () => setOpen(true) } : null), [railed, open])
  useEffect(() => { if (!railed) setOpen(false) }, [railed])
  const met = useRef(null)
  const toTop = () => {
    frame.current.scrollTop = 0
    main.current.scrollTop = 0
    ;(railed ? main : frame).current.focus({ preventScroll: true })
  }
  useEffect(() => {
    if (!arriving || arriving.from === location.href || met.current === arriving) return
    met.current = arriving
    toTop()
  })
  const onTap = (e) => {
    const row = phone && !main.current?.contains(e.target) && e.target.closest?.('.kol-nav-row, [role="menuitem"]')
    if (!row) return
    const tap = arriving = { from: location.href }
    setTimeout(() => { if (arriving === tap) arriving = null }, 1000)
    setOpen(false)
    if (row.getAttribute('aria-current') === 'page') requestAnimationFrame(toTop)
  }
  return (
    <BrowserMenuContext.Provider value={menu}>
      <div ref={frame} tabIndex={phone && !railed ? -1 : undefined} className={`kol-catalog-page--browser flex h-full overflow-hidden max-md:flex-col max-md:overflow-y-auto max-md:outline-none ${className}`.trim()} data-browser onClickCapture={onTap}>
        {railed ? <Rail open={open} onClose={() => setOpen(false)} side="left">{sidebar}</Rail> : sidebar}
        <main ref={main} tabIndex={railed ? -1 : undefined} className={`flex min-w-0 flex-1 flex-col ${railed ? 'outline-none' : 'max-md:contents'}`} data-browser-main>{children}</main>
      </div>
    </BrowserMenuContext.Provider>
  )
}

/* taxonomy-ok: organism — a whole page: the file browser beside its rail, its head, and the listing with its selection */
/**
 * CatalogHome — An app's Home file browser. an app's Home, the file browser, from kol-fxr's `editor/pages/Home.jsx` (kol-ds-ui
 * plan-2026-12-09-fxr-forks-home 3.13): a `CatalogFrame` with the host's `sidebar` and `topBar`; then the head,
 * a list's 24 row (`listTop`: the `lead` at its left, the `filters` at its right) or the title row (`title`, the host's
 * `glyph`, or the `mark` in its 40 square with a `tag` after the name; `titleMenu`; the `filters` at the right); then the
 * listing, the `cards` on the grid (a `folder` card is a FolderCard) or the host's `list`.
 *
 * SEVERAL FILES: a press selects one, shift a range from the last pressed, cmd adds or takes
 * one away, a drag over the empty ground selects what it crosses (the band), a press on the ground clears. The page
 * draws the selection; the host holds it (`selected`, a Set of ids, and `onSelect(next)`), and a new `scope` (the
 * place on screen) forgets the range's start. A right-click on a file not selected selects it first. `draggable`: a card
 * or row drags the selection (or itself) as `dragType`; `onDropFolder(ids, folderId)`: a folder card takes it, lit while
 * it is over it. `onDelete(ids)`: Delete and Backspace hand the selection over, never while typing.
 *
 * @param {ReactNode} sidebar, topBar   the host's rail and top bar
 * @param {boolean}  listTop            the list's row in place of the title row
 * @param {ReactNode} [lead]            the list row's left (Trash's tabs)
 * @param {Object}   [controls]         the head's right as data, BrowseControls' `{ filters, sort, onView }` (the
 *                                      `view` is the page's); the list row is a BrowseBar
 * @param {ReactNode} [filters]         the head's right as nodes, after the `controls`; kept until kol-fxr hands `controls`
 * @param {ReactNode} [title]  [glyph]  [mark]  [tag]  [titleMenu]
 * @param {'grid'|'list'} view
 * @param {Array}    cards              ContentCard's `file`s (or FolderCard's `folder`s), on the grid
 * @param {Object}   [cardProps]        the cards' verbs (onOpen, onDownload, onStar, onSettings, onRemove, onMenu)
 * @param {Function} [list]             `(cardProps) => node`, the list view, given the verbs the page wraps
 * @param {string}   [gridClassName]
 * @param {Set}      selected           `onSelect(next)`, `scope`
 * @param {string}   [dragType]  [draggable]  [onDropFolder]  [onDelete]
 * @param {ReactNode} [children]        after the listing (the host's rail, menus, search)
 */
export default function CatalogHome({
  sidebar, topBar, listTop = false, lead, controls, filters, title, glyph, mark, tag, titleMenu,
  view = 'grid', cards = [], cardProps = {}, list, gridClassName,
  selected = new Set(), onSelect, scope, dragType, draggable = false, onDropFolder, onDelete, children,
}) {
  return (
    <CatalogFrame sidebar={sidebar}>
      {topBar}
      {listTop ? (
        <BrowseBar lead={lead} view={view} {...controls}>{filters}</BrowseBar>
      ) : (
        <SectionText pageHeader
          headline={mark ? <span className="flex items-center gap-3">{title}{tag}</span> : title}
          glyph={mark ? <span className="flex size-10 shrink-0 items-center justify-center rounded-[var(--kol-radius-4)] border border-ui-line bg-ui-field text-surface-on-primary" data-home-mark>{mark}</span> : glyph}
          menu={titleMenu}
          actions={controls || filters ? <>{controls && <BrowseControls view={view} {...controls} />}{filters}</> : undefined}
        />
      )}
      <CatalogListing view={view} cards={cards} cardProps={cardProps} list={list} gridClassName={gridClassName}
        selected={selected} onSelect={onSelect} scope={scope} dragType={dragType} draggable={draggable} onDropFolder={onDropFolder} onDelete={onDelete} />
      {children}
    </CatalogFrame>
  )
}
