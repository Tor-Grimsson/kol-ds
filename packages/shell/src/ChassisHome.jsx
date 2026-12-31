import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { PhoneWindowRail, SectionText, useMobile } from '@kolkrabbi/kol-component'
import CatalogListing from './CatalogListing.jsx'
import HomeListPhone from './HomeListPhone.jsx'
import MobilePlaces from './MobilePlaces.jsx'
import HomeSections from './HomeSections.jsx'
import { BrowseBar, BrowseControls } from './BrowseControls.jsx'
import { BrowserMenuContext, useBrowserMenu } from './browserMenu.js'

let arriving = null

const VIEW_KEY = 'kol-home-view'
const warned = new Set()
const warnOnce = (text) => { if (import.meta.env?.DEV && !warned.has(text)) { warned.add(text); console.warn(text) } }
const readView = (key, first) => { try { const kept = localStorage.getItem(`${VIEW_KEY}-${key}`); return kept === 'grid' || kept === 'list' ? kept : first } catch { return first } }
const writeView = (key, view) => { try { localStorage.setItem(`${VIEW_KEY}-${key}`, view) } catch { } }

/**
 * CatalogFrame: The frame a file browser stands in. A rail beside the page.
 *
 * ChassisHome is drawn in it. Use it on its own for a page beside the same rail that is not a listing of files. On mobile
 * the page stands alone and BrowserTopBar's Menu button opens its `places` from the foot (`MobilePlaces`); a tap on one closes it and goes to the
 * top of the page. The rail is the desktop's and is not drawn there.
 *
 * @param {ReactNode} [sidebar]     the desktop's rail
 * @param {Array}     [places]      the same places on mobile, as MobilePlaces' `places`; unset, no Menu button
 * @param {ReactNode} children      the page
 * @param {string}    [className]   extra classes
 */
export function CatalogFrame({ sidebar, places, children, className = '', ...rest }) {
  const phone = useMobile()
  const railed = phone && places?.length > 0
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
    const row = phone && !main.current?.contains(e.target) && e.target.closest?.('[data-mobile-places] button:not([aria-expanded]), .kol-nav-row, [role="menuitem"]')
    if (!row) return
    const tap = arriving = { from: location.href }
    setTimeout(() => { if (arriving === tap) arriving = null }, 1000)
    setTimeout(() => setOpen(false))
    if (row.getAttribute('aria-current') === 'page') requestAnimationFrame(toTop)
  }
  return (
    <BrowserMenuContext.Provider value={menu}>
      <div ref={frame} tabIndex={phone && !railed ? -1 : undefined} className={`kol-catalog-page--browser flex h-full overflow-hidden mobile:flex-col mobile:overflow-y-auto mobile:outline-none ${className}`.trim()} data-browser onClickCapture={onTap} {...rest}>
        {phone ? railed && open && createPortal(<PhoneWindowRail title="Menu" onClose={() => setOpen(false)} flush><MobilePlaces places={places} onPicked={() => setOpen(false)} /></PhoneWindowRail>, document.body) : sidebar}
        <main ref={main} tabIndex={railed ? -1 : undefined} className={`flex min-w-0 flex-1 flex-col ${railed ? 'outline-none' : 'mobile:contents'}`} data-browser-main>{children}</main>
      </div>
    </BrowserMenuContext.Provider>
  )
}

/* taxonomy-ok: organism, a whole page: the file browser beside its rail, its head, and the listing with its selection */
/**
 * ChassisHome: An app's Home file browser. an app's Home, the file browser, from kol-fxr's `editor/pages/Home.jsx` (kol-ds-ui
 * plan-2026-12-09-fxr-forks-home 3.13): a `CatalogFrame` with the host's `sidebar` and `topBar`; then the head,
 * a list's 24 row (the `lead` at its left, the `filters` at its right) where no `title` is passed, or the title row (`title`, the host's
 * `glyph`, or the `mark` in its 40 square with a `tag` after the name; `titleMenu`; the `filters` at the right); then the
 * listing, the `cards` as a list, or on the grid (a `folder` card is a FolderCard), or the host's `list`.
 *
 * TWO TOPS (HomeStartsAsRecentsList, 2026-12-31): a list over the files (Recents, Drafts, Trash) passes no `title`, its name
 * stands in the `topBar`; a folder passes its name as `title`. `listTop` said by the host wins over both.
 *
 * GRID OR LIST: handed `cards` alone, Home holds the view itself. It draws the switch in the head, `view` is the first
 * view, and the choice is kept in this browser (localStorage `kol-home-view-<viewKey>`). The list is a `FilesList` of
 * the same `cards` with the same verbs and selection. A host that hands `controls.onView` holds the view as before.
 * `switch={false}` is the app saying it wants one view. A host's own `list` with neither is a Home with one view: it
 * warns in dev and the chassis check counts it (`data-home-switch="missing"` on the frame; `on` and `off` the others).
 *
 * SEVERAL FILES: a press selects one, shift a range from the last pressed, cmd adds or takes
 * one away, a drag over the empty ground selects what it crosses (the band), a press on the ground clears. The page
 * draws the selection; the host holds it (`selected`, a Set of ids, and `onSelect(next)`), and a new `scope` (the
 * place on screen) forgets the range's start. A right-click on a file not selected selects it first. `draggable`: a card
 * or row drags the selection (or itself) as `dragType`; `onDropFolder(ids, folderId)`: a folder card takes it, lit while
 * it is over it. `onDelete(ids)`: Delete and Backspace hand the selection over, never while typing.
 *
 * ON MOBILE it is a list on its own: the large title (`title`, else `topBar`'s last crumb), each of `cards` as its
 * name over its date beside its glyph, `controls` behind one press, and the `places` behind Menu, each in a rail from the foot. It needs `cards`; a host that
 * passes `list` alone gets that node under the title.
 *
 * @param {ReactNode} sidebar          the host's rail
 * @param {ReactNode} topBar           the host's top bar
 * @param {Array}    [places]           the rail's places on mobile, as MobilePlaces' `places`
 * @param {boolean}  [listTop]          the list's row in place of the title row; unset, it stands where there is no `title`
 * @param {ReactNode} [lead]            the list row's left (Trash's tabs)
 * @param {Object}   [controls]         the head's right as data, BrowseControls' `{ filters, sort, onView }` (the
 *                                      `view` is the page's); the list row is a BrowseBar
 * @param {ReactNode} [filters]         the head's right as nodes, after the `controls`; kept until kol-fxr hands `controls`
 * @param {ReactNode} [title]          the name in the title row, a folder's
 * @param {ReactNode} [glyph]          before the title, in place of the folder
 * @param {ReactNode} [mark]           before the title in a 40 square, in place of the glyph
 * @param {ReactNode} [tag]            after the title, with a `mark`
 * @param {ReactNode} [titleMenu]      the title's menu
 * @param {'grid'|'list'} [view='list']  the view; the first view where Home holds it
 * @param {boolean}  [switch=true]      `false`: one view and no switch
 * @param {string}   [viewKey]          the name the choice is kept under; unset, the app's name from the `sidebar`'s `title`
 * @param {Array}    cards              ContentCard's `file`s (or FolderCard's `folder`s), on the grid. A card's `media` is
 *                                      its cover in place of `thumb`, and in a row the small picture; its `meta` is its
 *                                      line of text, and in a row a column. Its `foot` is a row of controls 24 high under
 *                                      them, on the grid alone; a press on one neither selects nor opens the card
 * @param {'cover'|'contain'} [fit='cover']  how the grid's covers fill their place; `contain` shows the whole picture
 * @param {string}   [coverRatio='16 / 9']  the shape of the covers' place on the grid, a CSS ratio
 * @param {Array}    [columns]          the rows' columns, as FilesList's; unset, name and modified, and `meta` where a card has one
 * @param {Object}   [cardProps]        the cards' verbs (onOpen, onDownload, onStar, onSettings, onRemove, onMenu)
 * @param {Function} [list]             `(cardProps) => node`, the list view of your own, given the verbs the page wraps
 * @param {string}   [gridClassName]
 * @param {Set}      [selected]         the picked files' ids
 * @param {Function} [onSelect]         `(next)`, the picked ids changed
 * @param {string}   [scope]            the place on screen; a new one forgets where a range began
 * @param {string}   [dragType]         the type dragged files carry
 * @param {boolean}  [draggable=false]  the files can be dragged
 * @param {Function} [onDropFolder]     `(ids, folderId)`, files were dropped on a folder card
 * @param {Function} [onDelete]         `(ids)`, Delete or Backspace was pressed
 * @param {Array}    [sections]         HomeSections' `sections`, above the head and its listing, which is then the last
 *                                      run; all of it scrolls as one page. Unset, Home is the listing alone
 * @param {ReactNode} [children]        after the listing (the host's rail, menus, search)
 */
export default function ChassisHome({
  sidebar, places, topBar, listTop, lead, controls, filters, title, glyph, mark, tag, titleMenu,
  view = 'list', switch: switched = true, viewKey, cards, columns, cardProps = {}, list, gridClassName, fit, coverRatio,
  selected = new Set(), onSelect, scope, dragType, draggable = false, onDropFolder, onDelete, sections, children,
}) {
  const phone = useMobile()
  const outer = useBrowserMenu()
  const hosted = !!controls?.onView
  const own = switched && !hosted && !list
  const missing = switched && !hosted && !!list
  const key = viewKey ?? (typeof sidebar?.props?.title === 'string' ? sidebar.props.title : 'home')
  const [held, setHeld] = useState(() => readView(key, view))
  if (missing && !phone) warnOnce('ChassisHome: a Home with one view. Hand `cards` with no `list` for the grid and list switch, or say switch={false}')
  if (phone) {
    const page = (menu) => <HomeListPhone topBar={topBar} menu={menu} lead={lead} controls={controls} filters={filters} title={title} titleMenu={titleMenu} cards={cards} cardProps={cardProps} list={list} scope={scope} sections={sections} />
    return (
      <CatalogFrame places={places}>
        <BrowserMenuContext.Consumer>{(own) => page(own ?? outer)}</BrowserMenuContext.Consumer>
        {children}
      </CatalogFrame>
    )
  }
  const shown = own ? held : view
  const bar = own ? { ...controls, onView: (next) => { setHeld(next); writeView(key, next) } } : controls
  const body = (
    <>
      {listTop ?? !title ? (
        <BrowseBar lead={lead} view={shown} {...bar}>{filters}</BrowseBar>
      ) : (
        <SectionText pageHeader
          headline={mark ? <span className="flex items-center gap-3">{title}{tag}</span> : title}
          glyph={mark ? <span className="flex size-10 shrink-0 items-center justify-center rounded-[var(--kol-radius-4)] border border-ui-line bg-ui-field text-surface-on-primary" data-home-mark>{mark}</span> : glyph}
          menu={titleMenu}
          actions={bar || filters ? <>{bar && <BrowseControls view={shown} {...bar} />}{filters}</> : undefined}
        />
      )}
      <CatalogListing view={shown} cards={cards} cardProps={cardProps} list={list ?? undefined} columns={columns} gridClassName={gridClassName} fit={fit} coverRatio={coverRatio}
        selected={selected} onSelect={onSelect} scope={scope} dragType={dragType} draggable={draggable} onDropFolder={onDropFolder} onDelete={onDelete} />
    </>
  )
  return (
    <CatalogFrame sidebar={sidebar} data-home-switch={own || hosted ? 'on' : missing ? 'missing' : 'off'}>
      {topBar}
      {sections?.length > 0 ? (
        <div className="min-h-0 flex-1 overflow-y-auto mobile:flex-none mobile:overflow-visible" data-home-page>
          <HomeSections sections={sections} />
          {body}
        </div>
      ) : body}
      {children}
    </CatalogFrame>
  )
}
