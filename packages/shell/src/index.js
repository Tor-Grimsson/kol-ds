/**
 * @kolkrabbi/kol-shell — the KOL application shell set.
 *
 * Lifted 2026-08-14 from the hand-copied twins in kol-monitor ("Monitor") and
 * kol-mirror ("Hall of Mirrors") — AppShellSet lobby brief. App chrome, not
 * site chrome: kol-framework's SideNav/footer/heroes are the site register;
 * this is the rail (a collapsed kol-framework SideNav since 0.13.0 —
 * RailSideNavPixelParity) + the page scaffolds an application is built from.
 *
 * Router-agnostic: no react-router dependency — pass `currentPath` +
 * `onNavigate` and render your router's element as children.
 */
export { default as AppShell } from './AppShell.jsx'
export { NavHiddenContext, useNavHidden } from './navHidden.js'
export { SettingsToggleContext, useSettingsToggle } from './settingsToggle.js'
export { NavRail } from '@kolkrabbi/kol-component' // lives in kol-component since 2026-10-22
// the floating nav, one family (AppFloatNav, kol-fxr 2026-10-30) — its aliases PhoneNav and TransportPill dropped in 0.143.0
export { default as AppFloatNav, APP_FLOAT_NAV_VARIANTS } from './AppFloatNav.jsx'
export { default as Timecode } from './Timecode.jsx'
// THE FLOAT CHROME (float-everything W5 · W9, 2026-11-04 — the gap map's rows 63–81 and 129–144): the editor's and the
// workspace's chrome on the float tokens, every boxed part on its `surface`. Composed from kol-component's float controls.
export { default as ToolRail } from './ToolRail.jsx'
export { ToolRailSlot } from '@kolkrabbi/kol-component' // lives in kol-component since 2026-12-03 (the Breadcrumb ruling)
export { default as PropertyRail } from './PropertyRail.jsx'
export { default as EditorRightRail, RailTop, RightRailTop, RailPillRight, RAIL_ZOOM } from './RightRail.jsx'
export { RailFloat, RailHeader, FloatModule } from '@kolkrabbi/kol-component' // the float Rail shell and its header live in kol-component (NavRail float draws on it)
export { default as DocumentCapsule } from './DocumentCapsule.jsx'
export { default as GlobalActions } from './GlobalActions.jsx'
export { ZoomReadout, SceneBreadcrumb, CanvasHint, SelectionMeasure } from './CanvasReadouts.jsx'
export { default as TopControlsBar, PanelsRestore } from './TopControlsBar.jsx'
export { default as ReaderBar, ProgressDock } from './ReaderBar.jsx'
// THE reading page (plan-2026-12-08-ds-owns-the-ui 3.1): one part for fxr's docs, folio's reader and the showcase's page
export { default as ReaderPage } from './ReaderPage.jsx'
export { default as DocsRail } from './DocsRail.jsx'
export { default as DocsCards } from './DocsCards.jsx'
export { DocsTopRail, DocsSearchField, DocsHome, DocsCopyPage } from './DocsSite.jsx'
// kol-fxr's phone screens and their frame (src/editor/mobile, plan-2026-12-08-ds-owns-the-ui 3.2): layouts, the engines as props
export { default as MobileScreen, MobileNavBar } from './MobileScreen.jsx'
export { default as AppCarousel } from './AppCarousel.jsx'
export { default as ScreenLanding } from './ScreenLanding.jsx'
export { default as AppLanding, DemoBar } from './AppLanding.jsx'
export { HomePhone, ScreenActivity, ScreenMirror, ScreenSearch, ScreenSettings, ScreenLogIn, ScreenFile, MobileSettingsRow } from './PhoneScreens.jsx'
/* kol-fxr's deck screen chrome (plan-2026-12-08-ds-owns-the-ui 3.2), its engine as props */
export { default as DeckScreenChrome, DECK_TOOLS, DECK_SWITCHER_TOOLS } from './DeckScreenChrome.jsx'
export { default as RailTrigger } from './RailTrigger.jsx'
export { default as FloatActionMenu } from './FloatActionMenu.jsx'
/* the float menu card and its rows live in kol-component since 2026-11-12 (ButtonSplit's float menu is the same one) */
export { MenuFloat, MenuFloatRows } from '@kolkrabbi/kol-component'
// the app's menu bar inside the browser, menus as data (plan-2026-11-05-float-editor W1.1)
export { default as MenuBar } from './MenuBar.jsx'
export { default as RailFlyout } from './RailFlyout.jsx'
export { default as RailDisplayControls } from './RailDisplayControls.jsx'
export { AccountFooter, StatusStrip, FooterStrip, PeriodNav, DataStatus } from './WorkspaceStrips.jsx'
export { Breadcrumb } from '@kolkrabbi/kol-component' // lives in kol-component since 2026-12-03 (user ruling)
export { default as PageShell, PageBleed } from './PageShell.jsx'
/* PageHeader MOVED to @kolkrabbi/kol-component 2026-09-03 (page-header-one-masthead).
 * Not re-exported: every kol-shell consumer already has kol-component as a peer,
 * so the import path changes and nothing else. See docs retirements. */
/* ContentFilters is NOT exported here — it lives in @kolkrabbi/kol-component,
 * where it always did. This package shipped a recreated duplicate 0.1.0–0.2.0;
 * retired 2026-08-15, quarantined in _tmp/. Import it from kol-component. */
export { default as TabStrip } from './TabStrip.jsx'
export { default as SettingsScaffold } from './SettingsScaffold.jsx'
export { default as WalkthroughPanel } from './WalkthroughPanel.jsx'
/* lives in kol-component since 0.228.0 — re-exported so every kol-shell import keeps resolving */
export { ShortcutsOverlay, shortcutInScope } from '@kolkrabbi/kol-component'
export { VectorLoader } from '@kolkrabbi/kol-component'
// the app tier, shipped once (ShellHomeSystem, kol-fxr 2026-08-27)
export { default as CatalogFile } from './CatalogFile.jsx'
export { default as CatalogLibrary } from './CatalogLibrary.jsx'
export { default as CatalogHome } from './CatalogHome.jsx'
export { default as CatalogPage } from './CatalogPage.jsx'
export { default as CatalogGrid } from './CatalogGrid.jsx'
export { default as SettingsShortcuts } from './SettingsShortcuts.jsx'
export { default as SettingsLinks, SettingsColophon } from './SettingsLinks.jsx'
export { default as TouchDeviceOverlay, useTouchPrimary } from './TouchDeviceOverlay.jsx'
// the Hub — Shell + Home + Settings + keys, made once (the app anatomy, 2026-09-26)
export { default as AppHub } from './AppHub.jsx'
export { default as HubHome } from './HubHome.jsx'
export { default as AccountForm } from './AccountForm.jsx'
export { default as WindowSignIn } from './WindowSignIn.jsx'
export { default as SettingsAccount } from './SettingsAccount.jsx'
export { default as HubSettings } from './HubSettings.jsx'
export { default as HubSettingsRail, hubThemeToggle } from './HubSettingsRail.jsx'
export { useStyle, applyStyle, readStyle, resetStyle, STYLE_KEY, STYLE_OPTIONS } from './style.js'
export { default as HubDev } from './HubDev.jsx'
// the Studio — the Hub + Home · Library · Create · Use · pages · Settings, the workstation (apps review §6c, 2026-09-29)
export { default as AppStudio } from './AppStudio.jsx'
// Create: a catalog of parts beside the case on the studio canvas — monitor's page made once (plan-2026-10-23 § 3.4)
export { default as StudioCreate, StudioCreateAction } from './StudioCreate.jsx'
export { default as StudioDetail } from './StudioDetail.jsx'
// a consumer slot in the opened rail — the page portals into it (NavRailConsumerSlot, kol-monitor 2026-10-15)
export { RailSlotProvider, useRailSlot } from '@kolkrabbi/kol-component'
