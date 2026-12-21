import { useCallback, useEffect, useRef, useState } from 'react'
import { Button } from '@kolkrabbi/kol-component'
import { NavRail, useRailKeys } from '@kolkrabbi/kol-component'
import { NavHiddenContext } from './navHidden.js'
import { SettingsToggleContext } from './settingsToggle.js'
import TouchDeviceOverlay, { useTouchPrimary } from './TouchDeviceOverlay.jsx'
import AppFloatNav from './AppFloatNav.jsx'
import RailTrigger from './RailTrigger.jsx'
import { TABBAR_H, TABBAR_PILL_H, TABBAR_PILL_INSET, MastheadContext, RAIL_PRESETS } from '@kolkrabbi/kol-component'

/**
 * AppShell — layout root: the rail + the content column. No header, no
 * footer. Router-agnostic: render your router's element (e.g. `<Outlet/>`) as
 * children and wire `currentPath`/`onNavigate` from your router at the call
 * site.
 *
 * THE RAIL IS FLAT AGAIN (RailFlatGrabOpen, kol-mirror 2026-08-28 — user: "the
 * div structure is super simple ok … it's 1 div parent and everything is just
 * in that container"): 0.13.0 had made it a collapsed kol-framework `SideNav`
 * inside the brand grid; 0.16.0 reverses that. The root is a plain wrapper, the
 * rail is `position: fixed`, and the content is offset by
 * `margin-left: var(--kol-shell-rail-width)` — the ONE variable the rail writes
 * per pointermove during a grab-drag and tweens on release, so the page is
 * pushed live through both. Hidden rail = `0px`.
 *
 * `kol-framework.css` is no longer required by the shell (it was, for one
 * grid rule, 0.13–0.15).
 *
 * `railComponent` (RailTwoLevelSections, kol-fxr 2026-08-28) — the rail is
 * rendered directly here, so proving a rail change in a consumer meant forking
 * BOTH this file and `NavRail`. Pass a component with `NavRail`'s props to
 * render your own; default is `NavRail`. A seam for experiments, not an
 * invitation to keep a fork.
 *
 * @param {Array}  props.items         nav items `{ icon, path, label }`
 * @param {Array}  props.bottomItems   items pinned below the theme toggle
 * @param {Object} props.logomark      `{ svgUrl, title }` — the rail's header mark, at the top in both states, navigates to '/'
 * @param {string} props.currentPath   the router's current pathname
 * @param {Function} props.onNavigate  `(path) => void`
 * @param {ElementType} props.iconComponent  icon renderer seam (see Button)
 * NOTE (0.16.0): `settings` and `themeToggle` left with the SideNav-backed rail
 * — the flat rail carries neither. Settings is a `bottomItems` step whose
 * open/close is the consumer's `onNavigate` (kol-mirror's model: navigating to
 * `/settings` while already there returns to the last page), and the theme
 * toggle lives on the settings page, not in the rail (user, 2026-08-28).
 * @param {boolean} [props.railFade=true]  the rail's list fades out at its foot (`NavRail fade`); `false` opts out
 * @param {'app'|'site'|'workshop'} [props.rail='app']  WHICH RAIL (NavRail's preset, 2026-10-24): `app` the studio rail,
 *                                        `site` the brand rail, `workshop` the workshop rail. The preset decides the phone
 *                                        nav's shape too (`RAIL_PRESETS[rail].phone`) unless `touch` is passed
 * @param {'expand'|'enter'} [props.railSections]  how a section row opens — the preset's unless passed: `expand` opens it in place (the
 *                                        accordion), `enter` replaces the list with its rows under a Back row
 *                                        (`NavRail sections`, 2026-10-06 — labs' catalog)
 * @param {false|Object} [props.railKeys]  THE RAIL KEYS (RailShortcutsAllFrames, 2026-11-04 — the same prop on SiteLayout and
 *                                        FloatLayout, kol-component's `useRailKeys`): `\` expands ↔ collapses the rail, `⇧\`
 *                                        hides ↔ shows it (showing returns it as it was). Ignored while typing and with ⌘ / ⌃ / ⌥
 *                                        held. On by default; `false` turns both off, `{ collapse, hide }` rebinds either
 *                                        (`'\\'`, `'shift+\\'`). The rail still comes back on every `currentPath` change
 *                                        (ShellHomeSystem, 2026-08-27)
 * @param {string}  props.railToggleKey  the old single key — an alias that maps onto `railKeys.hide` (`'\\'` keeps `\`
 *                                        hiding, as before); `railKeys` wins when both are passed
 * @param {Object|boolean} [props.railTrigger]  THE HIDDEN RAIL'S TRIGGER (float-everything W9 row 129, 2026-11-04): while the rail is
 *                                        hidden, `RailTrigger` at the page's top-left corner (24 in) — the 44 float button and a
 *                                        breadcrumb, a press opens the whole nav as a float card. `true`, or RailTrigger's props
 *                                        (`title`, `breadcrumb`, `surface`); the rows are the app's nav. Unset, a hidden rail has no
 *                                        trigger, as before
 * @param {boolean} [props.railHidden=false]  THE RAIL'S RESTING STATE (HubSignedOutGutterAndSeams, kol-fxr 2026-10-29 — user:
 *                                        *"when you are signed out, we should have the rail already hidden"*): `true` starts the
 *                                        rail hidden and keeps it hidden on every route entry, where `false` (the default) brings
 *                                        it back; `railToggleKey` still toggles it either way, and flipping the prop (signing in)
 *                                        lands the rail on the new rest. Fixed here, not in a consumer: the route-entry effect
 *                                        below runs after its children's, so a consumer could only hide the rail a frame late
 *                                        (fxr's `HomeStage` rAF). The Hub passes it for the signed-out Home
 * @param {'shell'|'bare'|'overlay'|'drawer'|'bar'|'pill'|'floats'} props.touch  the touch-primary policy (default 'shell' = the rail regardless):
 *                                        'drawer' takes the rail OFF-CANVAS below `drawerBelow`, hands its width
 *                                        back to the content, and renders a trigger that brings it in over a scrim.
 *                                        Tapping a destination closes it. (ShellRailNoDrawerOnMobile, kol-chess
 *                                        2026-08-31: at 390 the 48px rail is 12.3% of the viewport, and
 *                                        `railToggleKey` is a KEY — a phone has no keyboard, so on the device where
 *                                        the rail costs most it could not be dismissed at all. `bare` was the only
 *                                        other way to reclaim the width and it throws navigation away entirely.)
 *                                        'bar' (apps review 2026-09-29) takes the rail off below `drawerBelow` too, and
 *                                        puts it in a BOTTOM BAR (`PhoneNav`, on kol-component's MobileTabBar): up to five
 *                                        destinations, else four + More, a sheet with the rest and Settings. No
 *                                        hamburger over the page's own controls, and ten pages still fit. The content
 *                                        gets the bar's height as bottom padding. `barItems` overrides what it lists.
 * @param {'display'|'mono'} [props.masthead]  THE APP'S MASTHEAD, set once here and read by every
 *                                        page inside (apps review 2026-09-29, ruling D3): `PageHeader`, the Hub's
 *                                        pages, `CatalogPage` and a tool's own title. `display` = the display
 *                                        voice, no description (MEDIA, CURVES); `mono` = the mono title with its
 *                                        description. One app, one header — media-hub wore both. NO DEFAULT (user, 2026-09-29): unset,
 *                                        every page renders as its own props say, so a consumer's bump moves nothing
 *                                        (fxr · mirror · monitor are mono by ruling).
 * @param {Object} [props.floats]          THE TWO FLOATS (PhoneTwoFloatLayout, kol-fxr 2026-10-31 — fxr's Labs on a phone, frame E):
 *                                        `touch="floats"` puts the nav in an AppFloatNav `panel` overlay pinned at the TOP (the
 *                                        bar's rows and actions), an AppFloatNav `transport` overlay over the foot, and between
 *                                        them the stage (children) and a bottom Rail. `{ transport: { items, sheetFor, … },
 *                                        rail: node, railHeight = '50dvh' }`. The stage starts under the top float and the Rail's
 *                                        rows scroll clear of the transport — both insets are `TABBAR_PILL_INSET + TABBAR_PILL_H +
 *                                        TABBAR_PILL_INSET` plus the safe area; the Rail rises on `--kol-shadow-rail-up`, no rule.
 *                                        THE PAGE'S OWN ROWS (FloatsOwnItems, kol-fxr 2026-10-31 — *"keep it as flexible as possible"*):
 *                                        `floats.items` (AppFloatNav items — `{ path | id, icon, label, onPress?, selected?, sub? }`)
 *                                        take the top float's slots and `floats.actions` (`[{ label, icon?, onPress, sub? }]`) its
 *                                        More's actions, wherever the app passes them — the page's route, typically. THE ONE RULE:
 *                                        the More keeps the app's whole nav (`barItems`, else items + bottomItems) — the page's
 *                                        rows replace the slots, never the way back (a `phoneNav.sheetItems` still wins). Unset,
 *                                        the top float is the app's nav and `barActions`, as 0.97.0.
 *                                        `floats.fold` (`{ side, tone }`, FloatFoldBothSidesGrey, kol-fxr 2026-11-03) is the top float's
 *                                        and the transport's `foldSide` · `foldTone` (AppFloatNav) — `{ side: 'swipe', tone: 'handle' }`
 *                                        folds either way into the grey handle. Unset, each folds to its own edge on its ground
 * @param {Array}  [props.barActions]      `[{ label, icon?, onPress }]` — the page's buttons in the bar's More sheet, under the nav (PhoneNav `actions`)
 * @param {'mobile'|'panel'|'transport'} [props.navVariant='mobile']  THE PHONE PILL'S PRESET (PhoneNavVariants, kol-fxr 2026-10-28 —
 *                                        the Home pill kept its hairline while Labs tuned its own by hand): `mobile` (was `nav`) is no hairline,
 *                                        no shadow, the circle; AppFloatNav's `APP_FLOAT_NAV_VARIANTS` is the table
 * @param {Object} [props.phoneNav]        any further PhoneNav prop for the pill (`sheetItems`, `moreKeepsOpen`, …) — the Hub's
 *                                        signed-out Home passes the rail as More's rows (2026-10-28)
 * @param {string[]|Function} [props.moreItems]  which rail rows the More sheet lists (PhoneNav `moreItems`) — unset, all of them
 * @param {Array}  [props.barItems]        the bar's destinations under `touch="bar"` (default items + bottomItems) —
 *                                        a Hub passes Home first, which the rail draws as the mark instead
 * @param {string[]} [props.barHiddenOn=[]]  paths (matched like the rail's active row) where the phone bar STEPS ASIDE
 *                                        for a tool (studio-hub review 2, § 7.1 — *"or we have to hide show the bottom
 *                                        when you're in labs or randomiser or morph?"*): on one, the bar unmounts and
 *                                        `--kol-shell-bar-h` is 0, so the tool takes the full height
 * @param {number} [props.drawerBelow=768]  viewport width under which `touch="drawer"` takes the rail off-canvas. A width, not a
 *                                        pointer test: an iPad is coarse and has room, a narrow desktop window is
 *                                        fine-pointered and does not.
 *                                        `bare` renders the children with NO shell on a coarse-pointer device unless
 *                                        localStorage `kol-desktop` is '1' (fxr's gate); `overlay` keeps the shell and
 *                                        mounts TouchDeviceOverlay once (monitor's)
 * @param {string[]} [props.drawerOpenOn=[]]  paths whose ENTRY opens the drawer (ShellDrawerOpenOnRoute,
 *                                        kol-mirror 2026-09-01 — user: "the rail should load open on home, not
 *                                        everywhere"): a home that is a catalog IS navigation, and arriving there
 *                                        with the nav collapsed hides the one thing the page is for. Matched like the
 *                                        rail's active row — `'/'` exact, anything else by prefix. Every other path
 *                                        keeps the close-on-navigate rule; above `drawerBelow` there is no drawer
 *                                        and the list is inert. A list, not a boolean: the policy is per-route and
 *                                        the shell already owns the route.
 * @param {string}  props.appName       TouchDeviceOverlay's subject
 * @param {boolean} props.navKeys       Option+1…9 navigates to the rail's nth ROW through `onNavigate` — with a
 *                                        `logomark` that is the mark ('/') then the items, which is the order on
 *                                        screen (AppShellNavKeysHomeFirst, 2026-08-28); without one, `items[n-1]`. The
 *                                        rail-order counterpart of `railToggleKey` (AppShellNavKeys, kol-monitor
 *                                        2026-08-28 — user: "make command or alt 1234 go from home 1 2 3 4 in the
 *                                        sidenav without clicking"). Option, not Command: ⌘1–9 is the browser's
 *                                        tab switch. Matched on `e.code` (`Digit1`…) because Opt+digit yields
 *                                        `¡ ™ £ ¢` as `e.key` on macOS; ignored while typing in a field; only
 *                                        digits with an item; `preventDefault` on a match. Default off.
 * @param {string}  props.pageWash      a CSS color painted by `PageShell` OVER the shell's primary back
 *                                        (ShellPageWash, kol-monitor 2026-08-27 — user: "the back of the back
 *                                        should be primary — then you can just add transparent on top to step
 *                                        up the lightness"): `'var(--kol-fg-12)'` steps the page a step lighter
 *                                        without swapping the surface. Set as `--kol-shell-page-wash` on the
 *                                        content wrapper, so a page root that is not `PageShell` reads it too.
 *                                        Default none — unset renders exactly as before. A prop, not a token
 *                                        an app binds, because fxr's stylesheet is imports-only by rule.
 * @param {string}  props.settingsPath  a destination the shell TOGGLES rather than navigates to
 *                                        (SettingsToggleGesture, user 2026-08-30): pressing the key or
 *                                        picking its rail row again returns you where you were, instead of
 *                                        stranding you on the page. Three repos had built this each for
 *                                        themselves. Unset = every destination behaves exactly as before.
 * @param {string}  props.settingsKey   the key that toggles `settingsPath` — `','` in the apps that asked.
 *                                        Bare and with ⌥, ignored while typing in a field. Needs
 *                                        `settingsPath`; alone it does nothing.
 */
const CODE_FOR_KEY = {
  ',': 'Comma', '.': 'Period', '/': 'Slash', ';': 'Semicolon', "'": 'Quote',
  '[': 'BracketLeft', ']': 'BracketRight', '\\': 'Backslash', '`': 'Backquote',
  '-': 'Minus', '=': 'Equal',
}

const NO_PATHS = []

export default function AppShell({
  items,
  bottomItems,
  logomark,
  currentPath,
  onNavigate,
  iconComponent,
  railComponent: Rail = NavRail,
  railFade = true,
  rail = 'app',
  railSections,
  railKeys,
  railToggleKey,
  railHidden = false,
  railTrigger,
  touch: touchProp,
  appName,
  pageWash,
  navKeys = false,
  settingsPath,
  settingsKey,
  drawerBelow = 768,
  drawerOpenOn = NO_PATHS,
  barItems,
  barActions,
  floats: floatsProp,
  navVariant = 'mobile',
  moreItems,
  phoneNav,
  barHiddenOn = NO_PATHS,
  masthead,
  children,
}) {
  const [navHidden, setNavHidden] = useState(!!railHidden)
  const coarse = useTouchPrimary()

  const [narrow, setNarrow] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(`(max-width: ${drawerBelow - 1}px)`).matches,
  )
  useEffect(() => {
    if (typeof window === 'undefined') return undefined
    const mq = window.matchMedia(`(max-width: ${drawerBelow - 1}px)`)
    const on = (e) => setNarrow(e.matches)
    setNarrow(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [drawerBelow])
  const touch = touchProp ?? 'shell'
  const drawer = touch === 'drawer' && narrow
  const barLike = touch === 'bar' || touch === 'pill' || touch === 'floats'
  const barAside = barLike && narrow && barHiddenOn.some((x) => (x === '/' ? currentPath === '/' : currentPath === x || currentPath?.startsWith(`${x}/`)))
  const bar = barLike && narrow && !barAside
  const floats = bar && touch === 'floats'
  const floatClear = `${TABBAR_PILL_INSET + TABBAR_PILL_H + TABBAR_PILL_INSET}px`
  const appNav = barItems ?? [...(items ?? []), ...(bottomItems ?? [])]
  const pageRows = floats && floatsProp?.items?.length ? floatsProp.items : null
  const [drawerOpen, setDrawerOpen] = useState(false)
  useEffect(() => { if (!drawer) setDrawerOpen(false) }, [drawer])
  useEffect(() => {
    if (!drawer || !drawerOpen) return undefined
    const onKey = (e) => { if (e.key === 'Escape') setDrawerOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [drawer, drawerOpen])

  const returnPath = useRef(null)
  const toggleSettings = useCallback(() => {
    if (!settingsPath) return
    if (currentPath === settingsPath) {
      onNavigate?.(returnPath.current ?? '/')
      returnPath.current = null
    } else {
      returnPath.current = currentPath
      onNavigate?.(settingsPath)
    }
  }, [settingsPath, currentPath, onNavigate])

  useEffect(() => {
    if (!settingsKey || !settingsPath) return undefined
    const onKey = (e) => {
      const wanted = CODE_FOR_KEY[settingsKey]
      if (!(e.key === settingsKey || (wanted && e.code === wanted)) || e.metaKey || e.ctrlKey) return
      const t = e.target
      if (t?.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t?.tagName)) return
      e.preventDefault()
      toggleSettings()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [settingsKey, settingsPath, toggleSettings])

  const opensOn = (p) => drawerOpenOn.some((x) => (x === '/' ? p === '/' : p.startsWith(x)))

  const navigate = useCallback(
    (path, ...rest) => {
      if (drawer) setDrawerOpen(opensOn(path))
      if (settingsPath && path === settingsPath) return toggleSettings()
      return onNavigate?.(path, ...rest)
    },
    [settingsPath, toggleSettings, onNavigate, drawer, drawerOpenOn], // eslint-disable-line react-hooks/exhaustive-deps
  )

  const opensHere = opensOn(currentPath)
  useEffect(() => {
    if (drawer) setDrawerOpen(opensHere)
    else setNavHidden(!!railHidden)
  }, [currentPath, drawer, opensHere, railHidden])

  useEffect(() => {
    const root = document.documentElement
    if (pageWash == null) { root.style.removeProperty('--kol-shell-page-wash'); return undefined }
    root.style.setProperty('--kol-shell-page-wash', pageWash)
    return () => root.style.removeProperty('--kol-shell-page-wash')
  }, [pageWash])
  const railToggle = useRef(null)
  const wasOpen = useRef(false)
  useRailKeys(railKeys ?? (railToggleKey ? { hide: railToggleKey } : undefined), {
    onCollapse: () => { if (!navHidden) railToggle.current?.() },
    onHide: () => { if (!navHidden) wasOpen.current = !!railToggle.current?.open; setNavHidden(!navHidden) },
  })
  useEffect(() => {
    if (!navHidden && wasOpen.current) railToggle.current?.snap?.(true)
  }, [navHidden])

  const navPaths = (logomark ? ['/'] : []).concat([...(items ?? []), ...(bottomItems ?? [])].map((i) => i?.path)).filter(Boolean)
  useEffect(() => {
    if (!navKeys) return undefined
    const onKey = (e) => {
      const m = /^Digit([1-9])$/.exec(e.code)
      if (!m || !e.altKey || e.metaKey || e.ctrlKey) return
      const t = e.target
      if (t?.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t?.tagName)) return
      const path = navPaths[Number(m[1]) - 1]
      if (!path) return
      e.preventDefault()
      navigate(path)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [navKeys, navPaths.join('\u0000'), navigate]) // eslint-disable-line react-hooks/exhaustive-deps

  let wantsDesktop = false
  try { wantsDesktop = typeof localStorage !== 'undefined' && localStorage.getItem('kol-desktop') === '1' } catch {   }
  if (touch === 'bare' && coarse && !wantsDesktop) return <div className="kol-app-shell contents" style={{ '--kol-shell-page-wash': pageWash }}>{children}</div>

  return (
    <MastheadContext.Provider value={masthead}>
    <NavHiddenContext.Provider value={{ navHidden, setNavHidden }}>
      <SettingsToggleContext.Provider value={toggleSettings}>
      <div
        className="kol-app-shell min-h-dvh bg-surface-primary"
        data-rail-drawer={drawer ? (drawerOpen ? 'open' : 'closed') : undefined}
        style={navHidden || drawer || bar || barAside ? { '--kol-shell-rail-width': '0px' } : undefined}
      >
      {touch === 'overlay' && <TouchDeviceOverlay appName={appName} />}
      {drawer && (
        <Button
          variant="ghost"
          iconOnly={drawerOpen ? 'x' : 'hamburger'}
          iconComponent={iconComponent}
          aria-label={drawerOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={drawerOpen}
          className="kol-shell-drawer-trigger"
          onClick={() => setDrawerOpen((o) => !o)}
        />
      )}
      {drawer && drawerOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          className="kol-shell-drawer-scrim"
          onClick={() => setDrawerOpen(false)}
        />
      )}
      {bar && <AppFloatNav iconComponent={iconComponent} items={pageRows ?? appNav} actions={floats && floatsProp?.actions ? floatsProp.actions : barActions} shape={touch === 'bar' ? 'bar' : 'pill'} variant={floats ? 'panel' : navVariant} moreItems={moreItems} {...(pageRows && { sheetItems: appNav })} {...phoneNav} {...(floats && floatsProp?.fold && { foldSide: floatsProp.fold.side, foldTone: floatsProp.fold.tone })} currentPath={currentPath} onNavigate={navigate} />}
      {floats && floatsProp?.transport?.items?.length > 0 && <AppFloatNav variant="transport" foldable {...(floatsProp.fold && { foldSide: floatsProp.fold.side, foldTone: floatsProp.fold.tone })} {...floatsProp.transport} />}
      {navHidden && railTrigger && !bar && !barAside && (
        <RailTrigger iconComponent={iconComponent} items={appNav} currentPath={currentPath} onNavigate={navigate} className="fixed left-6 top-6 z-[var(--kol-z-sticky)]" {...(railTrigger === true ? {} : railTrigger)} />
      )}
      {!navHidden && !bar && !barAside && (
        <Rail
          items={items}
          bottomItems={bottomItems}
          logomark={logomark}
          currentPath={currentPath}
          onNavigate={navigate}
          iconComponent={iconComponent}
          drawer={drawer}
          fade={railFade}
          preset={rail}
          sections={railSections}
          toggleRef={railToggle}
        />
      )}
      <div className="bg-surface-primary min-w-0" style={{ marginLeft: `var(--kol-shell-rail-width)`, '--kol-shell-page-wash': pageWash,
      ...(bar && touch === 'bar' && { '--kol-shell-bar-h': `calc(${TABBAR_H}px + env(safe-area-inset-bottom, 0px))`, paddingBottom: 'var(--kol-shell-bar-h)' }),
      ...(bar && touch === 'pill' && { '--kol-shell-bar-h': '0px', '--kol-shell-bar-clear': `calc(${TABBAR_PILL_H + TABBAR_PILL_INSET}px + env(safe-area-inset-bottom, 0px))` }), ...(barAside && { '--kol-shell-bar-h': '0px' }), ...(floats && { '--kol-shell-bar-h': '0px' }) }}>
        {floats ? (
          <div className="relative h-dvh">
            <div className="isolate h-full overflow-y-auto" style={{ background: pageWash ?? undefined, '--kol-shell-page-wash': pageWash ? 'transparent' : undefined, '--kol-shell-bar-h': floatClear }}>{children}</div>
            {floatsProp?.rail != null && (
              <div className="absolute inset-x-0 bottom-0 overflow-y-auto bg-surface-primary shadow-[var(--kol-shadow-rail-up)]" style={{ maxHeight: floatsProp.railHeight ?? '50dvh' }}>
                <div className="relative">{floatsProp.rail}<div aria-hidden className="pointer-events-none absolute inset-x-0 top-full" style={{ height: `calc(${floatClear} + env(safe-area-inset-bottom, 0px))` }} /></div>
              </div>
            )}
          </div>
        ) : children}
      </div>
      </div>
      </SettingsToggleContext.Provider>
    </NavHiddenContext.Provider>
    </MastheadContext.Provider>
  )
}
