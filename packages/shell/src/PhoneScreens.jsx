import { useState } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { Avatar, Button, Divider, EmptyState, Input, MenuList, MenuPanel, MobileFileRow, MobileNotification, MobileSectionHeader, TabsRow } from '@kolkrabbi/kol-component'
import { menuRows } from './menuRows.js'
import MobileScreen from './MobileScreen.jsx'
import HomeSections from './HomeSections.jsx'
import { PhoneListRow, PhoneSection, PhoneWindowRail } from './PhoneScreen.jsx'
import PhonePage from './PhonePage.jsx'
import PhoneTopBar, { PhoneButton } from './PhoneTopBar.jsx'

/* taxonomy-ok: organism, whole phone screens, each a layout over the kit */

const GROUND = 'fixed inset-0 bg-surface-secondary font-[family-name:var(--kol-font-family-sans)] text-surface-on-primary'

function PhoneMenu({ open, onClose, label, title = false, groups = [], className = '', style }) {
  if (!open) return null
  const rows = groups.flatMap((g, i) => [...(i > 0 ? [{ divider: true }] : []), ...menuRows(g, onClose)])
  return (
    <>
      <button type="button" aria-label="Close" className="kol-phone-nav-scrim" onClick={onClose} />
      <MenuPanel role="menu" aria-label={label} className={`fixed z-50 ${className}`} style={{ width: 'max-content', minWidth: 250, maxWidth: 'calc(100vw - 32px)', ...style }} data-density="phone" data-menu-mobile>
        <MenuList beside={false} items={title ? [{ heading: title }, ...rows] : rows} />
      </MenuPanel>
    </>
  )
}

/**
 * HomePhone: Home on mobile. A PhonePage: the user button at the title's right, the app's sections, then the files newest
 * first as rows down the page (or "No files found"), each with a More button for the file's verbs, which a long press
 * opens too, and one Create button above the places bar with its menu.
 *
 * @param {Array}    files      `[{ id, name, cover, glyph, sub, starred, modified }]`
 * @param {Object}   [user]     `{ name, email, picture }`, signed in
 * @param {Function} onOpen     `(file)`
 * @param {Function} [onAvatar] the user button's press: Settings, or signed out the app's `WindowSignIn`; unset, no button
 * @param {Array}    createRows groups of `{ label, icon, run }` (Create's menu); none, no Create button
 * @param {Object}   [verbs]    `{ rename, duplicate, star, remove, folders(), placeOf(file), move(file, id), moveNew(file) }`
 * @param {Array}    [sections] HomeSections' `sections`, above Recents, which is then the last one; unset, the screen is Recents alone
 * @param {ReactNode} [title='Home'] the large title of a Home with sections
 */
export function HomePhone({ sections, title = 'Home', files = [], user, onOpen, onAvatar, createRows = [], verbs }) {
  const [menu, setMenu] = useState(null)
  const [createOpen, setCreateOpen] = useState(false)
  const close = () => setMenu(null)
  const initial = (user?.name || user?.email)?.[0]?.toUpperCase()
  const recents = [...files].sort((a, b) => (b.modified ?? 0) - (a.modified ?? 0))
  const f = menu?.file
  const sectioned = sections?.length > 0
  const ask = (x) => (r) => setMenu({ file: x, top: Math.min(r.bottom, window.innerHeight - 330) })
  const fileRows = f ? [[
    { label: 'Rename', icon: 'edit', onPress: () => verbs.rename(f) },
    { label: 'Duplicate', icon: 'copy', onPress: () => verbs.duplicate(f) },
    { label: 'Move to', icon: 'folder', sub: [
      ...verbs.folders().map((d) => ({ label: d.name, icon: 'folder', checked: verbs.placeOf(f) === d.id, onPress: () => verbs.move(f, d.id) })),
      { label: 'New folder…', onPress: () => verbs.moveNew(f) },
    ] },
    { label: f.starred ? 'Unstar' : 'Star', icon: 'star', onPress: () => verbs.star(f) },
    { label: 'Delete', icon: 'trash', onPress: () => verbs.remove(f) },
  ]] : []
  const list = recents.length
    ? (
      <div className="flex flex-col gap-4 px-(--kol-phone-margin)" data-recents-list>
        {recents.map((x) => (
          <div key={x.id} className="flex items-center gap-1">
            <span className="min-w-0 flex-1"><MobileFileRow data-file-id={x.id} src={x.cover} glyph={x.glyph} name={x.name} sub={x.sub} starred={x.starred} onClick={() => onOpen?.(x)} onLongPress={verbs && ask(x)} /></span>
            {verbs && <PhoneButton icon="more" label={`More for ${x.name}`} aria-haspopup="menu" className="-mr-3" onClick={(e) => ask(x)(e.currentTarget.getBoundingClientRect())} />}
          </div>
        ))}
      </div>
    )
    : <EmptyState size="phone-sm" icon="folder" title="No files found" description={['Could not find any files associated', 'with this project.']} className={`mx-auto w-fit ${sectioned ? 'mt-8' : 'mt-[20vh]'}`} />
  return (
    <div className={GROUND} data-mobile-screen data-screen="recents">
      <PhonePage bleed title={sectioned ? title : 'Recents'} end={onAvatar && (
        <button type="button" aria-label={user ? 'Settings' : 'Log in'} onClick={onAvatar} className="flex size-11 items-center justify-end outline-none" data-avatar>
          {user ? <Avatar size="xs" initial={initial} src={user.picture ?? undefined} /> : <IconLoader name="user" size={20} />}
        </button>
      )}>
        {sectioned && <HomeSections sections={sections} phone />}
        {sectioned ? <PhoneSection title="Recents">{list}</PhoneSection> : list}
        {createRows.length > 0 && <Button variant="secondary" iconOnly="plus" iconSize={20} aria-label="Create" aria-haspopup="menu" className="fixed! right-(--kol-phone-margin) bottom-[calc(max(21px,var(--kol-safe-bottom))+78px)] z-30 [--kol-btn-layer:100%]" onClick={() => setCreateOpen((o) => !o)} />}
      </PhonePage>
      <PhoneMenu open={createOpen} onClose={() => setCreateOpen(false)} label="Create" className="right-4 bottom-[calc(max(21px,var(--kol-safe-bottom))+130px)]"
        groups={createRows.map((g) => g.map((r) => ({ label: r.label, icon: r.icon, onPress: r.run })))} />
      <PhoneMenu open={!!f} onClose={close} label="File" className="right-4" style={{ top: menu?.top }} groups={fileRows} />
    </div>
  )
}

/**
 * ScreenActivity: The Activity tab. kol-fxr's ScreenActivity (plan 63 5.1, frame 3148): the title, the filter (All,
 * Unread), the rule, then a MobileNotification a notification.
 *
 * @param {Array} [notifications]  `[{ id, initial, picture, who, when, what, unread }]`
 */
export function ScreenActivity({ notifications = [] }) {
  const [filter, setFilter] = useState('All')
  const shown = notifications.filter((n) => filter === 'All' || n.unread)
  return (
    <div className={GROUND} data-mobile-screen data-screen="activity">
      <PhonePage bleed title="Activity">
        <div className="px-(--kol-phone-margin) pb-2"><TabsRow variant="text" tabs={['All', 'Unread'].map((v) => ({ value: v, label: v }))} value={filter} onChange={setFilter} className="gap-4" /></div>
        <Divider ink="oq" opacity="24" />
        <div className="flex flex-col gap-4 px-(--kol-phone-margin) pt-4" data-activity-list>
          {shown.map((n) => <MobileNotification key={n.id} {...n} />)}
        </div>
      </PhonePage>
    </div>
  )
}

/**
 * ScreenMirror: The Mirror tab. kol-fxr's ScreenMirror (plan 63 5.2, frame 3149): the title and the empty state,
 * centred on the screen.
 */
export function ScreenMirror() {
  return (
    <div className={GROUND} data-mobile-screen data-screen="mirror">
      <PhonePage title="Mirror">
        <EmptyState size="phone" icon="cursor-click" iconSize={61} title="Select a frame or component" description={['Click a top-level frame or component on', 'computer to get started.']} className="mx-auto mt-[24vh]" />
      </PhonePage>
    </div>
  )
}

/**
 * ScreenSearch: The Search tab. kol-fxr's ScreenSearch (plan 63 4.1, frame 3152): the field, then Drafts and Starred as
 * sideways rows of cards and Your folders as rows with their stars. Typing lists the files and folders whose names hold
 * the words, in place of the groups; a group's title opens it as a list (its large title its name), as does a folder's row.
 *
 * @param {Array}    files       `[{ id, name, cover, glyph, sub, starred, place, modified }]` (`place` the folder id, or 'drafts')
 * @param {Array}    folders     `[{ id, name, starred }]`
 * @param {Array}    starredIds  the starred, in order (folders and files)
 * @param {Function} onOpen      `(file)`
 * @param {Object}   [start]     a place to open on, `{ id, name }`
 * @param {Function} [listFor]   `(place) => rows | undefined`, an app's own place (fxr's Designs)
 */
export function ScreenSearch({ files = [], folders = [], starredIds = [], onOpen, start = null, listFor }) {
  const [q, setQ] = useState('')
  const [place, setPlace] = useState(start)
  const byName = (n) => n.toLowerCase().includes(q.trim().toLowerCase())
  const drafts = files.filter((f) => f.place === 'drafts').sort((a, b) => (b.modified ?? 0) - (a.modified ?? 0))
  const starred = starredIds.map((id) => folders.find((d) => d.id === id) ?? files.find((f) => f.id === id)).filter(Boolean)
  const fileRow = (f) => <MobileFileRow key={f.id} data-file-id={f.id} src={f.cover} glyph={f.glyph} name={f.name} sub={f.sub} starred={f.starred} onClick={() => onOpen?.(f)} />
  const folderRow = (d) => <MobileFileRow key={d.id} data-folder-id={d.id} folder name={`↳  ${d.name}`} starred={d.starred} onClick={() => { setQ(''); setPlace({ id: d.id, name: d.name }) }} />
  const isFolder = (x) => folders.some((d) => d.id === x.id)
  const row = (x) => (isFolder(x) ? folderRow(x) : fileRow(x))
  const card = (x, sub) => <MobileFileRow variant="card" key={x.id} folder={isFolder(x)} src={x.cover} glyph={x.glyph} name={x.name} sub={sub && !isFolder(x) ? x.sub : undefined} onClick={() => (isFolder(x) ? setPlace({ id: x.id, name: x.name }) : onOpen?.(x))} />

  if (place) {
    const list = listFor?.(place) ?? (place.id === 'drafts' ? drafts : place.id === 'starred' ? starred : place.id === 'folders' ? folders : files.filter((f) => f.place === place.id))
    return (
      <div className={GROUND} data-mobile-screen data-screen="search">
        <PhonePage title={place.name}><div className="flex flex-col gap-4" data-search-list>{list.map(row)}</div></PhonePage>
      </div>
    )
  }
  const hits = q.trim() ? [...folders.filter((d) => byName(d.name)), ...files.filter((f) => byName(f.name))] : null
  const strip = 'flex gap-3 overflow-x-auto px-(--kol-phone-margin) [scrollbar-width:none]'
  return (
    <div className={GROUND} data-mobile-screen data-screen="search">
      <PhonePage bleed title="Search">
        <div className="px-(--kol-phone-margin)"><Input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Find files or folders" aria-label="Find files or folders" /></div>
        {hits
          ? <div className="mt-6 flex flex-col gap-4 px-(--kol-phone-margin)" data-search-hits>{hits.map(row)}</div>
          : (
            <>
              <div className="mt-6 px-(--kol-phone-margin)"><MobileSectionHeader onClick={() => setPlace({ id: 'drafts', name: 'Drafts' })}>Drafts</MobileSectionHeader></div>
              <div className={`mt-4 ${strip}`} data-group="drafts">{drafts.map((f) => card(f, false))}</div>
              <div className="mt-8 px-(--kol-phone-margin)"><MobileSectionHeader onClick={() => setPlace({ id: 'starred', name: 'Starred' })}>Starred</MobileSectionHeader></div>
              <div className={`mt-4 ${strip}`} data-group="starred">{starred.map((x) => card(x, true))}</div>
              <div className="mt-8 px-(--kol-phone-margin)"><MobileSectionHeader>Your folders</MobileSectionHeader></div>
              <div className="mt-4 flex flex-col gap-4 px-(--kol-phone-margin)" data-group="folders">{folders.map(folderRow)}</div>
            </>
          )}
      </PhonePage>
    </div>
  )
}

const ROW_TONE = { text: 'text-surface-on-primary', muted: 'text-oq-64', error: 'text-ui-error' }
export function MobileSettingsRow({ label, tone = 'text', children }) {
  return (
    <div className="flex min-h-[45px] w-full items-center justify-between gap-4 border-b border-(--kol-ui-line) last:border-b-0" data-settings-row>
      <span className={`min-w-0 truncate text-(length:--kol-phone-text-1) leading-(--kol-phone-text-1-lh) [font-weight:var(--kol-phone-weight)] ${ROW_TONE[tone]}`}>{label}</span>
      <span className="flex shrink-0 items-center justify-end">{children}</span>
    </div>
  )
}

/**
 * ScreenFile: A file opened on mobile, to look at. The open page (`canvas`, the app's renderer) under a PhoneTopBar: Back,
 * the file's name over its page's, and More. A press on the name lists the pages in the rail; Device view is More's last row.
 *
 * @param {ReactNode} canvas     the page, drawn by the app
 * @param {string}   name
 * @param {string}   [page]      the open page's name
 * @param {Array}    pages       `[{ id, name }]`
 * @param {string}   pageId
 * @param {Function} onPage      `(id)`
 * @param {Function} onBack
 * @param {Function} [onDevice]  More's Device view; unset, no such row
 * @param {Array}    more        More's rows, groups of `{ label, icon, run }`
 */
export function ScreenFile({ canvas, name, page, pages = [], pageId, onPage, onBack, onDevice, more = [] }) {
  const [picker, setPicker] = useState(false)
  return (
    <MobileScreen ground data-screen="file">
      {canvas}
      <PhoneTopBar title={name} sub={page} onBack={onBack} onName={pages.length ? () => setPicker(true) : undefined} nameLabel="Pages"
        more={onDevice ? [...more, [{ label: 'Device view', icon: 'mobile', run: onDevice }]] : more} />
      {picker && (
        <PhoneWindowRail title="Pages" onClose={() => setPicker(false)} flush>
          {pages.map((p) => <PhoneListRow key={p.id} label={p.name} lit={p.id === pageId} onClick={() => { setPicker(false); onPage?.(p.id) }} />)}
        </PhoneWindowRail>
      )}
    </MobileScreen>
  )
}
