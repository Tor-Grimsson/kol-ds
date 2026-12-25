import { DEPRECATED } from './classification.js'
import { FAMILY_BY_NAME } from './families.js'

export const KINDS = ['component', 'alias', 'showcase', 'noUI', 'page']

export const NO_UI = [
  'CanvasZoomContext', 'MastheadContext', 'NavHiddenContext', 'SettingsToggleContext',
  'ShellContentWidthContext', 'ShellFullHeightContext', 'ShellNavCollapsedContext', 'ShellRailModeContext',
  'ShellSearchScopeContext', 'ShellTocCollapsedContext', 'ShellTocContext',
  'ChessControlsProvider', 'CursorProvider', 'RailSlotProvider', 'TagModeProvider', 'WorkViewProvider',
  'RouteLoader', 'ScrollToTop', 'TagModeGate',
  'Growth',
]

export const PAGES = [
  'AppShell', 'CatalogHome', 'CatalogPage', 'CatalogSearch', 'CategoryPage', 'CategoryScreen', 'ChessAnalysisLayout', 'DocPage',
  'DocsCopyPage', 'DocsHome', 'EditorShell', 'EffectScreen', 'EntryScreen', 'HubHome', 'HubLanding', 'Layout', 'MarkdownPage',
  'MobileScreen', 'ModuleLayout', 'PageLayout', 'PageShell', 'RailLayout', 'ReaderPage', 'SearchPage', 'ShellLayout',
  'SignInPage', 'SiteLayout', 'SourceScreen', 'WebsiteLayout',
]

const noUI = new Set(NO_UI), pages = new Set(PAGES), aliases = new Set(DEPRECATED)

export const kindOf = (name) =>
  aliases.has(name) ? 'alias'
    : FAMILY_BY_NAME[name]?.[0] === 'Showcase' ? 'showcase'
    : noUI.has(name) ? 'noUI'
    : pages.has(name) ? 'page'
    : 'component'
