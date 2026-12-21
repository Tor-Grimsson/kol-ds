/**
 * new-showcase.mjs — what the showcase shows, read from apps/showcase (plan-2026-12-16-small-kol-code 3.3).
 *
 * Shared by validate-roster.mjs and validate-preview-files.mjs. The old `showcase/` folder still runs
 * (`pnpm showcase:all`) but is not the truth, and nothing here reads it.
 *
 *   pages      `src/content/<slug>.md`: its frontmatter `parts:` and `examples:`
 *   examples   `src/examples/<slug>/<id>.jsx`, and the site's own files under `src/`
 *   shown      a part a page lists in `parts:`, or one an example imports
 *   drawn      a part an example imports, or one drawn inside a drawn part's own source (`<Name`)
 *
 * OFF_SHOWCASE is the written list of parts deliberately not on the showcase, each with its reason.
 * An alias with a row on the retirement ledger (docs/operations/01-release/04-retirements.md) needs no
 * entry: an old name is never shown.
 */
import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { join, relative, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseBarrelExports, isComponentName, folderOf } from './parse-barrel.mjs'

export const REPO = join(dirname(fileURLToPath(import.meta.url)), '../..')
const PKGS = join(REPO, 'packages')
export const SHOWCASE = join(REPO, 'apps/showcase/src')

/** Every component-shaped export of every package barrel: `{ pkg, name, src, file }`. */
export function barrelExports() {
  const out = []
  for (const pkg of readdirSync(PKGS)) {
    const src = join(PKGS, pkg, 'src')
    if (!existsSync(join(src, 'index.js'))) continue
    const files = {}
    const walk = (dir) => {
      for (const e of readdirSync(dir, { withFileTypes: true })) {
        const full = join(dir, e.name)
        if (e.isDirectory() && e.name !== 'node_modules') walk(full)
        else if (e.name === 'index.js') files[relative(src, full)] = readFileSync(full, 'utf8')
      }
    }
    walk(src)
    for (const { name, src: from } of parseBarrelExports(files)) {
      if (!isComponentName(name)) continue
      const base = join(src, from)
      const file = [base, `${base}.jsx`, `${base}.js`].find((f) => existsSync(f) && /\.jsx?$/.test(f)) ?? null
      out.push({ pkg, name, src: from, folder: folderOf(from), file })
    }
  }
  return out
}

/** A frontmatter list, written as `[a, b]` or as lines. */
function listOf(frontmatter, key) {
  const m = frontmatter.match(new RegExp(`^${key}:[ \\t]*(\\[.*\\])?[ \\t]*\\n((?:[ \\t]+-[ \\t]+.*(?:\\n|$))*)`, 'm'))
  if (!m) return []
  const items = m[1] ? m[1].slice(1, -1).split(',') : m[2].split('\n').map((l) => l.replace(/^\s*-\s*/, ''))
  return items.map((x) => x.trim()).filter(Boolean)
}

/** The names a file imports from `@kolkrabbi/*`, by name or by default from a part's own path. */
function importsOf(text) {
  const names = []
  for (const m of text.matchAll(/import\s+(?:(\w+)\s*,?\s*)?(?:\{([^}]*)\})?\s*from\s*'@kolkrabbi\/([^']+)'/g)) {
    if (m[1]) names.push(m[3].includes('/') ? m[3].split('/').pop() : m[1])
    for (const raw of (m[2] ?? '').split(',')) {
      const name = raw.replace(/\s+as\s+\w+$/, '').trim()
      if (name) names.push(name)
    }
  }
  return names
}

/** The new showcase, read from its files. */
export function readShowcase() {
  const pages = []
  for (const f of readdirSync(join(SHOWCASE, 'content')).filter((x) => x.endsWith('.md'))) {
    const text = readFileSync(join(SHOWCASE, 'content', f), 'utf8')
    const fm = text.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? ''
    pages.push({ slug: f.replace(/\.md$/, ''), parts: listOf(fm, 'parts'), examples: listOf(fm, 'examples') })
  }
  const exampleFiles = []
  const imported = new Set()
  const walk = (dir) => {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      const full = join(dir, e.name)
      if (e.isDirectory()) walk(full)
      else if (/\.jsx?$/.test(e.name)) {
        const rel = relative(SHOWCASE, full)
        if (rel.startsWith('examples/')) exampleFiles.push(rel)
        for (const n of importsOf(readFileSync(full, 'utf8'))) imported.add(n)
      }
    }
  }
  walk(SHOWCASE)
  const listed = new Set(pages.flatMap((p) => p.parts))
  return { pages, exampleFiles, imported, listed, shown: new Set([...listed, ...imported]) }
}

/** What the showcase draws: the parts its files import, and every part drawn inside one of them. */
export function drawnParts(exports, imported) {
  const fileOf = new Map(exports.filter((e) => e.file).map((e) => [e.name, e.file]))
  const drawn = new Set([...imported].filter((n) => fileOf.has(n)))
  const queue = [...drawn]
  while (queue.length) {
    const text = readFileSync(fileOf.get(queue.pop()), 'utf8')
    for (const m of text.matchAll(/<([A-Z]\w*)\b/g)) {
      if (fileOf.has(m[1]) && !drawn.has(m[1])) { drawn.add(m[1]); queue.push(m[1]) }
    }
  }
  return drawn
}

/** The aliases with a row on the retirement ledger. */
export function ledgerNames() {
  const text = readFileSync(join(REPO, 'docs/operations/01-release/04-retirements.md'), 'utf8')
  return new Set([...text.matchAll(/^\|\s*`([A-Za-z0-9_.-]+)`\s*\|/gm)].map((m) => m[1]))
}

const off = (names, why) => Object.fromEntries(names.split(/\s+/).filter(Boolean).map((n) => [n, why]))

/** Parts deliberately not on the new showcase, each with its reason. */
export const OFF_SHOWCASE = {
  ...off('ToolRailSlot', 'the old name of a ToolSplit with no menu, kept for one release'),
  ...off('A4Pages', 'a print part: content over A4 sheets, drawn by Folio\'s Resume and kol-branding\'s kit preview'),
  ...off(`ConstructionForm ConstructionFrameLine ConstructionGuide ConstructionAnchor ConstructionDimension ConstructionUnitBlock
    CurveOverlay IconPlate KeylineGuide FpsChip CodeCell CropOverlay OverlayShapeHandles OverlayGradientHandles OverlayLineSwell
    OverlayKineticElement OverlaySoftforms OverlayLetterTool OverlayCropChip FindBar StatusBar SelectionOverlay PageControls FieldRow
    StatusChip SpectrumControls WheelTriangle SpectrumGrid CompareGrid DocumentEditor CanvasStudio EditorShell TimeSet WindowFrame
    WindowGenerator SettingsDisclosure WindowPane WindowExport MotionWindow WindowColorModes ModalColorModes WindowFile WindowAssets
    WindowColor WindowSwatches WindowVersions WindowSaveAs WindowBatchExport WindowLayerEffects WindowBaking DeckSections TemplateWindow
    WindowNewSlide PresentChrome TunerScreenChrome WindowExportFrame GlyphCell GlyphArt RailResize RailResizeSplit EditBar FontBar
    StrokePanel FontWindow TypeScreenChrome TypeInfoLetter TypeInfoSelection RailRecipe WindowHistory WindowNavigator WindowOutput
    WindowStroke ModalRollScopes StepPicker EntryScreen CategoryScreen EffectScreen SourceScreen RailRandomiser WindowLineSwell
    LineSwellSettings PopoverStroke PopoverEffect PopoverStyles PopoverTypeSettings RailFind RailFile RailSchema PresentFrame
    RailPosition RailLayout RailAppearance RailHeaderActions RailPaintField RailForms RailCameraPoses RailEffectRow LeftRail
    RailPill RailTweaks KineticPanel EffectBody StackCards EffectChips EffectSourceCard RailModules RailRack HomeRail SearchPopover
    FolderCard TooltipMobile RailSwitcher SwitcherTools MediaPicker`,
  'a part of the design tools or of kol-fxr\'s screens taken into KOL; it comes with the tools, after Core (plan 2.53)'),
  ...off(`AnimatedTitle AssetGrid SectionHeader ExitPreview ProsePreview TiltCard SectionCardItem ContentCard ContentRow ContentCollection
    GalleryCarousel AsciiCursor GrowthLineStage SectionSplit SectionCards SectionCta SectionFaq SectionNewsletter FlipCard ProfileCard
    Graphic LiveDot SpecList Chip VariantsControl SizeOrDownload`,
  'a website or content part (kol-website and the site layouts); Blocks shows whole layouts, not these (plan 3.2)'),
  ...off(`MediaLibrary MediaInspector MediaLibraryExplorer SettingsMulti SettingsChipRow Kanban SortableGrid CollectionTable CalendarDay
    CalendarWeek CalendarMonth CalendarTimeline ShortcutsOverlay NavRail`,
  'an app\'s own panel or rail (media library, settings, boards, collections, the nav rail, the older calendar views); the apps draw it'),
  ...off('SettingsAccount MediaTileGallery',
    'a layout\'s own part: Blocks drew it in its settings window and media grid until Blocks kept the two sidebars only (plan-2026-12-20-menu-parts 4.4); the apps draw it'),
  ...off(`MobileScreen MobileNavBar MobileSettingsRow MobileLargeTitle MobileThumbnail MobileSectionHeader MobileEmptyState MobileTitlePill
    MobileFileRow MobileFileCard MobileNotification MobileAnnouncementCard`,
    'a phone app\'s own screen part; the phone apps draw it, PhoneRail shows the phone\'s rail'),
  ...off('MenuHead MenuFilter RailHint RailActions RailNav',
    'a member of a part on the showcase (Menu, Rail) that none of its examples uses yet'),
  ...off('RailSlotProvider ErrorBoundary Slot ConstructionScale MediaLibraryProvider AppItemMenuProvider ChessControlsProvider TagModeProvider WorkViewProvider CursorProvider RouteLoader',
    'a context, provider, loader or slot: draws nothing of its own'),
  ...off('EmblaNav', 'the arrows and dots of the carousels; drawn by Carousel and SectionHero'),
  ...off('IconToggle ViewToggle',
    'an old name kept for the repos that still import it (published kol-styleguide 0.33.0 for the toggles); Bezier and Toggle are shown'),
  ...off(`ChessAnalysisLayout ChessBoard ChessBoardWithControls ChessBoardWithSidebar ChessBoardFullscreen ChessSidebar GameArchiveTable
    NotationPanel PlaybackControls VariationTree AlternativeControlsMock SetupPanel PiecePalette GamePicker GamePaste MaterialSummary
    ChessEval ChessOpeningStrip ChessReviewSummary ChessClock ChessAutopsyRow ChessPiece ChessHero`,
  'kol-chess: the chess app\'s board, panels and analysis; apps/chess draws them'),
  ...off('StackHero ArticleHeader PortableTextRenderer AuthorLine ShareButtons SourcesReferences ParallaxShelf',
    'kol-content: blog and portfolio parts; kol-website draws them'),
  ...off(`DashMetricCard DashStackedBarCard DashChartCard DashListCard DashFeaturedCard DashAlertCard DashSlotCard DashTableCard RankedList
    DetailsOverlay ChangeBadge DeltaBadge Behaviours GoalsTable ColorKey RecordsTable SectionHead TaskCard SourceCard CaptureCard
    KanbanColumn ProjectCard ContinueCard LiveCard Candlestick DashboardGrid GridCard CalendarIcon MetricsDashboard`,
  'kol-dashboards: a dashboard\'s cards and frame; apps/metric draws them, the Chart page shows the charts'),
  ...off('DashboardWall', 'kol-dashboards: a whole screen for a big monitor; the Folio demo draws it at /dashboard (plan 6.4)'),
  ...off('Folio Rich ToolRow CommandPalette', 'kol-folio: the texts app and its writer; apps/folio runs it'),
  ...off(`SiteLayout Layout PageSection PortalFooter ScrollToTop PageHero SiteHero CategoryPage MarkdownPage DocumentIndex IndexCard
    DocumentHeader WebsiteLayout WebsiteNavbar TakeoverMenu WebsiteFooter CursorOverlay CursorTrail`,
  'kol-framework: a website\'s frame and pages; kol-website and apps/layouts draw them'),
  ...off('Growth', 'kol-growth: the growing line engine; it comes with the tools, after Core (plan 2.53)'),
  ...off(`Modulatable ModuleHeader ModuleFrame Scrubber RackCase RackRow RackSlot RackSlotArrows ModuleLayout ModuleControls
    ModuleRow ModuleJacks ModulePatch ModulePerf ModulePower ModuleAttenuator ModuleClock ModuleClockDivider ModuleColorizer
    ModuleComparator ModuleConsole ModuleConstant ModuleDelay ModuleDither ModuleEnvelope ModuleExpression ModuleFilter ModuleGenHifi
    ModuleGenLofi ModuleJoystick ModuleKaleidoscope ModuleLFO ModuleLife ModuleLineGen ModuleLogic ModuleMagneto ModuleMaths ModuleMixer
    ModuleModulatorGen ModuleMonitor ModuleMult ModuleNoise ModuleOscilloscope ModuleOutput ModulePen ModuleQuadVCA ModuleQuantizer
    ModuleRGBOscillator ModuleRadialGen ModuleRamp ModuleRaster ModuleRecorder ModuleReverb ModuleRingMod ModuleRuttEtra ModuleS2V
    ModuleSMX3 ModuleSVG ModuleSampleHold ModuleScaleOffset ModuleScope ModuleSequencer ModuleSlitEcho ModuleSwitch ModuleTransform
    ModuleV2S ModuleVCA ModuleWaveform ModuleWaveshaper ModuleWindow ModuleWireframe SignalScope SignalReference EnvelopeGenerator
    EnvelopeModeToggle`,
  'kol-hardware: the instrument rack, its frames and modules; the Analog page shows its panel controls, the rest comes with the tools'),
  ...off('Notes NotesCatalog NoteEditor NoteThumb', 'kol-notes: the notes tool; it reads its own client, so the app draws it'),
  ...off('TerminalRail TerminalEditor', 'kol-terminal: the terminal; it runs the host\'s own programs, so the app draws it'),
  ...off(`EditorRightRail RailTop RightRailTop RailPillRight DocumentCapsule ZoomReadout SceneBreadcrumb TopControlsBar PanelsRestore
    ReaderPage DocsRail DocsCards DocsTopRail DocsSearchField DocsHome DocsCopyPage AppCarousel ScreenLanding AppLanding DemoBar HomePhone
    ScreenActivity ScreenMirror ScreenSearch ScreenSettings ScreenLogIn ScreenFile DeckScreenChrome FloatActionMenu RailFlyout FooterStrip
    PeriodNav PageBleed WalkthroughPanel CatalogFile CatalogLibrary CatalogHome CatalogSearch BrowseControls BrowseBar BrowserTopBar
    CatalogPage CatalogGrid SettingsShortcuts AppHub HubHome AccountForm SignInPage HubSettings HubDev AppStudio StudioCreate
    StudioCreateAction StudioDetail`,
  'kol-shell: an app\'s own screen or frame (editor, docs site, hub, catalog, studio, phone screens); the apps draw them'),
  ...off(`DocumentationReader DocsArticle DocsHeader DocsFrontmatter DocTable DocFigure TagModeGate ExhibitSidebar ExhibitCard
    ExhibitLinkCard SearchPage ResultRow TagGraph TagModeContext TagModeOverlay TagPath`,
  'kol-workshop: the docs viewer, its shell and tag system; a docs site draws them'),
}

/** Two packages that export one name: a re-export of the owner's part, or two parts that share a name. */
export const SHARED_NAMES = {
  FlipCard: 're-export:kol-component',
  Card: 'namesake: kol-dashboards\' Card is the dashboard tile with its tabs and menu; kol-component\'s is the card after shadcn\'s',
  ShellTocContext: 'namesake: each shell keeps its own context on its own global key (kol-framework\'s site shell, kol-workshop\'s docs shell)',
  ShellTocCollapsedContext: 'namesake: each shell keeps its own context on its own global key (kol-framework\'s site shell, kol-workshop\'s docs shell)',
}
