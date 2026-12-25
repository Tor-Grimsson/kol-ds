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
export { NavRail } from '@kolkrabbi/kol-component'
export { default as Timecode } from './Timecode.jsx'
export { default as ToolRail } from './ToolRail.jsx'
export { default as Transport } from './Transport.jsx'
export { default as EditorRightRail, RailTop, RightRailTop, RailPillRight, RAIL_ZOOM } from './RightRail.jsx'
export { RailHeader } from '@kolkrabbi/kol-component'
export { SelectionMeasure } from './CanvasReadouts.jsx'
export { default as ReaderPage } from './ReaderPage.jsx'
export { default as DocsRail } from './DocsRail.jsx'
export { default as DocsCards } from './DocsCards.jsx'
export { DocsTopRail, DocsSearchField, DocsHome, DocsCopyPage } from './DocsSite.jsx'
export { default as MobileScreen, MobileNavBar } from './MobileScreen.jsx'
export { default as PhoneTopBar, PhoneButton } from './PhoneTopBar.jsx'
export { default as PhoneNav } from './PhoneNav.jsx'
export { default as PhoneRail } from './PhoneRail.jsx'
export { default as PhoneCatalog } from './PhoneCatalog.jsx'
export { default as PhoneHoldButton } from './PhoneHoldButton.jsx'
export { default as ScreenLanding } from './ScreenLanding.jsx'
export { default as AppLanding, DemoBar } from './AppLanding.jsx'
export { HomePhone, ScreenActivity, ScreenMirror, ScreenSearch, ScreenSettings, ScreenLogIn, ScreenFile, MobileSettingsRow } from './PhoneScreens.jsx'
export { default as DeckScreenChrome, DECK_TOOLS, DECK_SWITCHER_TOOLS } from './DeckScreenChrome.jsx'
export { default as FloatActionMenu } from './FloatActionMenu.jsx'
export { default as MenuBar } from './MenuBar.jsx'
export { Breadcrumb } from '@kolkrabbi/kol-component'
export { default as PageShell, PageBleed } from './PageShell.jsx'

export { default as SettingsScaffold } from './SettingsScaffold.jsx'
export { default as WalkthroughPanel } from './WalkthroughPanel.jsx'
export { ShortcutsOverlay, shortcutInScope } from '@kolkrabbi/kol-component'
export { VectorLoader } from '@kolkrabbi/kol-component'
export { default as CatalogFile } from './CatalogFile.jsx'
export { default as CatalogLibrary } from './CatalogLibrary.jsx'
export { default as CatalogHome, CatalogFrame } from './CatalogHome.jsx'
export { default as CatalogSearch } from './CatalogSearch.jsx'
export { BrowseControls, BrowseBar } from './BrowseControls.jsx'
export { default as BrowserTopBar } from './BrowserTopBar.jsx'
export { useThemeAction } from './themeAction.js'
export { default as CatalogPage } from './CatalogPage.jsx'
export { default as CatalogGrid } from './CatalogGrid.jsx'
export { default as SettingsShortcuts } from './SettingsShortcuts.jsx'
export { default as SettingsLinks, SettingsColophon } from './SettingsLinks.jsx'
export { useTouchPrimary } from './TouchDeviceOverlay.jsx'
export { default as AppHub } from './AppHub.jsx'
export { default as AccountForm } from './AccountForm.jsx'
export { default as WindowSignIn } from './WindowSignIn.jsx'
export { default as SignInPage } from './SignInPage.jsx'
export { safeNext, useSession } from './connection.js'
export { default as SettingsAccount } from './SettingsAccount.jsx'
export { default as HubSettings } from './HubSettings.jsx'
export { default as HubSettingsRail, hubThemeToggle } from './HubSettingsRail.jsx'
export { useStyle, applyStyle, readStyle, resetStyle, STYLE_KEY, STYLE_OPTIONS } from './style.js'
export { default as HubDev } from './HubDev.jsx'
export { default as AppStudio } from './AppStudio.jsx'
export { default as StudioCreate, StudioCreateAction } from './StudioCreate.jsx'
export { default as StudioDetail } from './StudioDetail.jsx'
export { RailSlotProvider, useRailSlot } from '@kolkrabbi/kol-component'

/** The docs site's shell: two bars, a Rail at each side and the search, on react-router. */
export { default as ShellLayout, ShellTocContext, ShellFullHeightContext, ShellTocCollapsedContext, ShellNavCollapsedContext, ShellContentWidthContext, ShellSearchScopeContext, SHELL_SCROLL_ROOT, usePageMeta, usePageMetaValue, openShellSearch } from './ShellLayout.jsx'
export { ShellRailModeContext } from './ShellRail.jsx'
export { default as RightRail } from './ShellRightRail.jsx'
export { TagModeContext, useTagMode } from './tagMode.js'
import { registerRailPreset } from '@kolkrabbi/kol-component'
import ShellRailForPreset from './ShellRail.jsx'
registerRailPreset('workshop', ShellRailForPreset)
