import { useEffect, useRef, useState } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { Avatar, Button, ButtonBase, ButtonGroup, Divider, EmptyState, Input, LabeledControl, MenuList, MenuPanel, MobileAnnouncementCard, MobileFileRow, MobileLargeTitle, MobileNotification, MobileSectionHeader, MobileTitlePill, OptionRow, Rail, TabsRow } from '@kolkrabbi/kol-component'
import { menuRows } from './menuRows.js'
import MobileScreen, { MobileNavBar } from './MobileScreen.jsx'
import { PhoneListRow, PhoneWindowRail } from './PhoneScreen.jsx'

/* taxonomy-ok: organism, whole phone screens, each a layout over the kit */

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
 * HomePhone: Recents on a phone. kol-fxr's HomePhone's Recents (plan 63 W3): the avatar top right (Settings, or Log in
 * signed out), the large title, the files newest first as MobileFileRow (or "No files found"), the Got it card over the
 * screen while `card`, the round Create button above the tab bar and its menu, and a row's long press: the file's verbs.
 *
 * @param {Array}    files      `[{ id, name, cover, glyph, sub, starred, modified }]`
 * @param {Object}   [user]     `{ name, email, picture }`, signed in
 * @param {Function} onOpen     `(file)`
 * @param {Function} onAvatar
 * @param {Array}    createRows groups of `{ label, icon, run }` (Create's menu)
 * @param {Object}   verbs      `{ rename, duplicate, star, remove, folders(), placeOf(file), move(file, id), moveNew(file) }`
 * @param {Object}   [card]     the Got it card, `{ title, line, action }`, shown while given; `onGotIt` dismisses it
 */
export function HomePhone({ files = [], user, onOpen, onAvatar, createRows = [], verbs, card, onGotIt }) {
  const [menu, setMenu] = useState(null)
  const [createOpen, setCreateOpen] = useState(false)
  const close = () => setMenu(null)
  const initial = (user?.name || user?.email)?.[0]?.toUpperCase()
  const recents = [...files].sort((a, b) => (b.modified ?? 0) - (a.modified ?? 0))
  const f = menu?.file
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
  return (
    <MobileScreen ground={!!card} data-screen="recents">
      <div className="absolute inset-0 overflow-y-auto overscroll-contain pb-[104px]" data-mobile-scroll>
        <div className="relative h-[122px] shrink-0">
          <button type="button" aria-label={user ? 'Settings' : 'Log in'} onClick={onAvatar} className="absolute -top-[6px] right-[22px] flex size-11 items-center justify-center outline-none" data-avatar>
            {user ? <Avatar size="xs" initial={initial} src={user?.picture ?? undefined} /> : <span className="text-surface-on-primary"><IconLoader name="user" size={20} /></span>}
          </button>
          <MobileLargeTitle muted={!!card} className="absolute top-[58px] left-[22px]">Recents</MobileLargeTitle>
        </div>
        {!card && (recents.length
          ? (
            <div className="flex flex-col gap-[17px] px-4" data-recents-list>
              {recents.map((x) => (
                <MobileFileRow key={x.id} data-file-id={x.id} src={x.cover} glyph={x.glyph} name={x.name} sub={x.sub} starred={x.starred}
                  onClick={() => onOpen?.(x)} onLongPress={verbs ? (r) => setMenu({ file: x, top: Math.min(r.bottom, window.innerHeight - 330) }) : undefined} />
              ))}
            </div>
          )
          : <EmptyState size="phone-sm" icon="folder" title="No files found" description={['Could not find any files associated', 'with this project.']} className="mx-auto mt-[218px] w-fit" />)}
      </div>
      {card && (
        <MobileAnnouncementCard className="absolute top-[166px] left-[42px]" title={card.title} line={card.line} action={card.action} onAction={onGotIt} />
      )}
      <Button iconOnly="plus" iconSize={20} radius="full" aria-label="Create" className="fixed right-5 bottom-[103px] z-30 size-11 border border-(--kol-fg-08) bg-(--kol-oq-24) text-surface-on-primary" onClick={() => setCreateOpen(true)} />
      <PhoneMenu open={createOpen} onClose={() => setCreateOpen(false)} label="Create" className="right-5 bottom-[155px]"
        groups={createRows.map((g) => g.map((r) => ({ label: r.label, icon: r.icon, onPress: r.run })))} />
      <PhoneMenu open={!!f} onClose={close} label="File" className="right-4" style={{ top: menu?.top }} groups={fileRows} />
    </MobileScreen>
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
    <MobileScreen data-screen="activity">
      <MobileLargeTitle className="absolute top-[58px] left-[22px]">Activity</MobileLargeTitle>
      <div className="absolute top-[121px] left-4"><TabsRow variant="text" tabs={['All', 'Unread'].map((v) => ({ value: v, label: v }))} value={filter} onChange={setFilter} className="gap-4" /></div>
      <Divider ink="oq" opacity="24" className="absolute top-[154px] left-0 w-full" />
      <div className="absolute inset-x-4 top-[171px] flex flex-col gap-4" data-activity-list>
        {shown.map((n) => <MobileNotification key={n.id} {...n} />)}
      </div>
    </MobileScreen>
  )
}

/**
 * ScreenMirror: The Mirror tab. kol-fxr's ScreenMirror (plan 63 5.2, frame 3149): the title and the empty state, 382 down
 * the body, centred on the screen.
 */
export function ScreenMirror() {
  return (
    <MobileScreen data-screen="mirror">
      <MobileLargeTitle className="absolute top-[58px] left-[22px]">Mirror</MobileLargeTitle>
      <EmptyState size="phone" icon="cursor-click" iconSize={61} title="Select a frame or component" description={['Click a top-level frame or component on', 'computer to get started.']}
        className="absolute top-[382px] left-1/2 -translate-x-1/2" />
    </MobileScreen>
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
      <MobileScreen data-screen="search">
        <div className="absolute inset-0 overflow-y-auto pt-[58px] pb-[104px]">
          <MobileLargeTitle className="ml-[22px]">{place.name}</MobileLargeTitle>
          <div className="mt-[23px] flex flex-col gap-[17px] px-4" data-search-list>{list.map(row)}</div>
        </div>
      </MobileScreen>
    )
  }
  const hits = q.trim() ? [...folders.filter((d) => byName(d.name)), ...files.filter((f) => byName(f.name))] : null
  return (
    <MobileScreen data-screen="search">
      <div className="absolute inset-0 overflow-y-auto pt-[58px] pb-[104px]" data-mobile-scroll>
        <MobileLargeTitle className="ml-[22px]">Search</MobileLargeTitle>
        <div className="mx-5 mt-[7px]"><Input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Find files or folders" aria-label="Find files or folders" /></div>
        {hits
          ? <div className="mt-[21px] flex flex-col gap-[17px] px-4" data-search-hits>{hits.map(row)}</div>
          : (
            <>
              <div className="mt-[21px] pl-[17px]"><MobileSectionHeader onClick={() => setPlace({ id: 'drafts', name: 'Drafts' })}>Drafts</MobileSectionHeader></div>
              <div className="mt-[15px] flex gap-3 overflow-x-auto px-[17px] [scrollbar-width:none]" data-group="drafts">{drafts.map((f) => card(f, false))}</div>
              <div className="mt-[42px] pl-[17px]"><MobileSectionHeader onClick={() => setPlace({ id: 'starred', name: 'Starred' })}>Starred</MobileSectionHeader></div>
              <div className="mt-[14px] flex gap-3 overflow-x-auto px-[17px] [scrollbar-width:none]" data-group="starred">{starred.map((x) => card(x, true))}</div>
              <div className="mt-6 pl-[17px]"><MobileSectionHeader>Your folders</MobileSectionHeader></div>
              <div className="mt-[29px] flex flex-col gap-[17px] px-4" data-group="folders">{folders.map(folderRow)}</div>
            </>
          )}
      </div>
    </MobileScreen>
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
 * ScreenSettings: Settings on a phone. kol-fxr's ScreenSettings (plan 63 6.1, frame 3150): a full screen over the tab bar:
 * MobileNavBar (Settings, Done), the account (OptionRow, or Not signed in), then the app's sections in its order, each a
 * caption in capitals over its rows (MobileSettingsRow, the control at the right), then the account's rows, signed
 * in only. Controls on a phone are KOL's at the finger's size: `Switch size="touch"`, `MenuDropdown`.
 *
 * @param {Object|false} [account]   `{ name, email, avatar }`; `false`, the app has no accounts and the row is not drawn
 * @param {Array}    sections        `[[title, [row, …]], …]`; a row is `[label, control]` (the control at the right), or `{ label, choice: { value, options, onChange } }`, a choice: its value at the right, a press opens the list
 * @param {ReactNode} [accountRows]  the account's rows (MobileSettingsRow), signed in
 * @param {Function} onClose         Done
 * @param {Function} [onProfile]     the account row's press (fxr: to the account's rows, or sign in)
 * @param {boolean}  [toAccount]     open scrolled to the account's rows (fxr's `tab` 'invites')
 */
export function ScreenSettings({ account, sections = [], accountRows, onClose, onProfile, toAccount = false }) {
  const accountRef = useRef(null)
  const [picking, setPicking] = useState(null)
  const optionsOf = (choice) => choice.options.map((o) => (typeof o === 'object' ? o : { value: o, label: String(o) }))
  const row = (r) => {
    if (Array.isArray(r)) return <MobileSettingsRow key={r[0]} label={r[0]}>{r[1]}</MobileSettingsRow>
    const now = optionsOf(r.choice).find((o) => String(o.value) === String(r.choice.value))
    return (
      <button key={r.label} type="button" className="w-full text-left outline-none active:opacity-70" data-settings-choice onClick={() => setPicking(r)}>
        <MobileSettingsRow label={r.label}>
          <span className="flex items-center gap-1 text-(length:--kol-phone-text-1) leading-(--kol-phone-text-1-lh) [font-weight:var(--kol-phone-weight)] text-oq-64">{now?.label ?? r.choice.value}<IconLoader name="chevron-right" size={14} /></span>
        </MobileSettingsRow>
      </button>
    )
  }
  const caption = 'text-(length:--kol-phone-text-2) leading-(--kol-phone-text-2-lh) [font-weight:var(--kol-phone-weight-strong)] text-oq-64 uppercase'
  useEffect(() => { if (toAccount) accountRef.current?.scrollIntoView() }, [toAccount])
  const initial = (account?.name || account?.email)?.[0]?.toUpperCase()
  return (
    <MobileScreen className="z-50" data-screen="settings" data-density="phone">
      <div className="absolute inset-0 flex flex-col">
        <div className="mt-px shrink-0"><MobileNavBar title="Settings" onDone={onClose} /></div>
        <div className="min-h-0 flex-1 overflow-y-auto pb-8" data-mobile-scroll>
          {account !== false && <div className="mt-[27px] px-(--kol-phone-margin)">
            <OptionRow as="button" height={44} type="text-(length:--kol-phone-text-1) leading-(--kol-phone-text-1-lh) [font-weight:var(--kol-phone-weight)] text-surface-on-primary" onClick={() => onProfile?.(accountRef.current)}
              leading={initial || account?.avatar ? <Avatar size="xs" initial={initial} src={account?.avatar ?? undefined} /> : <IconLoader name="user" size={20} />}
              label={account ? account.name || account.email : 'Not signed in'} description={account?.email}
              trailing={<IconLoader name="chevron-right" size={14} />} />
          </div>}
          {sections.map(([title, rows]) => (
            <section key={title} className="mt-6 flex flex-col gap-1 px-(--kol-phone-margin)" data-settings-section={title}>
              <span className={caption} data-settings-caption>{title}</span>
              <div className="flex flex-col">{rows.map(row)}</div>
            </section>
          ))}
          {account && accountRows && (
            <section ref={accountRef} className="mt-6 flex flex-col gap-1 px-(--kol-phone-margin)" data-settings-section="Account">
              <span className={caption} data-settings-caption>Account</span>
              <div className="flex flex-col gap-2">{accountRows}</div>
            </section>
          )}
        </div>
      </div>
      {picking && (
        <PhoneWindowRail title={picking.label} onClose={() => setPicking(null)} flush>
          {optionsOf(picking.choice).map((o) => <PhoneListRow key={o.value} label={o.label} lit={String(o.value) === String(picking.choice.value)} onClick={() => { picking.choice.onChange(o.value); setPicking(null) }} />)}
        </PhoneWindowRail>
      )}
    </MobileScreen>
  )
}

/**
 * ScreenLogIn: Log in on a phone. kol-fxr's ScreenLogIn (plan 63 6.2, frame 3143): the round button top right (back),
 * the picture box (312 by 330, radius 12), the caption (20 / 24, centred, a line an entry), the filled button (sign in),
 * the plain one (sign up) and the link. Over the tab bar.
 *
 * @param {Function} onClose
 * @param {Function} onSignIn
 * @param {Function} onSignUp
 * @param {Function} [onRequest]  (fxr: sign up's own)
 * @param {string}   [picture]  the app's mark
 * @param {ReactNode[]} lines   the app's own description, a line an entry
 */
export function ScreenLogIn({ onClose, picture, lines = [], onSignIn, onSignUp, onRequest = onSignUp, signIn = 'Sign in', signUp = 'Sign up', request = 'Request an invite' }) {
  const words = 'whitespace-nowrap'
  return (
    <MobileScreen className="z-50" data-screen="log-in">
      <Button iconOnly="globe" iconSize={26} radius="full" aria-label="Close" className="absolute top-[9px] right-[11px] size-11 bg-(--kol-oq-64) text-surface-on-primary" onClick={onClose} />
      <div className="absolute top-[92px] left-1/2 h-[330px] w-[312px] -translate-x-1/2 overflow-hidden rounded-[var(--kol-radius-12)] bg-(--kol-oq-08)" data-mobile-illustration>
        {picture && <img alt="" src={picture} className="absolute inset-0 size-full object-cover" />}
      </div>
      <p className="absolute top-[446px] left-1/2 m-0 -translate-x-1/2 text-center text-[20px] leading-[24px] whitespace-nowrap text-surface-on-primary" data-mobile-caption>{lines.map((l, i) => <span key={i} className="block">{l}</span>)}</p>
      <Button size="md" className={`absolute top-[584px] bg-surface-on-primary text-surface-primary left-1/2 h-11 w-[350px] -translate-x-1/2 rounded-[var(--kol-radius-6)] ${words}`} onClick={onSignIn}>{signIn}</Button>
      <ButtonBase hover={false} className={`absolute top-[644.5px] left-1/2 h-11 w-[350px] -translate-x-1/2 text-surface-on-primary ${words}`} onClick={onSignUp}>{signUp}</ButtonBase>
      <ButtonBase hover={false} className={`absolute top-[696.5px] left-1/2 h-11 -translate-x-1/2 text-(--kol-palette-teal) ${words}`} onClick={onRequest} data-log-in-help>{request}</ButtonBase>
    </MobileScreen>
  )
}

/**
 * ScreenFile: A design opened on a phone. kol-fxr's ScreenFile (plan 63 W7, frames 3154 to 3157): the open page (`canvas`,
 * the app's renderer) under the drawn controls: Back, the title pill (the file's name over the page's; it opens the page
 * picker), the Comments button (the bottom Rail of comments) and the More button (its menu), the round Device button bottom right.
 *
 * @param {ReactNode} canvas     the page, drawn by the app
 * @param {ReactNode} name
 * @param {ReactNode} [page]
 * @param {Array}    pages       `[{ id, name }]`
 * @param {string} pageId
 * @param {Function} onPage `(id)`
 * @param {Function} onBack
 * @param {Function} onDevice
 * @param {Array}    more        More's rows, groups of `{ label, icon, run }`
 * @param {ReactNode} [comments] the comments rail's body (fxr keeps none: the empty state as drawn)
 */
export function ScreenFile({ canvas, name, page, pages = [], pageId, onPage, onBack, onDevice, more = [], comments }) {
  const [menu, setMenu] = useState(false)
  const [picker, setPicker] = useState(false)
  const [talk, setTalk] = useState(false)
  const pill = 'size-11 bg-(--kol-oq-16) text-surface-on-primary'
  return (
    <MobileScreen ground data-screen="file">
      {canvas}
      <Button iconOnly="chevron-left" iconSize={24} radius="full" aria-label="Back" className={`absolute top-[3px] left-5 ${pill}`} onClick={onBack} />
      <div className="absolute top-[3px] left-[77px]"><MobileTitlePill name={name} page={page} onClick={() => setPicker(true)} /></div>
      <div className="absolute top-[3px] right-5">
        <ButtonGroup wrap>
          <Button iconOnly="message" iconSize={24} radius="full" aria-label="Comments" className={pill} onClick={() => setTalk(true)} />
          <Button iconOnly="more" iconSize={24} radius="full" aria-label="More" aria-haspopup="menu" className={pill} onClick={() => setMenu(true)} />
        </ButtonGroup>
      </div>
      <Button iconOnly="mobile" iconSize={32} radius="full" aria-label="Device" className={`absolute top-[787px] left-[356px] ${pill}`} onClick={onDevice} />
      <PhoneMenu open={menu} onClose={() => setMenu(false)} label="More" className="top-[50px] right-[15px]"
        groups={more.map((g) => g.map((r) => ({ label: r.label, icon: r.icon, onPress: r.run })))} />
      <PhoneMenu open={picker} onClose={() => setPicker(false)} label="Pages" className="top-[50px] left-[76px] w-[250px]"
        title={name}
        groups={[pages.map((p) => ({ label: p.name, checked: p.id === pageId, onPress: () => onPage?.(p.id) }))]} />
      <Rail side="bottom" grabber open={talk} onClose={() => setTalk(false)} header="Comments" height="calc(100% - 118px)" edge={false} shadow={false}>
        {comments ?? <EmptyState size="phone" title="No comments in this page" description={['Give feedback, ask a question, or just', 'leave a note of appreciation. Tap and', 'hold anywhere in the file to leave a', 'comment.']} className="mt-[270px]" />}
      </Rail>
    </MobileScreen>
  )
}
