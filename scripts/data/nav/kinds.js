import { DEPRECATED } from './classification.js'

export const KINDS = ['component', 'alias', 'noUI', 'page']

export const NO_UI = [
  'CanvasZoomContext', 'MastheadContext', 'NavHiddenContext', 'SettingsToggleContext',
  'ShellContentWidthContext', 'ShellFullHeightContext', 'ShellNavCollapsedContext', 'ShellRailModeContext',
  'ShellSearchScopeContext', 'ShellTocCollapsedContext', 'ShellTocContext',
  'CursorProvider', 'RailSlotProvider', 'TagModeProvider', 'WorkViewProvider',
  'RouteLoader', 'ScrollToTop', 'TagModeGate',
  'Growth',
]

export const PAGES = [
  'AppClassic', 'ChassisHome', 'CatalogPage', 'CatalogSearch', 'CategoryPage', 'CategoryScreen', 'DocPage',
  'DocsCopyPage', 'DocsHome', 'DocsSite', 'ChassisEditor', 'EffectScreen', 'EntryScreen', 'HubHome', 'HubLanding', 'Layout', 'MarkdownPage',
  'MobileScreen', 'ModuleLayout', 'PageLayout', 'PageShell', 'RailLayout', 'ReaderPage', 'SearchPage', 'ShellLayout',
  'SignInPage', 'SiteLayout', 'SourceScreen', 'WebsiteLayout',
]

const noUI = new Set(NO_UI), pages = new Set(PAGES), aliases = new Set(DEPRECATED)

export const kindOf = (name) =>
  aliases.has(name) ? 'alias'
    : noUI.has(name) ? 'noUI'
    : pages.has(name) ? 'page'
    : 'component'
