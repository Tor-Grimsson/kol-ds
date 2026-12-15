/**
 * @kol/framework — shared KOL app shell.
 *
 * Site chrome (sidenav, page layout, theme toggle, footer, the page kit) consumed across
 * apps. SideNav takes its nav data as props (navTree) so the tree stays
 * app-local. CSS lives in src/styles: kol-framework.css
 * and kol-brand-color.css.
 */

export { default as SiteLayout, default as PageLayout } from './SiteLayout.jsx'
export { ShellTocContext, ShellTocCollapsedContext } from './SiteLayout.jsx'
export { default as SideNav } from './SideNav.jsx'
export { useDragResize } from '@kolkrabbi/kol-component'
export { default as ShellHeader, HEADER_ICON } from './ShellHeader.jsx'
export { default as ThemeToggle } from './ThemeToggle.jsx'
export { useTheme, applyTheme, getInitialTheme, THEME_STORAGE_KEY, THEME_BOOT_SCRIPT, installPointerFocus } from './theme.js'
export { hideLoaderApp, claimIntro, introClaimed, endIntro, releaseIntro } from './loaderApp.js'
export { default as Layout } from './Layout.jsx'
export { default as PageSection } from './PageSection.jsx'
export { default as PortalFooter } from './PortalFooter.jsx'
export { default as ScrollToTop } from './ScrollToTop.jsx'
export { default as PageHero, default as SubPageHero } from './PageHero.jsx'
export { default as SiteHero } from './SiteHero.jsx'
export { default as CategoryPage } from './CategoryPage.jsx'
export { default as MarkdownPage } from './MarkdownPage.jsx'
export { default as MarkdownBody, mediaKind, figureOf, headingId } from './MarkdownBody.jsx'
export { default as LinkPreview } from './LinkPreview.jsx'
export { default as documentTabs } from './documentTabs.js'
export { default as documentFiles } from './documentFiles.js'
export { default as DocumentIndex } from './DocumentIndex.jsx'
export { default as IndexCard } from './IndexCard.jsx'
export { default as DocumentHeader } from './DocumentHeader.jsx'
export { default as documentLibrary, matchOriginals, kindAndTitle, libraryLinks, KINDS as DOCUMENT_KINDS, LANGS as DOCUMENT_LANGS } from './documentLibrary.js'

export { default as WebsiteLayout } from './website/WebsiteLayout.jsx'
export { default as WebsiteNavbar } from './website/Navbar.jsx'
export { default as TakeoverMenu } from './website/TakeoverMenu.jsx'
export { default as WebsiteFooter } from './website/Footer.jsx'
export { default as RouteLoader } from './website/RouteLoader.jsx'
export { CursorProvider, useCursor } from './website/CursorContext.jsx'
export { default as CursorOverlay } from './website/CursorOverlay.jsx'
export { default as CursorTrail } from './website/CursorTrail.jsx'
export { WorkViewProvider, useWorkView } from './website/WorkViewContext.jsx'
