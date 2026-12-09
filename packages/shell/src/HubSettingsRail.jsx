import { useEffect, useRef, useState } from 'react'
import ThemeToggle from '@kolkrabbi/kol-framework/src/ThemeToggle.jsx'
import { useTheme } from '@kolkrabbi/kol-framework/src/theme.js'
import { Button, LabeledControlSection, ModalDialog, RailFoot, SettingsFooter, SettingsPanel, SettingsSections, TabsRow, Tooltip } from '@kolkrabbi/kol-component'
import { STYLE_OPTIONS, resetStyle, useStyle } from './style.js'
import SettingsLinks, { SettingsColophon } from './SettingsLinks.jsx'
import About from './About.jsx'

/* taxonomy-ok: organism — nests SettingsLinks / About (relative) + kol-component's SettingsPanel / SettingsSections / TabsRow */

/**
 * HubSettingsRail — The hub's settings rail. AppHub's rail tier, lifted out of AppHub as it was
 * (WorkshopSettingsRailAndBars, kol-hq 2026-10-29 — user: *"this should be implemented on workshop as well … I dont want
 * any reinventions"*), so kol-workshop's `ShellLayout` opens the same rail: Settings · Shortcuts · About · Docs, the
 * theme toggle and a live reset in the footer.
 *
 * @param {boolean}  open · onClose
 * @param {string}   title       default `Settings`
 * @param {Array}    sections    the Settings tab's rows (`SettingsSections` shape); omitted, there is no Settings tab and
 *                               no named tabs (AppHub's account-only rail)
 * @param {Object}   app         `{ name, about, links, docs }` — About draws from `about` + `links`, Docs from `docs`
 * @param {Array}    shortcuts   `[{ section, items: [{ id, label, combo }] }]` — the Shortcuts tab
 * @param {Object}   account     `{ content, sections, footer }` — the Account tab, first, while signed in; `footer: { label, onPress }`
 *                               is the rail's foot on that tab — a full-width md Button where the toggle and reset sit on the
 *                               other tabs (frame D2, HubSignedOutGutterAndSeams 2026-10-29)
 * @param {string}   tab · onTabChange   controlled tab (optional — the rail keeps its own otherwise)
 * @param {Function} onReset     the app's reset, after the theme goes back to the system
 * @param {Array}    extra       `[{ id, label, draw }]` — an app's own tabs after the Hub's named ones; `draw({ app, shortcuts })`
 *                               returns the tab's body (MetricDashboardUpstream, kol-website 2026-10-31 — metric's Deploys)
 * @param {'rail'|'window'} frame  `rail` (default) the right rail; `window` kol-fxr's settings window, the same tabs and
 *                               rows in a centred `ModalDialog`: the tabs a full-width track under the title, one height
 *                               for every tab so a tab never moves the window, the reset a key in the foot
 *                               (plan-2026-12-08-ds-owns-the-ui 2.1)
 * @param {Object|false} display  the window's Display section, which the app does not build (2.2): Mode (dark, light,
 *                               system) and Style (Default, Kolbox). `{ style: false }` leaves Style out; `{ mode, onMode, modes }`
 *                               and `{ style, onStyle }` hand both to an app that keeps them itself (folio); `{ styleDefault }`
 *                               is the app's own default skin. Its rows go at the top of a section labelled Display, or
 *                               a Display section of their own first. `false`: none. The rail keeps its foot toggle.
 * @param {Function} [onOpen]   given, the part owns its key: ⌘, (Ctrl+, off a Mac) calls `onOpen` while closed and
 *                               `onClose` while open, in a text field too. An app passes it in place of a binding of its
 *                               own (plan-2026-12-08-ds-owns-the-ui 6.1)
 * @param {ReactNode} foot       the window's own keys in its foot, before the reset (media's sign-in, store and overview)
 */

/* THE TOGGLE'S PROPS ARE THE HUB'S — studio-hub's `fill="none" label={false} size="sm"`, nothing else */
export const hubThemeToggle = <ThemeToggle variant="button" fill="none" label={false} size="sm" tone="default" />

/* THE RAIL'S NAMED TABS — drawn here, from what the Hub already holds, so a consumer passes a word and no JSX */
const RAIL_TABS = {
  shortcuts: {
    label: 'Shortcuts',
    draw: ({ shortcuts }) => <SettingsSections divided sections={shortcuts.map((s) => ({ label: s.section, rows: (s.items ?? []).map((k, i) => ({ id: k.id ?? `${i}:${k.label}`, label: k.label, type: 'key', value: k.combo ?? k.keys })) }))} />,
  },
  about: {
    label: 'About',
    /* the links draw under About (SettingsRailDocsTab, kol-mirror 2026-10-24): Repo's list folds in here, so the row's
     * fourth word can be Docs and it stays one line */
    draw: ({ app }) => (
      <div className="flex flex-col gap-8">
        {app.about && <LabeledControlSection label={app.name}><About about={app.about} /></LabeledControlSection>}
        {app.links?.length > 0 && <LabeledControlSection label="Links"><SettingsLinks links={app.links} /></LabeledControlSection>}
        <SettingsColophon />
      </div>
    ),
  },
  docs: {
    label: 'Docs',
    /* an app's explanatory prose AS DATA — `app.docs: [{ label, paragraphs }]`, each a section in About's voice, out of
     * the settings sections' notes (user, on mirror's rail: *"settings are so overloaded with information that its hard to
     * navigate … we should just start a documentation tab for it"*). No JSX: `About` warns on a node */
    draw: ({ app }) => (
      <div className="flex flex-col gap-8">
        {app.docs.map((d, i) => <LabeledControlSection key={d.label ?? i} label={d.label}><About about={d.paragraphs ?? d.text} /></LabeledControlSection>)}
      </div>
    ),
  },
}

/* the window's one height (kol-fxr's generator window, 656): the tallest window the kit has, so no tab moves it */
const WINDOW_H = 'h-[var(--kol-settings-window-h,656px)]'
const MODE_OPTIONS = [{ value: 'dark', label: 'Dark' }, { value: 'light', label: 'Light' }, { value: 'system', label: 'System' }]

export default function HubSettingsRail({ open, onClose, title = 'Settings', sections, app = {}, shortcuts = [], account, tab: tabProp, onTabChange, onReset, extra = [], frame = 'rail', display = {}, foot, onOpen }) {
  /* ONE KEY OPENS SETTINGS (6.1): each app bound its own, the showcase ⌘, and media and folio a bare `,` */
  const live = useRef({})
  live.current = { open, onOpen, onClose }
  const owns = !!onOpen
  useEffect(() => {
    if (!owns) return undefined
    const onKey = (e) => {
      if (!(e.metaKey || e.ctrlKey) || e.altKey || e.repeat || !(e.key === ',' || e.code === 'Comma')) return
      e.preventDefault()
      const { open: isOpen, onOpen: o, onClose: c } = live.current
      if (isOpen) c?.(); else o?.()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [owns])
  const window_ = frame === 'window'
  const [ownTab, setOwnTab] = useState('settings')
  const theme = useTheme()
  const [ownStyle, setOwnStyle] = useStyle(display?.styleDefault)
  /* THE DISPLAY SECTION (2.2): Mode and Style, the window's own; an app that keeps either itself hands it in */
  const displayRows = window_ && display !== false ? [
    { id: 'mode', label: 'Mode', type: 'choice', options: display.modes ?? MODE_OPTIONS, value: display.mode ?? theme.mode, onChange: display.onMode ?? theme.setTheme },
    ...(display.style === false ? [] : [{ id: 'style', label: 'Style', type: 'choice', options: STYLE_OPTIONS, value: display.style ?? ownStyle, onChange: display.onStyle ?? setOwnStyle }]),
  ] : []
  if (displayRows.length) {
    const own = (sections ?? []).find((sec) => sec.label === 'Display')
    sections = own
      ? sections.map((sec) => (sec === own ? { ...sec, rows: [...displayRows, ...(sec.rows ?? [])] } : sec))
      : [{ label: 'Display', rows: displayRows }, ...(sections ?? [])]
  }
  /* A TWO-OPTION CHOICE IS A TRACK, in the window (plan-2026-12-09-folio-review-2 10.3; his "mode and style are dropdowns?
     why?"): the segmented track, as a switch is a switch; three or more options keep the Dropdown */
  if (window_ && sections) sections = sections.map((sec) => ({ ...sec, rows: (sec.rows ?? []).map((row) => {
    if (row.type !== 'choice' || row.options?.length !== 2) return row
    const tabs = row.options.map((opt) => (opt != null && typeof opt === 'object' ? opt : { value: opt, label: String(opt) }))
    return { ...row, type: undefined, align: 'fill', render: () => <TabsRow variant="track" choice tabs={tabs} value={row.value} onChange={row.onChange} ariaLabel={row.ariaLabel ?? (typeof row.label === 'string' ? row.label : undefined)} className="w-full" /> }
  }) }))
  const hasSettings = sections != null
  /* THE RAIL'S TABS, the same four on every hub: Settings · Shortcuts · About · Docs, the three from what the app already
   * passes — Repo's links sit under About since SettingsRailDocsTab, so the fourth word is the app's prose, `app.docs`,
   * drawn when it has any */
  const railTabs = hasSettings ? [
    ...(shortcuts.length ? [{ value: 'shortcuts', label: RAIL_TABS.shortcuts.label, named: RAIL_TABS.shortcuts }] : []),
    ...((app.about || app.links?.length) ? [{ value: 'about', label: RAIL_TABS.about.label, named: RAIL_TABS.about }] : []),
    ...(app.docs?.length ? [{ value: 'docs', label: RAIL_TABS.docs.label, named: RAIL_TABS.docs }] : []),
    ...extra.map((t) => ({ value: t.id, label: t.label, named: { draw: t.draw } })),
  ] : []
  /* the Account tab first, while signed in (SettingsAccountTab); then Settings and the Hub's named tabs */
  const tabs = [...(account ? [{ id: 'account', label: 'Account' }] : []), ...(hasSettings ? [{ id: 'settings', label: 'Settings' }] : []), ...railTabs.map((t) => ({ id: t.value, label: t.label }))]
  const want = tabProp ?? ownTab
  const tab = tabs.some((t) => t.id === want) ? want : tabs[0]?.id
  const setTab = onTabChange ?? setOwnTab
  /* reset, live everywhere: the theme back to the system, then the app's own */
  const reset = () => {
    if (!(window_ && display?.onMode)) theme.clear()
    /* the window's own Style row goes back to the app's default with the rest */
    if (window_ && display !== false && display.style === undefined) resetStyle()
    onReset?.()
  }

  const body = tab === 'account'
    ? (
      <div className="flex flex-col gap-8">
        {account.content}
        {account.sections?.length > 0 && <SettingsSections sections={account.sections} divided />}
      </div>
    )
    : tab === 'settings'
      ? (sections?.length > 0 && <SettingsSections sections={sections} divided />)
      : railTabs.find((x) => x.value === tab)?.named?.draw({ app, shortcuts })

  /* THE WINDOW (kol-fxr's `WindowSettings`, its frame lifted 2026-12-09): the same tabs and rows, centred */
  if (window_) return (
    <ModalDialog
      open={open}
      onClose={onClose}
      title={title}
      className={`${WINDOW_H} flex flex-col`}
      footer={<div className="flex w-full items-center gap-2">{foot}<span className="ml-auto"><Tooltip label="Reset to defaults"><Button iconOnly="refresh" aria-label="Reset to defaults" onClick={reset} /></Tooltip></span></div>}
    >
      {/* fxr's WindowSettings, measured on its source (plan-2026-12-09-folio-review-2 6.1): the track 8 over the body; on
          the Settings tab the body is not padded, each section pads itself, so the rules run the window's full width,
          one over the first section too (kol-components-shell.css, `[data-settings-window="settings"]`) */}
      {tabs.length > 1 && <div className="shrink-0 px-4 pb-2"><TabsRow variant="track" tabs={tabs.map((t) => ({ value: t.id, label: t.label }))} value={tab} onChange={setTab} className="w-full [&>button]:flex-1" ariaLabel="Settings tabs" /></div>}
      <div className={`min-h-0 flex-1 overflow-y-auto pb-4 ${tab === 'settings' ? '' : 'px-4'}`} data-settings-window={tab}>{body}</div>
    </ModalDialog>
  )

  return (
    /* THE RAIL tier — studio-hub's, the template (user 2026-10-24: *"In studio what kind of settings tier is there? ITS A
     * RAIL"*): `sections` in the rail, the theme toggle (the Hub's props) and reset in its footer; with tabs, a text
     * TabsRow under the header — never a page */
    <SettingsPanel
      open={open}
      variant="rail"
      title={title}
      onClose={onClose}
      /* the footer on every rail: the toggle, and a live reset — on the Account tab, `account.footer` instead: frame D2's
         full-width md Button in the rail's foot (HubSignedOutGutterAndSeams, kol-fxr 2026-10-29 — user: *"wrong button for
         sign out, wrong sizes"*; it was an outline sm chip at the end of the tab body) */
      footer={tab === 'account' && account?.footer
        ? <RailFoot><Button size="md" className="w-full" onClick={account.footer.onPress}>{account.footer.label}</Button></RailFoot>
        : <SettingsFooter onReset={reset}>{hubThemeToggle}</SettingsFooter>}
    >
      {/* the tab row wraps in the 380 rail — five tabs (Mirror's Performance beside the Hub's three) overran it */}
      {tabs.length > 1 && <TabsRow variant="text" size={12} tracked overflow="wrap" className="gap-x-6" tabs={tabs} value={tab} onChange={setTab} ariaLabel="Settings tabs" />}
      {body}
    </SettingsPanel>
  )
}
