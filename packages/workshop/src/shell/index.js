/**
 * @kolkrabbi/kol-workshop — shell.
 *
 * The docs-system shell: two-row header, collapsible nav sidebar, mobile
 * drawer, and the layout shell that wires them to react-router. ShellLayout
 * owns the TOC / full-height / TOC-collapsed contexts that pages register
 * against.
 */
export { default as ShellLayout } from './ShellLayout.jsx'
export { ShellTocContext, ShellFullHeightContext, ShellTocCollapsedContext, ShellNavCollapsedContext, ShellContentWidthContext, ShellSearchScopeContext, SHELL_SCROLL_ROOT, usePageMeta, usePageMetaValue, openShellSearch } from './ShellLayout.jsx'
export { default as ShellRail } from './ShellRail.jsx'
/** @deprecated ShellSidebar = ShellRail (2026-11-08, "if it comes to view form the sides ITS RAIL") — alias for the 30-day ledger */
export { default as ShellSidebar } from './ShellRail.jsx'
import { registerRailPreset } from '@kolkrabbi/kol-component'
import ShellRailForPreset from './ShellRail.jsx'
registerRailPreset('workshop', ShellRailForPreset)
export { ShellNavColumn } from './ShellLayout.jsx'
export { ShellRailModeContext } from './ShellRail.jsx'
export { default as RailSection } from './RailSection.jsx'
export { default as RailRow } from './RailRow.jsx'
export { default as RightRail } from './RightRail.jsx'
