/**
 * @kol/framework — shared KOL app shell.
 *
 * Site chrome (sidenav, page layout, theme toggle, footer, the page kit) consumed across
 * apps. SideNav takes its nav data as props (navTree) so the tree stays
 * app-local. CSS lives in src/styles: kol-framework.css
 * and kol-brand-color.css.
 */

/* the site frame — `SiteLayout` (2026-10-24, named for the rail variant it frames); `PageLayout` and `AppShell` are
 * its earlier names, aliases on the retirements ledger (`AppShell` dropped in 0.79.0) */
export { default as SiteLayout, default as PageLayout } from './SiteLayout.jsx'
export { ShellTocContext, ShellTocCollapsedContext } from './SiteLayout.jsx'
export { default as SideNav } from './SideNav.jsx'
/* MOVED to kol-component 2026-09-03 (editor-set-is-behind-its-source): its
 * EditorShell needs the same rails and cannot import this package. Re-exported
 * here under the name it has always had — this specifier stays valid. */
export { useDragResize } from '@kolkrabbi/kol-component'
export { default as ShellHeader, HEADER_ICON } from './ShellHeader.jsx'
export { default as ThemeToggle } from './ThemeToggle.jsx'
export { useTheme, applyTheme, getInitialTheme, THEME_STORAGE_KEY, THEME_BOOT_SCRIPT, installPointerFocus } from './theme.js'
/* the app loader's runtime half — the build half is `loaderApp()` in `@kolkrabbi/kol-framework/vite` */
export { hideLoaderApp, claimIntro, introClaimed, endIntro, releaseIntro } from './loaderApp.js'
export { default as Layout } from './Layout.jsx'
export { default as PageSection } from './PageSection.jsx'
export { default as PortalFooter } from './PortalFooter.jsx'
export { default as ScrollToTop } from './ScrollToTop.jsx'
export { default as PageHero, default as SubPageHero } from './PageHero.jsx'
/* a site's landing — the full-screen image, wash, mark and name (ArticleRendererHomeHeroSelection, 2026-10-28) */
export { default as SiteHero } from './SiteHero.jsx'
export { default as CategoryPage } from './CategoryPage.jsx'
/* the document page (plan-2026-10-28-document W5.2): a markdown file as `.kol-sheet`, the hover card for its links,
 * a folder of files as page rows */
export { default as MarkdownPage } from './MarkdownPage.jsx'
export { default as MarkdownBody, mediaKind, figureOf, headingId } from './MarkdownBody.jsx'
export { default as LinkPreview } from './LinkPreview.jsx'
export { default as documentTabs } from './documentTabs.js'
export { default as documentFiles } from './documentFiles.js'
/* a folder's index page — contents cards or a table, its files in Quick Look (moved from kol-styleguide 2026-10-31, LayoutGroup) */
export { default as DocumentIndex } from './DocumentIndex.jsx'
/* the contents card — a chapter as label · title · meta · arrow; the brand book's Chapters are these (2026-11-08) */
export { default as IndexCard } from './IndexCard.jsx'
/* a document page's header — the title (SectionText variant="document") over the tabs + menus row (2026-10-31) */
export { default as DocumentHeader } from './DocumentHeader.jsx'
export { default as documentLibrary, matchOriginals, kindAndTitle, libraryLinks, KINDS as DOCUMENT_KINDS, LANGS as DOCUMENT_LANGS } from './documentLibrary.js'

/* a website's frame — kolkrabbi.io's top bar, takeover menu, footer and cursor layer, carried verbatim
 * (LayoutsAndWebsiteLayout, 2026-10-28); what the site says comes in as props. Its intro is the site's own
 * `WebsiteIntroLoader` (kol-website apps/web/src/components/foundry/; the foundry package that carried it here retired
 * 2026-12-05); its ASCII cursor is kol-component's `AsciiCursor`. */
export { default as WebsiteLayout } from './website/WebsiteLayout.jsx'
export { default as WebsiteNavbar } from './website/Navbar.jsx'
export { default as TakeoverMenu } from './website/TakeoverMenu.jsx'
export { default as WebsiteFooter } from './website/Footer.jsx'
export { default as RouteLoader } from './website/RouteLoader.jsx'
export { CursorProvider, useCursor } from './website/CursorContext.jsx'
export { default as CursorOverlay } from './website/CursorOverlay.jsx'
export { default as CursorTrail } from './website/CursorTrail.jsx'
export { WorkViewProvider, useWorkView } from './website/WorkViewContext.jsx'
