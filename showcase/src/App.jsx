import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { TagModeProvider, DocumentationReader } from '@kolkrabbi/kol-workshop'
import { VAULT, VAULT_MODULES, TAG_INVENTORY, vaultDocHref, PHASE_LOG_INDEX } from './nav/vault.js'
import Home from './pages/Home'
import Lookup, { Start, LookupFoundations, LookupTaxonomy } from './pages/Lookup'
import PreviewFrame from './pages/PreviewFrame'
import Foundations from './pages/Foundations'
import FoundationsHome from './pages/FoundationsHome'
import FoundationsColor from './pages/FoundationsColor'
import FoundationsTypography from './pages/FoundationsTypography'
import FoundationsMono from './pages/FoundationsMono'
import FoundationsTones from './pages/FoundationsTones'
import FoundationsStyles from './pages/FoundationsStyles'
import FoundationsEffects from './pages/FoundationsEffects'
import IconsGallery from './pages/IconsGallery'
import { lazy, Suspense } from 'react'
import ComponentPage from './pages/ComponentPage'
import HardwareModules from './pages/HardwareModules'
import Components, { TierHome, FunctionHome, FamilyHome } from './pages/Components'
import Blocks from './pages/Blocks'
import BlockPage from './pages/BlockPage'
import BlockPreview from './pages/BlockPreview'
import Sets from './pages/Sets'
import SetPage from './pages/SetPage'
import SetPreview from './pages/SetPreview'
import Cards from './pages/Cards'
import CardPage from './pages/CardPage'
import CardPreview from './pages/CardPreview'
import Library, { Composition, Collection } from './pages/Library'
import WorkshopDocsPreview from './pages/WorkshopDocsPreview'
import Lobby from './pages/Lobby'
import References from './pages/References'
import ReferenceNode from './pages/ReferenceNode'
import ReferenceSlice from './pages/ReferenceSlice'
import { TemplatesHome, TemplatePage, BlocksHome as TemplateBlocksHome, BlockPage as TemplateBlockPage } from './pages/Templates'
import Search from './pages/Search'
import DocsIndex from './pages/DocsIndex'
import StylesIndex from './pages/StylesIndex'
import GuidesHome from './pages/GuidesHome'
import GroupBy from './pages/GroupBy'
import Development from './pages/Development'
import { TagGraphPage, TagsPage, IndexPage } from './pages/DevTools'
import Packages, { PackagePage, PackageTier, PackageChangelog } from './pages/Packages'
import { DevTools, DevRecords } from './pages/DevChapters'
import OpenQuestions, { OpenQuestionsRound } from './pages/OpenQuestions'
import Quarantine from './pages/Quarantine'
import Demo from './pages/Demo'
import Apps, { AppLayer } from './pages/Apps'
import AppHome from './pages/AppHome'
import ShellChrome from './lib/ShellChrome.jsx'
import { useFrontmatter } from './lib/frontmatter.jsx'
import MdxDoc from './lib/MdxDoc.jsx'
import * as TypeRolesDoc from './docs/type-roles.mdx'
import * as MenusDoc from './docs/menus.mdx'
import * as LoadersDoc from './docs/loaders.mdx'
import * as ShellLayoutDoc from './docs/shell-and-layout.mdx'

/**
 * ONE chrome, mounted ONCE (2026-07-30). Every page below ShellChrome is
 * content only — no page imports a layout. The old model (11 pages importing
 * DocLayout, 3 importing TopBar) put the same decision in fourteen files and
 * they drifted; the industry-standard shape is a layout route with pages
 * rendering into its Outlet, which is what this is.
 *
 * Bare routes stay OUTSIDE the layout: the block/set previews are the src of
 * the resizable iframes and must render chrome-less by definition.
 */
function VaultReader({ docsIndex = '/docs' }) {
  const show = useFrontmatter('page')
  return (
    <DocumentationReader
      inventory={VAULT}
      modules={VAULT_MODULES}
      docHref={vaultDocHref}
      routes={{ docsIndex, components: '/components' }}
      showFrontmatter={show}
    />
  )
}

function MovedRedirect({ from, to }) {
  const { pathname } = useLocation()
  return <Navigate to={pathname.replace(from, to)} replace />
}

function GuideRedirect() {
  const { pathname } = useLocation()
  return <Navigate to={pathname.replace(/^\/docs\//, '/styles/')} replace />
}

export default function App() {
  return (
    <Routes>
      <Route path="/modules/preview/:slug" element={<BlockPreview />} />
      <Route path="/components/preview/:name" element={<PreviewFrame />} />
      <Route path="/blocks/*" element={<MovedRedirect from="/blocks" to="/modules" />} />
      <Route path="/sets/preview/:slug" element={<SetPreview />} />
      <Route path="/cards/preview/:slug" element={<CardPreview />} />

      <Route
        element={
          <TagModeProvider inventory={TAG_INVENTORY} docHref={vaultDocHref}>
            <ShellChrome />
          </TagModeProvider>
        }
      >
        <Route path="/" element={<Home />} />
        <Route path="/foundations" element={<FoundationsHome />} />
        <Route path="/foundations/tokens" element={<Foundations />} />
        <Route path="/foundations/color" element={<FoundationsColor />} />
        <Route path="/foundations/typography" element={<FoundationsTypography />} />
        <Route path="/foundations/mono" element={<FoundationsMono />} />
        <Route path="/foundations/tones" element={<FoundationsTones />} />
        <Route path="/foundations/styles" element={<FoundationsStyles />} />
        <Route path="/foundations/effects" element={<FoundationsEffects />} />
        <Route path="/icons/brand" element={<Navigate to="/icons" replace />} />
        <Route path="/icons/:set?" element={<IconsGallery />} />
        <Route path="/icons/:set/:group" element={<IconsGallery />} />
        <Route path="/library" element={<Library />} />
        <Route path="/composition" element={<Composition />} />
        <Route path="/collection" element={<Collection />} />
        <Route path="/components" element={<Components />} />
        <Route path="/components/group-by" element={<GroupBy />} />
        <Route path="/components/tier/:tier" element={<TierHome />} />
        <Route path="/components/function/:fn" element={<FunctionHome />} />
        <Route path="/components/family/:family" element={<FamilyHome />} />
        <Route path="/components/modules" element={<HardwareModules />} />
        <Route path="/components/:slug" element={<ComponentPage />} />
        <Route path="/modules" element={<Blocks />} />
        <Route path="/templates" element={<TemplatesHome />} />
        <Route path="/templates/blocks" element={<TemplateBlocksHome />} />
        <Route path="/templates/blocks/:slug" element={<TemplateBlockPage />} />
        <Route path="/templates/:slug" element={<TemplatePage />} />
        <Route path="/modules/category/:cat" element={<Blocks />} />
        <Route path="/modules/:slug" element={<BlockPage />} />
        <Route path="/cards" element={<Cards />} />
        <Route path="/cards/category/:cat" element={<Cards />} />
        <Route path="/cards/:slug" element={<CardPage />} />
        <Route path="/sets" element={<Sets />} />
        <Route path="/sets/family/*" element={<MovedRedirect from="/sets/family" to="/packages" />} />
        <Route path="/sets/:slug" element={<SetPage />} />
        <Route path="/quarantine" element={<Quarantine />} />
        <Route path="/references" element={<References />} />
        <Route path="/references/components" element={<ReferenceSlice slug="components" />} />
        <Route path="/references/tokens" element={<ReferenceSlice slug="tokens" />} />
        <Route path="/references/tokens/:concern" element={<ReferenceSlice slug="tokens" />} />
        <Route path="/references/classes" element={<ReferenceSlice slug="classes" />} />
        <Route path="/references/classes/:concern" element={<ReferenceSlice slug="classes" />} />
        <Route path="/references/:name" element={<ReferenceNode />} />
        <Route path="/search/:view?" element={<Search />} />
        <Route path="/search/tags" element={<TagsPage />} />
        <Route path="/search/graph" element={<TagGraphPage />} />
        <Route path="/search/index" element={<IndexPage />} />
        <Route path="/packages" element={<Packages />} />
        <Route path="/packages/tier/:tier" element={<PackageTier />} />
        <Route path="/packages/:dir" element={<PackagePage />} />
        <Route path="/packages/:dir/changelog" element={<PackageChangelog />} />
        <Route path="/development" element={<Development />} />
        <Route path="/development/tools" element={<DevTools />} />
        <Route path="/development/records" element={<DevRecords />} />
        <Route path="/development/tag-graph" element={<Navigate to="/search/graph" replace />} />
        <Route path="/development/tags" element={<Navigate to="/search/tags" replace />} />
        <Route path="/development/index" element={<Navigate to="/search/index" replace />} />
        <Route path="/development/packages/*" element={<MovedRedirect from="/development/packages" to="/packages" />} />
        <Route path="/development/log" element={<Navigate to={vaultDocHref(PHASE_LOG_INDEX.id)} replace />} />
        <Route path="/development/log/:docId" element={<VaultReader docsIndex="/development/log" />} />
        <Route path="/development/open-questions" element={<OpenQuestions />} />
        <Route path="/development/open-questions/:round" element={<OpenQuestionsRound />} />
        <Route path="/library/start" element={<Start />} />
        <Route path="/library/start/:docId" element={<VaultReader docsIndex="/library/start" />} />
        <Route path="/library/lookup" element={<Lookup />} />
        <Route path="/library/lookup/foundations" element={<LookupFoundations />} />
        <Route path="/library/lookup/taxonomy" element={<LookupTaxonomy />} />
        <Route path="/library/lookup/:docId" element={<VaultReader docsIndex="/library/lookup" />} />
        <Route path="/apps" element={<Apps />} />
        <Route path="/apps/layer/:layer" element={<AppLayer />} />
        <Route path="/app/:name" element={<AppHome />} />
        <Route path="/docs" element={<DocsIndex />} />
        <Route path="/styles" element={<StylesIndex />} />
        <Route path="/styles/guides" element={<GuidesHome />} />
        <Route path="/styles/shell-and-layout" element={<MdxDoc module={ShellLayoutDoc} />} />
        <Route path="/styles/menus" element={<MdxDoc module={MenusDoc} />} />
        <Route path="/styles/loaders" element={<MdxDoc module={LoadersDoc} />} />
        <Route path="/styles/type-roles" element={<MdxDoc module={TypeRolesDoc} />} />
        {['shell-and-layout', 'menus', 'loaders', 'type-roles'].map((g) => <Route key={g} path={`/docs/${g}`} element={<GuideRedirect />} />)}
        <Route path="/documentation" element={<Navigate to="/docs" replace />} />
        <Route path="/documentation/:docId" element={<VaultReader />} />
        {import.meta.env.DEV && <Route path="/lobby/*" element={<Lobby />} />}
      </Route>
      <Route path="/workshop-docs/*" element={<WorkshopDocsPreview />} />
      {import.meta.env.DEV && <Route path="/demo" element={<Demo />} />}
    </Routes>
  )
}
