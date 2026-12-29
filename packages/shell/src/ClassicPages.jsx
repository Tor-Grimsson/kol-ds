import { useEffect, useMemo, useState } from 'react'
import ClassicFrame from './ClassicFrame.jsx'
import HubHome from './HubHome.jsx'
import HubLanding from './HubLanding.jsx'
import HubSettings from './HubSettings.jsx'
import HubSettingsRail, { hubThemeToggle } from './HubSettingsRail.jsx'
import HubDev from './HubDev.jsx'
import { warnJsx } from './warnJsx.js'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { Avatar, CommandOverlay, MediaLibrary, ModalProvider, RAIL_PRESETS, ShortcutsOverlay, railShortcuts, shortcutInScope, useModal } from '@kolkrabbi/kol-component'

/* taxonomy-ok: organism, nests ClassicFrame / HubHome / HubLanding / HubSettings / HubSettingsRail / HubDev (relative) + kol-component's CommandOverlay */

/**
 * ClassicPages: `AppClassic step="pages"`. An app's shell and hub in one. Shell + Hub in one call; the app passes its Tool as children (the app anatomy,
 * `docs/documentation/04-compositions/16-app-anatomy.md`, 2026-09-26).
 *
 * monitor, mirror and fxr each assembled this by hand: the same ClassicFrame props, the same
 * Home on CatalogPage, the same Settings on SettingsScaffold, a local ⌥-digit handler
 * apiece and a local shortcuts-sheet key, so their small things drifted. The Hub is
 * those decisions made once. An app describes itself and supplies its tool.
 *
 * ROUTES: `homePath` (default `/`) is Home, `settingsPath` is Settings, every other path renders
 * `children`: the tool. A tool that should be what LOADS moves Home off `/` (media-hub, user
 * 2026-09-26: "the point of this is not to bury media, the column browser is what we want loaded"):
 * `homePath="/library"`, a rail row for it, and the mark still goes to `/`: the tool.
 * Router-agnostic like ClassicFrame: pass `currentPath` + `onNavigate`, and your router's element
 * (`<Outlet/>`) as children.
 *
 * KEYS: `,` toggles Settings · `S` toggles the shortcuts sheet · `⇧S` the shortcuts rail · `\` expands ↔ collapses the rail · `⇧\` hides ↔ shows it (ClassicFrame's `railKeys`, listed in the keymap as Rail) ·
 * ⌥1…9 walks the rail top to bottom, mark first, Settings last · ⌘K / Ctrl+K the search modal. None fire while typing.
 *
 * ⌘K IS ONE MODAL (user 2026-10-23, HubHomeContract's review: *"no search command k"*; one modal, not two): the
 * `CommandOverlay` in search mode over Files (Home's `files`, Enter opens one through `home.onOpen`), Pages (the
 * mark, the rail rows, the pinned rows; Enter navigates) and Shortcuts (this page's keymap as folds, read-only).
 * `S` opens the same overlay in shortcuts mode, every section expanded.
 *
 * MEDIA AND SIGN IN ARE THE HUB'S ROWS (user 2026-10-23: *"they all have media and sign in … its about unification
 * and simplification"*): fxr, mirror and monitor each hand-wired both through `shell.bottomItems`. `media` and
 * `signIn` pin them at the rail's foot (Media, Sign in, Settings) as sentinels, never routes: Media opens the DS
 * picker over the consumer's client, Sign in asks for the password in the DS dialog and hands it to the consumer. `shell.bottomItems` still replaces
 * the whole foot, as it always did.
 *
 * @param {'light'|'dark'} defaultTheme  THE APP'S DEFAULT THEME (AppHubDefaultTheme, kol-mirror 2026-10-24: *"make this repo dark mode
 *                              default"*): reset and the toggle's system choice land on it instead of the OS (kol-framework ≥0.55.0
 *                              reads `data-theme-default`, which the Hub stamps). `app.defaultTheme` says the same. Omit it and
 *                              nothing changes
 * @param {Object}   app        `{ name, subtitle, logomark (svg url), about (string | paragraphs), links [{label,url}], docs [{ label, paragraphs }] }`:
 *                              `docs` is the rail's Docs tab, an app's explanatory prose as data (SettingsRailDocsTab, 2026-10-24)
 * @param {Array}    items      the tool's rail rows `{ icon, path, label }`: Home is the mark, Settings is pinned
 * @param {Array}    groups     `[{ label, items, content }]`: labelled groups after `items` in the rail (ClassicFrame's); their rows are in the phone bar and the search too
 * @param {Object}   account    `{ name, detail, src, initial, items }`: the account and its menu at the rail's foot (ClassicFrame's), for an app that does not use `signIn`
 * @param {boolean}  [defaultOpen=false]  the rail is open on the first visit
 * @param {string}   currentPath · {Function} onNavigate · {ElementType} iconComponent   as ClassicFrame
 * @param {string}   homePath   where Home lives (default `/`); anything else puts the tool at `/`
 * @param {Object}   home       HubHome's props: Home's DATA (`files`, `template`, `onOpen`, the verbs, `action`,
 *                              `filterGroups`, `views`, …; HubHomeContract 2026-10-23: the Hub draws every card).
 *                              OPT-IN (apps review 2026-09-29): no `home`, no Home page, `homePath` renders the
 *                              tool and the mark goes there (media-hub: the column browser IS the app).
 *                              `home.stage`, `home.signedOut`, `home.chromes` and `home.signedOutActions` go to HubLanding, the page
 *                              shown when nobody is signed in: `signedOut` says so, else a `stage` with no files does.
 *                              `home.railHidden` (HubSignedOutGutterAndSeams, 2026-10-29): the rail starts hidden on Home,
 *                              unset, it does while Home is signed out; `\` brings it back, signing in returns it
 * @param {Array}    walkthrough  the steps Home's Walkthrough button opens
 * @param {Object}   settings   OPT-IN like ClassicFrame's `bottomItems` (apps review 2026-09-29: *"not sure it makes sense
 *                              to neccessarily have settings manditory part of the rail"*), no `settings`, no rail
 *                              row, no route, no `,` key. THREE TIERS, opt-in (review 2, § 6.3: *"most of the time you
 *                              will only need a siderail … if you are super heavy then you might want a page, then when
 *                              the page is getting heavy you might want filters"*):
 *                              THE RAIL (the default, studio-hub's): the Settings row and `,` open `SettingsPanel` over
 *                              `sections` (SettingsSections' rows AS DATA: typed rows, `type: 'choice' | 'switch'` with
 *                              their options and values, or a text `value`; the Hub draws every control, label, value and
 *                              note in its own class and tone), the theme toggle and reset in its footer. ONE SHAPE ON
 *                              EVERY RAIL (user 2026-10-24: *"is there no criteria of what information goes into settings
 *                              rail?"* · *"not 2 lines"*): the tab row is exactly Settings · Shortcuts · About · Docs,
 *                              the three drawn by the Hub from `shortcuts`, `app.about` + `app.links` (the links under About,
 *                              SettingsRailDocsTab 2026-10-24) and `app.docs` (an app's prose, `[{ label, paragraphs }]`), on studio-hub as
 *                              on every hub; an app has NO tab of its own (a fifth word does not fit the rail on one
 *                              line): its rows all go under Settings as sections, and the rail scrolls. Reset is live on
 *                              every rail: it hands the theme back to the system (the Hub's own setting), then runs the
 *                              app's `drawer.onReset` when it has one. NO JSX REACHES THE RAIL
 *                              (*"THIS SHOULDNT BE POSSIBLE if you were using a preset"*): `content`, a tab's `content`
 *                              and a row's `render` are ignored here with a dev warning: the page tier keeps them. No
 *                              route, no page.
 *                              `page: true`: HubSettings at `settingsPath` (its props: `sections`, `content`, `picker`,
 *                              `comboLabel`, …): the row and `,` navigate to it, its gear opens the drawer; two columns
 *                              from `lg`, no filter bar. `filters: true` (with `page`): the page keeps its `ContentFilters`
 *                              bar, its tabs (`tabs`, ABOUT, REPO) and its search
 * @param {Object}   dev        HubDev's props (`tabs`, `title`, `subtitle`) + `path` (default `/dev`). OPT-IN, and only on
 *                              a dev server (`import.meta.env.DEV`; `always: true` overrides): a `code` row after
 *                              the app's own rows (CompareGridDevTab · HubDevChrome, kol-monitor)
 * @param {Object}   media      `{ client, accept?, onSelect?(url, { contentType, kind }) }`: the Media row at the rail's
 *                              foot, opening `MediaLibrary variant="picker"` (the column browser with the preview pane,
 *                              Cancel and Use: mirror's) over `client` (kol-media-client's shape, or the media
 *                              fixture's). OPT-IN: no `media`, no row
 * @param {Object}   phoneNav   `{ more: (defaults) => rows }`, the rows after the phone bar's first four, edited by the app (HubAppOwnsItsRows).
 *                              With `home.menu` · `home.signedOutActions` · `shell.foot`, the four places the Hub draws
 *                              rows: each takes a function of its default rows, `{ icon, label, onPress | path, avatar? }`
 * @param {Object}   signIn     `{ signedIn, user?, onProfile?, onPress, account?, page? }`: the user row at the rail's foot. OPT-IN: no
 *                              `page` (HubSignedOutGutterAndSeams, kol-fxr 2026-10-29, user: *"we already choose which sign in to
 *                              use, we made a artifact!!!"*): a path, or a function, signed out, every Sign in the Hub draws goes
 *                              there instead of the DS dialog: the rail's foot row, the signed-out + and the phone's More (fxr's
 *                              `/signin`, frame C). Signed in, nothing changes
 *                              `form` (FloatingStyleAndSignInDemos, kol-fxr 2026-10-30, canvas Round 3): AccountForm's props
 *                              `{ title, fields, okLabel, footer, onSubmit, check? }`: signed out, every Sign in opens the sign-in
 *                              column over Home on a desk and a floating box on a phone (HubLanding `signInForm`), going Home first
 *                              from anywhere else. It wins over `page`
 *                              `account: { sections, content?, footer? }` (SettingsAccountTab, kol-fxr 2026-10-29: *"why isnt
 *                              account just in settings in account tab?"*): an Account tab, first in the settings rail while
 *                              signed in: typed rows (`sections`), a node for what rows cannot say (`content`: the
 *                              picture, Upload), and `footer: { label, onPress }` (Sign out). Without `onProfile` the
 *                              account row opens the rail on that tab
 *                              `signIn`, no row. THE ACCOUNT (HubAccountRow, kol-fxr 2026-10-28, user: *"I am the only user.
 *                              and we will treat me THE ONLY USER as a proper user"* · *"why does it say password for library
 *                              sync? … stupid."*): with `user: { name, avatar? }` the row is an account: signed out it reads
 *                              Sign in and the DS dialog asks Email and Password, then `onPress({ email, password })`; signed
 *                              in it draws the picture (`avatar`) or, with none, the outline `user` glyph like every other
 *                              row (AccountRowNoPictureIsTheIcon: *"if no image then just use outline"*), and the name, and opens `onProfile()` (the
 *                              app's profile page, which owns sign-out). Without `user` it is the shared-password row it was:
 *                              a `user` glyph and "Sign in" out, `cloud` and "Signed in" in; the password prompt, then
 *                              `onPress(password)`; signed in, the sign-out confirm, then `onPress(null)`
 * @param {Array}    shortcuts  `[{ section, items: [{ id, label, combo }] }]`: the sheet AND Settings
 * @param {*}        themeToggle  RETIRED 2026-10-24: the Hub draws kol-framework's `ThemeToggle` itself, the same on every
 *                              rail (*"wrong themetoggle"*: two apps had written `tone="sunken"`); a value passed here
 *                              is ignored with a dev warning
 * @param {string}   shortcutsKey  default `s`; `null` turns the sheet key off (a tool that owns S)
 * @param {string}   shortcutsRailKey  default `S` (⇧S): the same keymap in the right rail (`ShortcutsOverlay variant="rail"`),
 *                              this page's sections; `null` turns it off. The rail was hand-built in kol-monitor (2026-10-18)
 * @param {'display'|'mono'} masthead  the app's one masthead (ClassicFrame's): set, Home and Settings follow it; unset
 *                              (the default), they keep the Hub's mono title (2026-09-29)
 * @param {Object}   shell      any ClassicFrame prop, spread last (`touch`, `pageWash`, `drawerOpenOn`, `railComponent`, …)
 *
 * THE DIALOGS ARE THE DS'S (plan-2026-10-23-studio-hub-review-2 § 0.1): the Hub mounts `ModalProvider`, so the file
 * rail's Delete confirm, the Rename prompt and the Sign in prompt are the DS dialog, never the browser's. A consumer's
 * own provider above it keeps working: `useModal` reads the nearest.
 */
const SETTINGS_ROW = (path) => [{ icon: 'nav-settings', path, label: 'Settings' }]
const MEDIA_PATH = '#media'
const SIGN_IN_PATH = '#sign-in'
const ACCOUNT_GLYPH = '__hub-account'
const SETTINGS_DRAWER = '#settings'

const typing = (t) => t?.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t?.tagName)
const match = (label, q) => !q || String(label ?? '').toLowerCase().includes(q.toLowerCase())

const toggle = hubThemeToggle

const railSections = (sections = []) => sections.map((s) => ({
  ...s,
  rows: (s.rows ?? []).filter((r) => { if (r.render && !r.type) { warnJsx('settings.sections[].render', 'Name the control: { type: "choice", options, value, onChange } or { type: "switch", on, onChange }.'); return false } return true }),
}))
const warnRailJsx = (key) => warnJsx(`settings.${key}`, 'The rail takes rows: sections, and tabs as { value, label, sections }.')

export default function ClassicPages(props) {
  return <ModalProvider><HubFrame {...props} /></ModalProvider>
}

function HubFrame({
  app = {},
  defaultTheme,
  items = [],
  groups = [],
  account: railAccount,
  defaultOpen,
  currentPath,
  onNavigate,
  iconComponent,
  home,
  walkthrough,
  settings,
  dev,
  media,
  signIn,
  shortcuts: appShortcuts = [],
  themeToggle,
  settingsPath = '/settings',
  homePath = '/',
  shortcutsKey = 's',
  shortcutsRailKey = 'S',
  masthead,
  shell,
  phoneNav: phoneNavEdit,
  children,
}) {
  const { foot: footEdit, ...shellProps } = shell ?? {}
  const shortcuts = [...appShortcuts, ...railShortcuts(shellProps.railKeys)]
  const [sheet, setSheet] = useState(false)
  const [rail, setRail] = useState(false)
  const [search, setSearch] = useState(false)
  const [query, setQuery] = useState('')
  const [mediaOpen, setMediaOpen] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [touring, setTouring] = useState(false)
  const { page: settingsPage = false, filters: settingsFilters = false, ...settingsProps } = settings ?? {}
  const settingsDrawer = !!settings && !settingsPage
  const [settingsTab, setSettingsTab] = useState('settings')
  const account = signIn?.signedIn && signIn.account ? signIn.account : null
  const [formOpen, setFormOpen] = useState(false)
  useEffect(() => { setFormOpen(false) }, [signIn?.signedIn])
  const modal = useModal()
  const themeDefault = defaultTheme ?? app.defaultTheme
  useEffect(() => {
    if (!themeDefault) return undefined
    document.documentElement.dataset.themeDefault = themeDefault
    return () => { delete document.documentElement.dataset.themeDefault }
  }, [themeDefault])
  if (themeToggle != null) warnJsx('themeToggle', 'The Hub draws the theme toggle itself; drop the prop.')
  if (settingsDrawer && settings.tabs?.length) warnJsx('settings.tabs', 'The rail has no app tabs: put the rows under settings.sections.')
  if (settingsDrawer && settings.content != null) warnRailJsx('content')
  const railRows = settingsDrawer ? railSections(settings.sections) : []
  const askSignIn = async () => {
    if (!signIn) return
    if (!signIn.signedIn && signIn.form) {
      setFormOpen(true)
      if (!onHome) onNavigate?.(homePath)
      return
    }
    if (!signIn.signedIn && signIn.page) {
      if (typeof signIn.page === 'function') signIn.page()
      else onNavigate?.(signIn.page)
      return
    }
    if (signIn.user || signIn.onProfile || signIn.account) {
      if (signIn.signedIn) {
        if (signIn.onProfile) { signIn.onProfile(); return }
        if (signIn.account) { setSettingsTab('account'); setSettingsOpen(true) }
        return
      }
      const got = await modal.form('Sign in', [
        { id: 'email', placeholder: 'Email', type: 'email', autoComplete: 'username' },
        { id: 'password', placeholder: 'Password', type: 'password', autoComplete: 'current-password' },
      ], { okLabel: 'Sign in' })
      if (got?.email && got?.password) signIn.onPress?.({ email: got.email.trim(), password: got.password })
      return
    }
    if (signIn.signedIn) {
      const ok = await modal.confirm('Sign out of the library sync? Saves stay on this device only.', { okLabel: 'Sign out' })
      if (ok) signIn.onPress?.(null)
      return
    }
    const pw = await modal.prompt('Password for the library sync:', '')
    if (pw) signIn.onPress?.(pw)
  }

  useEffect(() => {
    const onKey = (e) => {
      if (e.key.toLowerCase() !== 'k' || !(e.metaKey || e.ctrlKey) || e.shiftKey || e.altKey || e.repeat || typing(e.target)) return
      e.preventDefault()
      setSearch((v) => !v)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    if (!settingsDrawer) return undefined
    const onKey = (e) => {
      if (!(e.key === ',' || e.code === 'Comma') || e.metaKey || e.ctrlKey || e.altKey || e.repeat || typing(e.target)) return
      e.preventDefault()
      setSettingsOpen((v) => !v)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [settingsDrawer])

  useEffect(() => {
    if (!shortcutsRailKey) return undefined
    const onKey = (e) => {
      if (e.key !== shortcutsRailKey || !e.shiftKey || e.metaKey || e.ctrlKey || e.altKey || e.repeat) return
      const t = e.target
      if (t?.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t?.tagName)) return
      e.preventDefault()
      setRail((v) => !v)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [shortcutsRailKey])

  useEffect(() => {
    if (!shortcutsKey) return undefined
    const onKey = (e) => {
      if (e.key !== shortcutsKey || e.shiftKey || e.metaKey || e.ctrlKey || e.altKey || e.repeat) return
      const t = e.target
      if (t?.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t?.tagName)) return
      e.preventDefault()
      setSheet((v) => !v)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [shortcutsKey])

  const devOn = !!dev && (dev.always || !!import.meta.env?.DEV)
  const devPath = dev?.path ?? '/dev'
  const { path: _dp, always: _da, ...devProps } = dev ?? {}
  const barOn = ['bar', 'pill'].includes(shell?.touch ?? RAIL_PRESETS.app.phone)
  const onHome = home && currentPath === homePath
  const accountAction = signIn?.signedIn && (signIn.user || signIn.account || signIn.onProfile)
    ? { label: signIn.user?.name ?? 'Account', icon: 'user', avatar: signIn.user?.avatar, onPress: () => askSignIn() }
    : undefined
  const homeDefaults = onHome && barOn ? [
    ...(home.action ? [{ label: home.action.label, icon: 'plus', onPress: home.action.onClick }] : []),
    ...(walkthrough?.length ? [{ label: touring ? 'Close walkthrough' : 'Walkthrough', icon: 'book-open', onPress: () => setTouring((t) => !t) }] : []),
    ...(accountAction ? [accountAction] : []),
  ] : []
  const homeActions = onHome && barOn && typeof home.menu === 'function' ? home.menu(homeDefaults) ?? [] : homeDefaults
  const signedOutHome = onHome && (home.signedOut ?? (home.stage != null && !(home.files?.length)))
  const { railHidden: railHiddenOpt, signedOut: _so, stage, chromes, signedOutActions, ...homeData } = home ?? {}
  const railHidden = !!onHome && (railHiddenOpt ?? signedOutHome)
  const signInAction = signIn && !signIn.signedIn ? { label: 'Sign in', icon: 'user', onPress: () => askSignIn() } : undefined
  const dockMore = () => [...listed, ...bottom.map((r) => ({ ...r, icon: r.icon === ACCOUNT_GLYPH ? 'user' : r.icon, foot: true }))]
    .map((r) => ({ ...r, onPress: r.onPress ?? (() => go(r.path)) }))
  const rows = devOn ? [...items, { icon: 'code', path: devPath, label: 'Dev' }] : items
  const listed = [...rows, ...groups.flatMap((g) => g.items ?? [])]
  const bottomDefaults = [
    ...(media ? [{ icon: 'image', path: MEDIA_PATH, label: 'Media' }] : []),
    ...(signIn ? [signIn.signedIn && signIn.user
      ? { icon: ACCOUNT_GLYPH, path: SIGN_IN_PATH, label: signIn.user.name ?? 'Account' }
      : { icon: signIn.signedIn ? 'cloud' : 'user', path: SIGN_IN_PATH, label: signIn.signedIn ? 'Signed in' : 'Sign in' }] : []),
    ...(settings ? SETTINGS_ROW(settingsDrawer ? SETTINGS_DRAWER : settingsPath) : []),
  ]
  const pressed = {}
  const asRows = (list) => (list ?? []).map((r, i) => {
    if (r.path || !r.onPress) return r
    const path = `#row:${i}:${r.label}`
    pressed[path] = r.onPress
    return { ...r, path }
  })
  const bottom = typeof footEdit === 'function' ? asRows(footEdit(bottomDefaults)) : bottomDefaults
  const barItems = [...(home ? [{ icon: 'home-01', path: homePath, label: 'Home' }] : []), ...listed, ...bottom.map((r) => (r.icon === ACCOUNT_GLYPH ? { ...r, icon: 'user' } : r))]
  const user = signIn?.signedIn ? signIn.user : null
  const railIcon = useMemo(() => {
    if (!user) return iconComponent
    const Base = iconComponent ?? IconLoader
    return function HubRailIcon({ name, ...rest }) {
      if (name !== ACCOUNT_GLYPH) return <Base name={name} {...rest} />
      return user.avatar ? <Avatar src={user.avatar} alt="" size="xs" /> : <Base name="user" {...rest} />
    }
  }, [iconComponent, user?.name, user?.avatar]) // eslint-disable-line react-hooks/exhaustive-deps
  const go = (path, ...rest) => {
    if (path === MEDIA_PATH) { setMediaOpen(true); return }
    if (path === SIGN_IN_PATH) { askSignIn(); return }
    if (path === SETTINGS_DRAWER) { setSettingsOpen((v) => !v); return }
    if (pressed[path]) { pressed[path](); return }
    return onNavigate?.(path, ...rest)
  }
  const page = signedOutHome
    ? <HubLanding app={homeData.app ?? app} iconComponent={homeData.iconComponent ?? iconComponent} walkthrough={homeData.walkthrough ?? walkthrough} action={homeData.action} stage={stage} chromes={chromes}
      touring={touring} onTouringChange={setTouring} actionsInBar={barOn} signInAction={signInAction} signedOutActions={signedOutActions}
      signInForm={signIn?.form && !signIn.signedIn ? { ...signIn.form, open: formOpen, onClose: () => setFormOpen(false) } : undefined}
      dockMore={dockMore()} />
    : onHome
    ? <HubHome app={app} iconComponent={iconComponent} walkthrough={walkthrough} {...homeData} touring={touring} onTouringChange={setTouring} actionsInBar={barOn} accountAction={accountAction} />
    : settingsPage && currentPath === settingsPath
      ? <HubSettings app={app} shortcuts={shortcuts} themeToggle={toggle} filters={settingsFilters} {...settingsProps} drawer={settingsProps.drawer ?? true} />
      : devOn && (currentPath === devPath || currentPath?.startsWith(`${devPath}/`))
        ? <HubDev storageKey={`kol-dev-tab:${app.name ?? 'app'}`} {...devProps} />
        : children

  const pages = [...(home ? [{ icon: 'home-01', path: homePath, label: 'Home' }] : []), ...listed, ...bottom]
    .map((r) => ({ id: `page:${r.path}`, label: r.label, group: 'Pages', icon: r.icon, path: r.path }))
  const files = (home?.files ?? []).map((f) => ({ id: `file:${f.id}`, label: f.name, group: 'Files', icon: 'file', file: f }))
  const keymap = shortcuts.filter((s) => shortcutInScope(s, currentPath))
  const suggestions = [
    ...files, ...pages,
    ...keymap.map((s) => ({ id: `cat:${s.section}`, label: s.section, group: 'Shortcuts', open: true, items: (s.items ?? []).map((it, i) => ({ id: it.id ?? `${i}:${it.label}`, label: it.label, hint: it.combo ?? it.keys, keepOpen: true })) })),
  ]
  const results = [
    ...files.filter((r) => match(r.label, query)),
    ...pages.filter((r) => match(r.label, query)),
    ...keymap.flatMap((s) => (s.items ?? []).filter((it) => match(it.label, query)).map((it, i) => ({ id: `key:${s.section}:${it.id ?? i}`, label: it.label, group: 'Shortcuts', hint: it.combo ?? it.keys, keepOpen: true }))),
  ]
  const closeSearch = () => { setSearch(false); setQuery('') }
  const pick = (item) => {
    if (item.file) { home?.onOpen?.(item.file); return }
    if (item.path) go(item.path)
  }

  return (
    <ClassicFrame
      items={rows}
      groups={groups}
      bottomItems={bottom}
      account={railAccount}
      defaultOpen={defaultOpen}
      barItems={signedOutHome && home.chromes?.length ? home.chromes.map((c) => ({ id: c.label, label: c.label, icon: c.icon, onPress: c.onPress })) : barItems}
      barActions={homeActions}
      phoneNav={(() => {
        const sheet = [...listed, ...bottom.map((r) => ({ ...r, icon: r.icon === ACCOUNT_GLYPH ? 'user' : r.icon, foot: true }))]
        if (typeof phoneNavEdit?.more === 'function') return { sheetItems: asRows(phoneNavEdit.more(sheet)) }
        return signedOutHome && home.chromes?.length ? { sheetItems: sheet } : undefined
      })()}
      logomark={app.logomark ? { svgUrl: app.logomark, title: app.name } : undefined}
      currentPath={currentPath}
      onNavigate={go}
      iconComponent={railIcon}
      appName={app.name}
      railHidden={railHidden}
      settingsPath={settingsPage ? settingsPath : undefined}
      settingsKey={settingsPage ? ',' : undefined}
      navKeys
      rail="app"
      touch={RAIL_PRESETS.app.phone}
      masthead={masthead}
      pageWash="var(--kol-fg-02)"
      {...shellProps}
    >
      {page}
      <CommandOverlay open={sheet} mode="shortcuts" shortcuts={shortcuts} currentPath={currentPath} onClose={() => setSheet(false)} />
      <CommandOverlay open={search} suggestions={suggestions} results={results} query={query} onQueryChange={setQuery} onSelect={pick} onClose={closeSearch} placeholder="Search files, pages and shortcuts" selectLabel="Open" />
      {rail && <ShortcutsOverlay variant="rail" shortcuts={shortcuts} currentPath={currentPath} onClose={() => setRail(false)} />}
      {media && (
        <MediaLibrary variant="picker" open={mediaOpen} client={media.client} accept={media.accept} onClose={() => setMediaOpen(false)} onSelect={(url, meta) => { setMediaOpen(false); media.onSelect?.(url, meta) }} />
      )}
      {(settingsDrawer || account) && (
        <HubSettingsRail
          open={settingsOpen}
          onClose={() => setSettingsOpen(false)}
          title={settings?.drawer?.title ?? 'Settings'}
          sections={settingsDrawer ? railRows : undefined}
          app={app}
          shortcuts={shortcuts}
          account={account ? { ...account, sections: account.sections && railSections(account.sections) } : undefined}
          tab={settingsTab}
          onTabChange={setSettingsTab}
          onReset={settings?.drawer?.onReset}
        />
      )}
    </ClassicFrame>
  )
}
