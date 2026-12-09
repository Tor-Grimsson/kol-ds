/**
 * classification.js — THE hand-authored classification layer, validated for
 * completeness by `pnpm validate:roster` (scripts/validate-roster.mjs).
 *
 * Plain data, no Vite/DOM imports — the CI gate imports this file directly.
 * The contract (docs/documentation/03-components/00-taxonomy.md):
 *   - every roster component has exactly one Tier and one Function;
 *   - absence is an ERROR (red build), never a silent default;
 *   - a key here that matches no barrel export is ALSO an error (rot both ways).
 *
 * TIERS is only consulted for packages whose src/ is flat (no atoms/molecules/
 * organisms folders) — kol-component's tiers come from its folder structure.
 */

/* ── Tier (flat packages only; plural = sidebar category keys). Values from
 *    the 2026-07-15 classification sweep — mechanical nesting test applied
 *    per component; organism = page-region judgment call, justifications in
 *    the playbook arc. ──────────────────────────────────────────────────── */
export const TIERS = {
  /* kol-framework's DocumentIndex (kol-styleguide, which aliased it, left for kol-branding 2026-12-05) */
  DocumentIndex: 'organisms',
  /* kol-content */
  SourcesReferences: 'atoms',
  /* WorkViewToggle: atom→molecule 2026-07-15 — now nests SearchInput (expanding) */
  WorkViewToggle: 'molecules',
  PortableTextRenderer: 'molecules', AuthorLine: 'molecules',
  ShareButtons: 'molecules', StackHero: 'organisms', ArticleHeader: 'organisms', ParallaxShelf: 'organisms',
  /* kolkrabbi.io's article renderer, carried (2026-10-28) */
  StickyNavCard: 'molecules',
  /* a site's landing (2026-10-28) */
  SiteHero: 'organisms',
  /* a document page's header — title over the tabs + menus row (2026-10-31) */
  DocumentHeader: 'organisms',
  ScrollDriftGallery: 'organisms',
  /* kol-store */
  PriceDisplay: 'atoms', PrintGridCardGsap: 'atoms',
  PrintBuyButton: 'molecules',
  ProductDetailLayout: 'organisms', DiagonalMarqueeRiver: 'organisms', PrintsGrid: 'organisms',
  /* kol-chess */
  /* a board is pieces arranged; the piece is the atom (user ruling 2026-10-01) */
  ChessBoard: 'molecules', ChessPiece: 'atoms',
  NotationPanel: 'molecules', PlaybackControls: 'molecules', VariationTree: 'molecules',
  ChessAnalysisLayout: 'organisms', ChessBoardWithControls: 'organisms',
  ChessBoardWithSidebar: 'organisms', ChessBoardFullscreen: 'organisms',
  ChessSidebar: 'organisms', GameArchiveTable: 'organisms', AlternativeControlsMock: 'organisms',
  ChessHero: 'organisms',
  /* rail blocks — AlternativeControlsMock's parts, barrel-exported 0.5.2 */
  SetupPanel: 'molecules', PiecePalette: 'molecules', GamePicker: 'molecules',
  MaterialSummary: 'molecules',
  /* kol-dashboards */
  /* THE CARDS ARE NOT ATOMS (the showcase review W18, 2026-09-30 — user: "dash* these are built using
   * nested element, how are they atoms?"). A card is a header, a value, a trend: molecules, beside
   * their sibling cards. The grid and its cell paint nothing of their own: utilities, the layout
   * wrappers' shelf. Sparkline is one line — the dashboards' only atom. */
  DashMetricCard: 'molecules', DashStackedBarCard: 'molecules', DashSlotCard: 'molecules',
  Sparkline: 'atoms', DashboardGrid: 'utilities', GridCard: 'utilities', DashTooltip: 'molecules',
  DashChartCard: 'molecules', DashListCard: 'molecules', DashFeaturedCard: 'molecules',
  DashAlertCard: 'molecules', DashTableCard: 'molecules',
  Histogram: 'molecules', Candlestick: 'molecules', ScatterPlot: 'molecules',
  LineChart: 'molecules', DonutChart: 'molecules', Heatmap: 'molecules', CalendarHeatmap: 'molecules', CalendarScale: 'atoms',
  /* the card set (DashboardCardSet, 2026-11-03): a card, its rows and its tiles are assemblies; the expanded
   * view is an overlay surface */
  Card: 'molecules', RankedList: 'molecules', StatTiles: 'molecules', DetailsOverlay: 'organisms',
  /* the float cards (float-everything W7 · W10, 2026-11-04): every card is an assembly of nameable parts — a head,
   * rows, a pill, a progress line; a column holding cards is still a card-sized unit, not a region. The three charts
   * are single drawings beside Sparkline: a key, a row of bars, one bar. */
  SectionHead: 'molecules', FoldedHead: 'molecules', TaskCard: 'molecules',
  SourceCard: 'molecules', CaptureCard: 'molecules', KanbanColumn: 'molecules', ProjectCard: 'molecules',
  LinkCard: 'molecules', CoverTile: 'molecules', ContinueCard: 'molecules', AssetRow: 'molecules',
  LiveCard: 'molecules', NoteCard: 'molecules', PositionBlock: 'molecules',
  Legend: 'atoms', WeeklyBars: 'atoms', ProportionBar: 'atoms',
  /* the metric page's parts (W5.1, 2026-11-04): a badge, a dot key, an icon, a bar are atoms; a tile row, a head, a
   * table of goals, a chart with its key are assemblies; a map, a trend, a funnel and the explorer are single
   * drawings with their own state; the TopStats card and the behaviours card hold whole bodies */
  ChangeBadge: 'atoms', DeltaBadge: 'atoms', ColorKey: 'atoms', CalendarIcon: 'atoms', SegmentBar: 'atoms',
  MetricTiles: 'molecules', ChartHead: 'molecules', GoalsTable: 'molecules', RecordsTable: 'molecules', ChartWithLegend: 'molecules',
  TrendChart: 'molecules', WorldMap: 'molecules', FunnelChart: 'molecules', JourneyExplorer: 'organisms',
  TopStats: 'organisms', Behaviours: 'organisms',
  MetricsDashboard: 'organisms',
  /* kol-workshop */
  /* RailSection is a MOLECULE (user ruling 2026-10-01): a toggle, a link, a count and a body —
   * nameable parts working as one unit. The note below is how it was read until then. */
  /* (was) RailSection is an ATOM by the placement test: it renders one row and its
   * children slot, composes no KOL component (the chevron is injected), and
   * previews in isolation. It is the rail LADDER — every rail header at every
   * step comes from it (2026-08-01). */
  /* The two sidebars compose RailSection and RailRow — the RightRail precedent below (W18). */
  /* the left rail's column: a slot frame that paints only its seam — EditorShell's shelf (2026-10-02) */
  ShellNavColumn: 'utilities',
  ShellRail: 'molecules', WorkshopDefaultRail: 'molecules', RailSection: 'molecules', RailRow: 'atoms',
  /* RightRail is a MOLECULE: it composes RailSection and RailRow, which is the
   * nesting test. THE right rail for every route — it replaced two components
   * that disagreed about which sections exist (2026-08-01). */
  RightRail: 'molecules',
  TagModeGate: 'molecules', WorkshopRail: 'molecules',
  ShellLayout: 'modules', DocumentationReader: 'organisms', SearchPage: 'organisms', ResultRow: 'molecules',
  /* Exhibit sections — the scaffold a workshop section is declared against, so
   * the next one is content only. ExhibitCard and ExhibitLinkCard are ATOMS by
   * the placement test (each paints alone and composes no KOL component);
   * ExhibitSidebar is a MOLECULE by the nesting test (RailSection + RailRow +
   * DocsToc, the RightRail precedent); the two page scaffolds are ORGANISMS. */
  ExhibitCard: 'atoms',
  /* ExhibitLinkCard renders a Tag since the chip unification — it composes, so it is a molecule (W18) */
  ExhibitLinkCard: 'molecules',
  ExhibitSidebar: 'molecules',
  ExhibitOverview: 'organisms', ExhibitPage: 'organisms',
  /* DocKit — the Doc* composer family over kol-doc-* roles (0.1.8) */
  DocHeader: 'molecules', DocSection: 'molecules', DocTable: 'molecules', DocFigure: 'molecules',
  /* ── Atomic tiers for the packages that had none (2026-09-30 — the user's ruling on the
   *    names audit: every component sits on the atomic ladder; ownership is the Package view).
   *    Same tests as kol-component: an atom paints and stands alone, a molecule nests atoms,
   *    an organism is a page region, a utility has no face of its own. ── */
  /* kol-workshop */
  TagPath: 'atoms',
  /* kol-framework — was split fw-chrome / fw-structure by ownership */
  ThemeToggle: 'atoms',
  SideNav: 'organisms', ShellHeader: 'organisms', PortalFooter: 'organisms', CategoryPage: 'organisms',
  PageHero: 'organisms', PageSection: 'organisms',
  /* the document page (plan-2026-10-28-document W5.2) */
  MarkdownPage: 'organisms', MarkdownBody: 'organisms', LinkPreview: 'molecules', IndexCard: 'molecules',
  /* kol-shell */
  VectorLoader: 'atoms',
  TabStrip: 'molecules', TouchDeviceOverlay: 'molecules',
  SettingsColophon: 'molecules', SettingsLinks: 'molecules', SettingsShortcuts: 'molecules',
  NavRail: 'organisms', AppFloatNav: 'organisms', AccountForm: 'molecules', WindowSignIn: 'organisms', SettingsAccount: 'organisms', WalkthroughPanel: 'organisms',
  /* the float chrome (float-everything W5 · W9, 2026-11-04) */
  Timecode: 'atoms', ZoomReadout: 'atoms', SceneBreadcrumb: 'atoms', CanvasHint: 'atoms', SelectionMeasure: 'atoms', StatusStrip: 'atoms',
  ToolRail: 'molecules', ToolRailSlot: 'molecules', DocumentCapsule: 'molecules', GlobalActions: 'molecules', PanelsRestore: 'molecules', ReaderBar: 'molecules', ProgressDock: 'molecules',
  RailTrigger: 'molecules', RailFlyout: 'molecules', RailDisplayControls: 'molecules', AccountFooter: 'molecules', Breadcrumb: 'molecules', FooterStrip: 'molecules', PeriodNav: 'molecules', DataStatus: 'molecules',
  PropertyRail: 'organisms', TopControlsBar: 'organisms', FloatActionMenu: 'molecules', EditorRightRail: 'organisms', RightRailTop: 'organisms', RailPillRight: 'molecules', AppLanding: 'organisms', DemoBar: 'molecules', DocsTopRail: 'organisms', DocsSearchField: 'molecules', DocsHome: 'organisms', DocsCopyPage: 'atoms',
  /* the app's menu bar (plan-2026-11-05-float-editor W1.1) */
  MenuBar: 'organisms',
  SettingsScaffold: 'organisms', HubSettings: 'organisms', HubSettingsRail: 'organisms', ReaderPage: 'organisms', DocsRail: 'organisms', DocsCards: 'molecules', HubDev: 'organisms', HubHome: 'organisms',
  DeckScreenChrome: 'organisms',
  CatalogPage: 'organisms', CatalogFile: 'organisms', CatalogLibrary: 'organisms', CatalogHome: 'organisms', AppHub: 'modules', AppStudio: 'modules', StudioCreate: 'organisms', StudioDetail: 'organisms', StudioCreateAction: 'atoms', CatalogGrid: 'molecules',
  PageShell: 'modules',
  /* kol-fxr's phone screens and their frame (plan-2026-12-08-ds-owns-the-ui 3.2) */
  MobileScreen: 'organisms', MobileNavBar: 'molecules', MobileSettingsRow: 'molecules', AppCarousel: 'organisms', ScreenLanding: 'organisms',
  HomePhone: 'organisms', ScreenActivity: 'organisms', ScreenMirror: 'organisms', ScreenSearch: 'organisms', ScreenSettings: 'organisms', ScreenLogIn: 'organisms', ScreenFile: 'organisms',
  /* the page frames, Modules on the ladder (user ruling 2026-11-03, taxonomy § The ladder) */
  SiteLayout: 'modules', WebsiteLayout: 'modules',
  /* kol-hardware — the panel tier: a rack control is an atom of ITS ladder */
  /* control + label + value is a molecule (user ruling 2026-10-01) — Fader draws all three */
  Fader: 'molecules', Toggle: 'atoms', RockerSwitch: 'atoms', FlipToggle: 'atoms',
  IconButton: 'atoms', JackSocket: 'atoms', PanelLabel: 'atoms',
  /* LED had a function but no tier — the all-caps name read as a data export and hid it (W19) */
  LED: 'atoms',
  LabeledJack: 'molecules', ModuleHeader: 'molecules', EnvelopeModeToggle: 'molecules',
  SignalScope: 'molecules', SignalReference: 'molecules',
  ParamSheet: 'organisms', ModuleFrame: 'organisms', ChannelStrip: 'organisms', EnvelopeGenerator: 'organisms',
  FlipCard: 'utilities',
  /* the rack (2026-10-01): the case is a region, a row paints its rails, a slot paints nothing */
  RackCase: 'organisms', RackRow: 'molecules', RackSlot: 'utilities', RackSlotArrows: 'molecules', KnobCv: 'molecules', SliderCv: 'molecules', IconButtonSelect: 'molecules', ModuleLayout: 'organisms', ModuleControls: 'molecules', ModuleRow: 'molecules', ModuleJacks: 'molecules', PatchCableOverlay: 'organisms', ModulePatch: 'organisms', ModuleAttenuator: 'organisms', ModuleClock: 'organisms', ModuleClockDivider: 'organisms', ModuleColorizer: 'organisms', ModuleComparator: 'organisms', ModuleConsole: 'organisms', ModuleConstant: 'organisms', ModuleDelay: 'organisms', ModuleDither: 'organisms', ModuleEnvelope: 'organisms', ModuleExpression: 'organisms', ModuleFilter: 'organisms', ModuleGenHifi: 'organisms', ModuleGenLofi: 'organisms', ModuleJoystick: 'organisms', ModuleKaleidoscope: 'organisms', ModuleLFO: 'organisms', ModuleLife: 'organisms', ModuleLineGen: 'organisms', ModuleLogic: 'organisms', ModuleMagneto: 'organisms', ModuleMaths: 'organisms', ModuleMixer: 'organisms', ModuleModulatorGen: 'organisms', ModuleMonitor: 'organisms', ModuleMult: 'organisms', ModuleNoise: 'organisms', ModuleOscilloscope: 'organisms', ModuleOutput: 'organisms', ModulePen: 'organisms', ModuleQuadVCA: 'organisms', ModuleQuantizer: 'organisms', ModuleRGBOscillator: 'organisms', ModuleRadialGen: 'organisms', ModuleRamp: 'organisms', ModuleRaster: 'organisms', ModuleRecorder: 'organisms', ModuleReverb: 'organisms', ModuleRingMod: 'organisms', ModuleRuttEtra: 'organisms', ModuleS2V: 'organisms', ModuleSMX3: 'organisms', ModuleSVG: 'organisms', ModuleSampleHold: 'organisms', ModuleScaleOffset: 'organisms', ModuleScope: 'organisms', ModuleSequencer: 'organisms', ModuleSlitEcho: 'organisms', ModuleSwitch: 'organisms', ModuleTransform: 'organisms', ModuleV2S: 'organisms', ModuleVCA: 'organisms', ModuleWaveform: 'organisms', ModuleWaveshaper: 'organisms', ModuleWindow: 'organisms', ModuleWireframe: 'organisms', ModulePerf: 'organisms', ModulePower: 'organisms',
  /* plan 19 of kol-mirror (2026-10-28): the transport's face and the patchable control */
  TimeStrip: 'organisms', Scrubber: 'molecules', Modulatable: 'utilities',
  /* kol-notes */
  NoteThumb: 'molecules',
  NoteEditor: 'organisms', Notes: 'organisms', NotesCatalog: 'organisms',
  /* kol-folio */
  Folio: 'organisms',
  Rich: 'organisms', ToolRow: 'organisms', CommandPalette: 'organisms',
  /* kol-framework's website frame (LayoutsAndWebsiteLayout, 2026-10-28) — the bar, its takeover, the footer; the cursor layer */
  WebsiteNavbar: 'organisms', TakeoverMenu: 'organisms', WebsiteFooter: 'organisms',
  /* the time set (2026-10-29) — kol-component organisms, by folder; listed for the function below */
  CursorOverlay: 'utilities', CursorTrail: 'utilities',
  /* the Specimen kit (type-ramp plan 7.5, 2026-11-14): the four from the foundry package (retired 2026-12-05) under the Specimen names, then the Figma family;
     the showcase's own copy since kol-styleguide left for kol-branding (2026-12-05) */
  SpecimenSample: 'atoms', SpecimenHeader: 'molecules',
  SpecimenSheet: 'organisms', SpecimenFooterGroup: 'molecules', SpecimenDisplay: 'molecules', SpecimenFontCard: 'atoms',
  SpecimenFontSheet: 'organisms', SpecimenRamp: 'organisms', SpecimenRampSection: 'molecules', SpecimenRampRow: 'atoms',
}

/* ── Function: closed set — action, input, display, feedback, navigation,
 *    wayfinding, overlay, media, structure, utility ───────────────────────── */
export const FUNCTIONS_BY_NAME = {
  CloseButton: 'action',
  /* the app tier, shipped once (ShellHomeSystem, 2026-08-27) */
  SettingsMulti: 'input', CatalogPage: 'structure', CatalogFile: 'structure', CatalogLibrary: 'structure', CatalogHome: 'structure', SettingsShortcuts: 'display', SettingsLinks: 'wayfinding', SettingsColophon: 'display', TouchDeviceOverlay: 'overlay', useTouchPrimary: 'utility',
  /* component + framework (migrated verbatim from registry.js FUNCTION_MAP) */
  Button: 'action', ButtonGrip: 'action', ThemeToggle: 'action',
  Input: 'input', Textarea: 'input', Slider: 'input', SliderStops: 'input', Stepper: 'input',
  QuantityInput: 'input', PropertyInput: 'input',
  ToggleSwitch: 'input', ToggleCheckbox: 'input', ToggleBracket: 'input', IconToggle: 'input', IconPlate: 'display', CompareGrid: 'display', ConstructionForm: 'display', FpsChip: 'display',
  SegmentedToggle: 'input', ViewToggle: 'input', Dropdown: 'input',
  LabeledControl: 'input', Label: 'input',
  /* kolbox's Link and GroupLabel, new 2026-11-18 (plan-2026-11-18-kolbox-system W31.2) */
  Link: 'action', DividerLabel: 'structure',
  /* the open documents' strip (Figma's tab strip in kolbox, 2026-11-22) */
  TabsDocument: 'navigation',
  /* a document's find bar and status bar, new 2026-11-22 (Folio on kolbox) */
  FindBar: 'input', StatusBar: 'display',
  /* kolbox's DropdownStepper, Toast and SwatchGrid, new 2026-11-18 (W31.2 batch 4) */
  DropdownStepper: 'input', Toast: 'feedback', SwatchGrid: 'input', toast: 'utility',
  Badge: 'display', Kbd: 'display', Slot: 'display', Tag: 'display', Pill: 'display', Avatar: 'display',
  /* the float parts (float-everything W2 · W3 · W4, 2026-11-04) */
  /* type-ramp plan 6.3, 6.8 */
  Chip: 'display', SectionHeader: 'structure', SectionFooter: 'structure',
  Delta: 'display', LiveDot: 'display', SizeChip: 'display', ValueField: 'display',
  FieldPair: 'input', PasswordInput: 'input', InputMode: 'input', InlineAddRow: 'input', LinkAddRow: 'input', ColorField: 'input',
  PanelsMenu: 'overlay', ModalHeader: 'overlay', WorkspaceSwitcher: 'input', AccountMenu: 'overlay',
  /* float-everything W6 · W8 (0.335.0) */
  /* the generator settings window's new controls (plan-2026-11-05-float-editor W7.2) */
  SettingsRamp: 'input', SettingsPoint: 'input', SettingsLights: 'input', SettingsFieldMap: 'display',
  SummaryLine: 'display', NoticeBanner: 'display', NavDrawer: 'navigation',
  TreeRow: 'navigation', NavRow: 'navigation', FlyoutRow: 'navigation', TocRow: 'navigation', LayerRow: 'input', IndexRow: 'display', TaskRow: 'input',
  /* float-everything W11 — calendar + reader (0.336.0) */
  CalendarTimeline: 'display', CalendarMonth: 'display', CalendarWeek: 'display', CalendarDay: 'display',
  ReadingColumn: 'display', ReadingHighlight: 'display', ReadingActions: 'action', ReadingChapterNav: 'navigation',
  ReadingContents: 'navigation', ReadingPanel: 'overlay', ReadingNotes: 'input', ReadingSettings: 'input', ReadingOverview: 'display', ReadingContinue: 'display',
  ColorSwatch: 'display', SwatchTile: 'display', SwatchCaption: 'display', TypeTester: 'input', TransparentX: 'display', CodeBlock: 'display',
  Table: 'display', FileTable: 'display', SectionLabel: 'display', IconLoader: 'display', IconFrame: 'display',
  RecordManager: 'display', FieldRow: 'input', OptionRow: 'input', StatusChip: 'input',
  SideNav: 'navigation', ExitPreview: 'navigation',
  Tooltip: 'overlay', InTooltip: 'overlay', PanelShell: 'overlay', MenuItem: 'overlay', MenuList: 'overlay',
  MenuDropdownItem: 'overlay', MenuDropdownDivider: 'overlay',
  MenuDropdownNest: 'overlay', FullscreenOverlay: 'overlay',
  /* the Menu* family (metric Round 4, 2026-10-31) */
  Menu: 'overlay', MenuTrigger: 'overlay', MenuPanel: 'overlay', MenuRow: 'overlay', MenuDivider: 'overlay',
  MenuLabel: 'overlay', MenuFlyout: 'overlay', MenuFilter: 'overlay', MenuDatePicker: 'overlay', MenuMore: 'overlay',
  QuadrantSync: 'overlay',
  Image: 'media', Carousel: 'media', Graphic: 'media', AssetPlaceholder: 'media', FileIcon: 'media', QuickLookFrame: 'media', MediaTile: 'media',
  RowMenuButton: 'action',
  EmblaNav: 'navigation', MediaPlayer: 'media',
  MediaViewer: 'media', MediaTileGallery: 'media', MediaGalleryModes: 'media', Figure: 'media',
  MediaLibrary: 'media', MediaPicker: 'media', MediaLibraryProvider: 'utility',
  MediaLibraryExplorer: 'media',
  ContextMenu: 'overlay', useContextMenu: 'utility', AppItemMenuProvider: 'utility',
  OverlayGlassPanel: 'display', EmptyState: 'feedback',
  TextFold: 'display',
  BackgroundVideo: 'media', AssetGrid: 'structure', FeatureSplit: 'structure',
  CurveOverlay: 'input', Knob: 'input',
  TabsRow: 'navigation', TabChips: 'navigation', MultiSelect: 'input',
  ContentFilters: 'wayfinding', DropdownTagFilter: 'wayfinding', PageControls: 'wayfinding',
  CommandOverlay: 'wayfinding', Rail: 'wayfinding',
  DocsToc: 'wayfinding', AsciiCursor: 'wayfinding',
  WorkViewToggle: 'wayfinding', ShellHeader: 'wayfinding', PortalFooter: 'wayfinding',
  PriceDisplay: 'display', ProsePreview: 'display',
  SpecList: 'display',
  ShapeDropdown: 'action', SplitToolButton: 'action', ToolPalette: 'action', ErrorBoundary: 'feedback',
  SearchInput: 'input',
  Combobox: 'input', ModalDialog: 'overlay', ModalShell: 'overlay', ResizeHandle: 'action', CalendarHeatmap: 'display', CalendarScale: 'display',
  FramedMediaBand: 'media', FullBleedHero: 'structure', CardFeatureItem: 'structure', SectionCardItem: 'structure',
  SectionText: 'display', SectionHero: 'structure', SectionSplit: 'structure', SectionCards: 'structure', SectionCta: 'structure', SectionFaq: 'structure', InspectorSection: 'structure',
  FeaturesCardSection: 'structure', CtaGlobal: 'structure', NewsletterBand: 'input', SectionNewsletter: 'structure',
  BentoCard: 'display', TiltBento: 'display', ProfileCard: 'display', FeaturedCarousel: 'media', GrowthLineStage: 'display',
  TiltCard: 'display', AnimatedTitle: 'display',
  LoaderOverlay: 'overlay',
  SpectrumControls: 'input', SwatchControls: 'input', ColorInputRow: 'input', ColorPickerPopover: 'input', SearchPopover: 'input', HomeRail: 'navigation',
  ColorRamp: 'display', SpectrumGrid: 'display',
  ArticleHeader: 'structure', ImageBlock: 'media', VideoBlock: 'media', StickyNavCard: 'navigation', SiteHero: 'structure', DocumentHeader: 'structure',
  PortableTextRenderer: 'display', StackHero: 'structure',
  SourcesReferences: 'display',
  GalleryCarousel: 'media', ParallaxShelf: 'media',
  ProductDetailLayout: 'structure', DiagonalMarqueeRiver: 'media', ScrollDriftGallery: 'media',
  /* the canvas family (2026-10-23): the artboard and the dotted surface, one engine under both */
  CanvasEditor: 'structure', CanvasStudio: 'structure', Canvas: 'structure', SelectionOverlay: 'overlay', EditorShell: 'structure', AlignmentGrid: 'input',
  Divider: 'structure', Section: 'structure', Accordion: 'structure', ButtonGroup: 'structure',
  AccordionPanel: 'structure', PageSection: 'structure',
  SubPageHero: 'structure', PageHero: 'structure',
  TagPath: 'display',
  useReveal: 'utility', useScrollSpy: 'utility', useDragResize: 'utility', usePointerSort: 'utility',
  usePrefersReducedMotion: 'utility', useTilt: 'utility', usePlayback: 'utility', parseFrontmatter: 'utility', readCover: 'utility',
  useCoarsePointer: 'utility', useLongPress: 'utility', useInViewAttention: 'utility', usePlaceholders: 'utility',
  useAxisAnimation: 'utility', useChartTooltip: 'utility', useCountUp: 'utility',
  /* Named-export hooks — ungated until 2026-08-15: the parser pushed
   * `export { default as useX }` but dropped `export { useX }`, so the same
   * hook was gated or invisible depending on its export shape. */
  useModal: 'utility', usePopover: 'utility', useEyedropper: 'utility',
  useMediaLibrary: 'utility', useChessControls: 'utility', useTheme: 'utility', useStyle: 'utility',
  useNavHidden: 'utility', useRailSlot: 'utility', RailSlotProvider: 'utility', useMasthead: 'utility', AppFloatNav: 'navigation', AccountForm: 'input', WindowSignIn: 'overlay', SettingsAccount: 'input', useSettingsToggle: 'utility', useGrabEdge: 'utility', useTagMode: 'utility', usePageMeta: 'utility', usePageMetaValue: 'utility',
  /* the float chrome (float-everything W5 · W9, 2026-11-04) */
  Timecode: 'display', ZoomReadout: 'display', SceneBreadcrumb: 'wayfinding', CanvasHint: 'display', SelectionMeasure: 'display', StatusStrip: 'feedback',
  ToolRail: 'input', ToolRailSlot: 'action', PropertyRail: 'input', AppLanding: 'structure', DemoBar: 'feedback', DocsTopRail: 'navigation', DocsSearchField: 'input', DocsHome: 'display', DocsCopyPage: 'action', EditorRightRail: 'input', RightRailTop: 'action', RailPillRight: 'action', RailTop: 'utility', RAIL_ZOOM: 'utility', DocumentCapsule: 'navigation', GlobalActions: 'action', TopControlsBar: 'navigation', PanelsRestore: 'action',
  ReaderBar: 'navigation', ProgressDock: 'navigation', RailTrigger: 'navigation', RailFlyout: 'navigation', RailDisplayControls: 'action',
  AccountFooter: 'display', Breadcrumb: 'wayfinding', FooterStrip: 'display', PeriodNav: 'navigation', DataStatus: 'feedback',
  FloatActionMenu: 'overlay',
  /* the one float Rail shell (plan-2026-11-12-float-system W4.1) — kol-component, re-exported by kol-shell */
  RailFloat: 'structure', RailHeader: 'structure', // its header (plan-2026-11-12-float-rails-figma W4.1)
  RailSwitcher: 'navigation', // the narrow rail that switches spaces (plan-2026-11-20-kolbox-everything-left W1.1)
  SwitcherTools: 'navigation', // a screen's own tools drawn in the RailSwitcher's slot (RailSwitcherSlotsAndLit 2026-12-09)
  Header: 'structure', ButtonSplit: 'action', MenuFloat: 'overlay', MenuFloatRows: 'navigation', // the one header · the split action (plan-2026-11-12-one-header W1.1 · W4.1)
  MenuBar: 'navigation', ReaderPage: 'structure', DocsRail: 'navigation', DocsCards: 'navigation',

  /* component gaps closed 2026-07-15 (Modal/Popover keys removed — they were
   * never barrel exports; the real system parts are rostered instead) */
  ActionButton: 'action', SizeOrDownload: 'action', SortHeader: 'input', SortControls: 'input', CopyButton: 'action', ColumnBrowser: 'wayfinding', KindPreview: 'media', PlaybackBar: 'media', DocPage: 'display', PopoverPanel: 'overlay', SettingsPanel: 'overlay',
  PaletteHarmonyWheel: 'input',
  /* content-card system (2026-08-15) */
  ContentText: 'display', ContentMedia: 'media', ContentCard: 'display',
  ContentRow: 'display', ContentItem: 'display', ContentCollection: 'structure',
  /* the canvas viewport's zoom seam (editor-set-is-behind-its-source, 2026-09-03) */
  PanZoomViewport: 'structure', CanvasZoomContext: 'utility', useFps: 'utility', useCanvasViewport: 'utility', ConstructionScale: 'utility',
  CanvasRuler: 'display', CanvasGuides: 'display', useFrameGeom: 'utility', niceStep: 'utility', ticksFor: 'utility',
  /* editor-panels-the-held-specs A6 (2026-09-03) */
  XYPad: 'input', InspectorRail: 'structure',
  /* lobby OriginPicker (kol-fxr, 2026-10-31) */
  OriginPicker: 'input',
  /* lobby kol-fxr plan 51 4.4 (2026-10-31) */
  BezierPathEditor: 'input', FunctionPlot: 'display', ParamBindDot: 'input',
  PathNodeOverlay: 'overlay', CropOverlay: 'overlay', OverlayShapeHandles: 'overlay', OverlayGradientHandles: 'overlay', OverlayLineSwell: 'overlay', OverlayKineticElement: 'overlay', OverlaySoftforms: 'overlay', OverlayLetterTool: 'overlay', OverlayCropChip: 'overlay',
  LayerStack: 'structure', AddLayerButton: 'action', BLEND_MODES: 'utility',
  StepList: 'structure',
  TimelineDock: 'input', sampleTrack: 'utility', TIMELINE_EASINGS: 'utility',
  SettingsSections: 'structure',
  MediaInspector: 'overlay',
  svgToPngBlob: 'utility', inlineFontFaces: 'utility', embedFontFace: 'utility', downloadBlob: 'utility', useHistory: 'utility',
  CurveEditor: 'input', CURVE_KINDS: 'utility', defaultCurveFor: 'utility',
  DocumentEditor: 'input',
  KeyframeEditor: 'input', KEYFRAME_EASES: 'utility', DEFAULT_KEYFRAMES: 'utility',
  TYPE_LABELS: 'utility', BOOL_OP_LABELS: 'utility', SHAPE_KIND_LABELS: 'utility', labelForLayer: 'utility', rowLabelForLayer: 'utility', findLayerDeep: 'utility',
  pathD: 'utility', pathBounds: 'utility', shiftNode: 'utility', normalizePath: 'utility', scalePathNodes: 'utility', normalizePathRings: 'utility', rotatePathNodes: 'utility', dist: 'utility', nearestSegmentT: 'utility', splitSegment: 'utility', smoothNode: 'utility',
  /* the structural-fork hook (ColumnBrowserStackMode, 2026-09-03) */
  useMediaQuery: 'utility', useRailKey: 'utility', useRailKeys: 'utility', useFloatPresence: 'utility',
  /* framework */
  AppShell: 'structure', PageLayout: 'structure', SiteLayout: 'structure', WebsiteLayout: 'structure', CategoryPage: 'structure',
  MarkdownPage: 'structure', MarkdownBody: 'structure', mediaKind: 'utility', figureOf: 'utility', headingId: 'utility', LinkPreview: 'overlay', IndexCard: 'navigation', documentTabs: 'utility', documentFiles: 'utility',
  DocumentIndex: 'structure',
  /* DocumentLibraryAndBoardParts (2026-10-29) */
  FileQuickLook: 'overlay', Kanban: 'display', SortableGrid: 'display', ProgressBar: 'feedback',
  /* a page's variants (OneVariantsControl, 2026-10-29 — catalog's VariantsButton, shipped) */
  VariantsControl: 'input',
  /* the time set — a project's phases and checkpoints in time (TimeSetAndSiteRailFade, 2026-10-29) */
  TimeSet: 'display', useScrollFade: 'utility',
  /* kol-framework's website frame (2026-10-28) */
  WebsiteNavbar: 'navigation', TakeoverMenu: 'navigation', WebsiteFooter: 'wayfinding',
  CursorOverlay: 'utility', CursorTrail: 'utility', useCursor: 'utility', useWorkView: 'utility',
  /* content */
  AuthorLine: 'display', ShareButtons: 'action',
  /* store */
  PrintsGrid: 'structure', PrintGridCardGsap: 'media', PrintBuyButton: 'action',
  /* chess */
  ChessAnalysisLayout: 'structure', ChessBoard: 'display', ChessBoardWithControls: 'display',
  ChessBoardWithSidebar: 'display', ChessBoardFullscreen: 'display', ChessSidebar: 'action',
  GameArchiveTable: 'display', NotationPanel: 'display',
  PlaybackControls: 'action', VariationTree: 'display', AlternativeControlsMock: 'action',
  ChessPiece: 'media', ChessHero: 'display',
  SetupPanel: 'action', PiecePalette: 'input', GamePicker: 'input',
  MaterialSummary: 'display', useChessKeyboardShortcuts: 'utility',
  /* kol-hardware — hardware panel controls (KolControlsPackage 2026-09-01; renamed from kol-controls 2026-09-27) */
  Fader: 'input', Toggle: 'input', FlipToggle: 'input', LED: 'feedback',
  IconButton: 'action',
  PanelLabel: 'structure', ModuleHeader: 'structure', JackSocket: 'input', LabeledJack: 'input',
  RockerSwitch: 'input', ParamSheet: 'overlay',
  EnvelopeGenerator: 'input', SignalScope: 'display', SignalReference: 'display',
  EnvelopeModeToggle: 'input', useEnvelopeGenerator: 'utility',
  TimeStrip: 'display', Scrubber: 'input', Modulatable: 'input', useExpressionValue: 'utility', useFloating: 'utility', useTransport: 'utility', useTransportNow: 'utility', useTransportPlaying: 'utility',
  ModuleFrame: 'structure', ChannelStrip: 'structure', FlipCard: 'structure',
  RackCase: 'structure', RackRow: 'structure', RackSlot: 'structure', RackSlotArrows: 'input', KnobCv: 'input', SliderCv: 'input', IconButtonSelect: 'input', ModuleLayout: 'structure', PatchCableOverlay: 'overlay', ModulePatch: 'display', ModuleAttenuator: 'display', ModuleClock: 'display', ModuleClockDivider: 'display', ModuleColorizer: 'display', ModuleComparator: 'display', ModuleConsole: 'display', ModuleConstant: 'display', ModuleDelay: 'display', ModuleDither: 'display', ModuleEnvelope: 'display', ModuleExpression: 'display', ModuleFilter: 'display', ModuleGenHifi: 'display', ModuleGenLofi: 'display', ModuleJoystick: 'display', ModuleKaleidoscope: 'display', ModuleLFO: 'display', ModuleLife: 'display', ModuleLineGen: 'display', ModuleLogic: 'display', ModuleMagneto: 'display', ModuleMaths: 'display', ModuleMixer: 'display', ModuleModulatorGen: 'display', ModuleMonitor: 'display', ModuleMult: 'display', ModuleNoise: 'display', ModuleOscilloscope: 'display', ModuleOutput: 'display', ModulePen: 'display', ModuleQuadVCA: 'display', ModuleQuantizer: 'display', ModuleRGBOscillator: 'display', ModuleRadialGen: 'display', ModuleRamp: 'display', ModuleRaster: 'display', ModuleRecorder: 'display', ModuleReverb: 'display', ModuleRingMod: 'display', ModuleRuttEtra: 'display', ModuleS2V: 'display', ModuleSMX3: 'display', ModuleSVG: 'display', ModuleSampleHold: 'display', ModuleScaleOffset: 'display', ModuleScope: 'display', ModuleSequencer: 'display', ModuleSlitEcho: 'display', ModuleSwitch: 'display', ModuleTransform: 'display', ModuleV2S: 'display', ModuleVCA: 'display', ModuleWaveform: 'display', ModuleWaveshaper: 'display', ModuleWindow: 'display', ModuleWireframe: 'display', ModulePerf: 'display', ModulePower: 'display',
  /* dashboards */
  DashMetricCard: 'display', DashStackedBarCard: 'display', DashChartCard: 'display',
  DashListCard: 'display', DashFeaturedCard: 'display', DashAlertCard: 'feedback',
  DashSlotCard: 'display', DashTableCard: 'display',
  Histogram: 'display', Candlestick: 'display', ScatterPlot: 'display', LineChart: 'display',
  DonutChart: 'display', Sparkline: 'display', Heatmap: 'display',
  DashboardGrid: 'structure', GridCard: 'structure', DashTooltip: 'overlay',
  Card: 'structure', RankedList: 'display', StatTiles: 'display', DetailsOverlay: 'overlay',
  /* the float cards (2026-11-04) */
  SectionHead: 'structure', FoldedHead: 'navigation', TaskCard: 'display',
  SourceCard: 'feedback', CaptureCard: 'display', KanbanColumn: 'structure', ProjectCard: 'display',
  LinkCard: 'navigation', CoverTile: 'media', ContinueCard: 'display', AssetRow: 'display',
  LiveCard: 'display', NoteCard: 'display', PositionBlock: 'display',
  Legend: 'display', WeeklyBars: 'display', ProportionBar: 'display',
  ChangeBadge: 'display', DeltaBadge: 'display', ColorKey: 'display', CalendarIcon: 'display', SegmentBar: 'display',
  MetricTiles: 'display', ChartHead: 'structure', GoalsTable: 'display', RecordsTable: 'display', ChartWithLegend: 'display',
  TrendChart: 'display', WorldMap: 'display', FunnelChart: 'display', JourneyExplorer: 'display',
  TopStats: 'display', Behaviours: 'display',
  MetricsDashboard: 'display',
  /* workshop */
  ShellLayout: 'structure', ShellNavColumn: 'structure', ShellRail: 'navigation', DocumentationReader: 'display', SearchPage: 'navigation', ResultRow: 'navigation',
  RailSection: 'navigation', RailRow: 'navigation', RightRail: 'navigation',
  DocHeader: 'structure', DocSection: 'structure', DocTable: 'display', DocFigure: 'structure',
  TagModeGate: 'overlay', WorkshopRail: 'navigation', WorkshopDefaultRail: 'navigation',
  ExhibitCard: 'display', ExhibitLinkCard: 'navigation', ExhibitSidebar: 'navigation',
  ExhibitOverview: 'structure', ExhibitPage: 'structure',
  /* shell — the app-shell set (2026-08-14) */
  NavRail: 'navigation', TabStrip: 'navigation',
  PageShell: 'structure', SettingsScaffold: 'structure', AppHub: 'structure', AppStudio: 'structure', StudioCreate: 'structure', StudioDetail: 'display', StudioCreateAction: 'action', CatalogGrid: 'structure', HubHome: 'structure', HubSettings: 'structure', HubSettingsRail: 'overlay', HubDev: 'structure',
  PageHeader: 'wayfinding',
  WalkthroughPanel: 'overlay', ShortcutsOverlay: 'overlay',
  VectorLoader: 'display',
  /* notes — kol-notes (2026-09-27): notes as a tool */
  Notes: 'structure', NotesCatalog: 'wayfinding', NoteEditor: 'input', NoteThumb: 'display',
  Folio: 'structure', Rich: 'input', ToolRow: 'action', CommandPalette: 'action', useSKey: 'utility', useSettings: 'utility',
  SpecimenSample: 'display', SpecimenHeader: 'structure',
  SpecimenSheet: 'structure', SpecimenFooterGroup: 'structure', SpecimenDisplay: 'display', SpecimenFontCard: 'display',
  SpecimenFontSheet: 'display', SpecimenRamp: 'display', SpecimenRampSection: 'display', SpecimenRampRow: 'display',
  /* kol-fxr's type lab, lifted (plan-2026-12-08-ds-owns-the-ui 3.2) */
  GlyphCell: 'input', GlyphArt: 'display', GLYPH_LABELS: 'utility', labelFill: 'utility', midCut: 'utility',
  RailResize: 'utility', useRailResize: 'utility', RailResizeSplit: 'structure',
  EditBar: 'navigation', FontBar: 'navigation', narrowGlyphs: 'utility', glyphPickTitle: 'utility', GLYPH_FILTERS: 'utility',
  StrokePanel: 'input', STROKE_ENDS: 'utility', STROKE_JOINS: 'utility', TransformationsPanel: 'input',
  FontWindow: 'overlay', TypeScreenChrome: 'structure', FONT_TAB: 'utility', TypeInfoLetter: 'input', TypeInfoSelection: 'input', RailRecipe: 'structure', RailForms: 'structure', RailCameraPoses: 'input', RailEffectRow: 'input', RailFind: 'structure', RailFile: 'structure', RailAct: 'input', RailHeadAct: 'input', RailHeadSplit: 'input', RailDim: 'utility', RailField: 'input', RailFieldMode: 'input', RailAlignment: 'input', RailPosition: 'structure', RailSizeRow: 'input', RailLayout: 'structure', RailAppearance: 'structure', RailHeaderActions: 'input', RailPaintField: 'input', RailStrokeLine: 'input',
  DeckScreenChrome: 'structure', DECK_TOOLS: 'utility', DECK_SWITCHER_TOOLS: 'utility', DeckSections: 'input', TemplateWindow: 'overlay', WindowNewSlide: 'overlay', PresentChrome: 'media', PresentFrame: 'media',
  TunerScreenChrome: 'structure', WindowExportFrame: 'overlay',
  /* kol-fxr's editor windows, popovers and the randomiser, lifted (plan-2026-12-08-ds-owns-the-ui 3.2) */
  WindowHistory: 'navigation', WindowNavigator: 'navigation', WindowOutput: 'input', WindowStroke: 'input',
  ModalRollScopes: 'overlay', StepPicker: 'overlay', EntryScreen: 'overlay', CategoryScreen: 'overlay', EffectScreen: 'overlay',
  SourceScreen: 'overlay', useSheetFrame: 'utility', RailRandomiser: 'input', WindowLineSwell: 'overlay', LineSwellSettings: 'input',
  PopoverStroke: 'overlay', EndPointSelect: 'input', PopoverEffect: 'overlay', PopoverPaint: 'overlay', PopoverSolid: 'overlay', PopoverStyles: 'overlay', PopoverTypeSettings: 'overlay',
  /* kol-fxr's tool windows, lifted (plan-2026-12-08-ds-owns-the-ui 3.2): the frame, the pane, and the windows on them */
  WindowFrame: 'overlay', THIN_SCROLL: 'utility', WindowPane: 'overlay', WindowExport: 'overlay', MotionWindow: 'overlay',
  WindowColorModes: 'overlay', ModalColorModes: 'overlay', PaletteBody: 'input', WindowFile: 'overlay', WindowAssets: 'overlay', WindowColor: 'overlay', WindowSwatches: 'overlay', WindowVersions: 'overlay', WindowGenerator: 'overlay', WindowSaveAs: 'overlay',
  WindowBatchExport: 'overlay', WindowLayerEffects: 'overlay', WindowBaking: 'feedback',
  /* kol-fxr's rails, cards and panels, lifted (plan-2026-12-08-ds-owns-the-ui 3.2) */
  FolderCard: 'display', LeftRail: 'navigation', RailPill: 'navigation', RailTweaks: 'input', KineticPanel: 'input',
  EffectBody: 'input', EFFECT_TABS: 'utility', StackCards: 'input', EffectChips: 'input', EffectSourceCard: 'media',
  RailModules: 'navigation', RailRack: 'input',
  /* kol-fxr's phone kit and screens (plan-2026-12-08-ds-owns-the-ui 3.2) */
  MobileLargeTitle: 'display', MobileThumbnail: 'media', MobileSectionHeader: 'wayfinding', MobileEmptyState: 'feedback', MobileTitlePill: 'action',
  TooltipMobile: 'feedback', MobileFileRow: 'navigation', MobileFileCard: 'navigation', MobileNotification: 'display', MobileAnnouncementCard: 'feedback',
  MobileActionsPill: 'action', MobileScreen: 'structure', MobileNavBar: 'navigation', MobileSettingsRow: 'input', AppCarousel: 'navigation',
  ScreenLanding: 'navigation', HomePhone: 'structure', ScreenActivity: 'structure', ScreenMirror: 'structure', ScreenSearch: 'structure',
  ScreenSettings: 'structure', ScreenLogIn: 'structure', ScreenFile: 'structure',
}

/* ── Exempt: exports that are deliberately NOT roster rows ─────────────────
 * name → reason ('member-of:Parent' | 'non-component' | 'loader' |
 * 're-export:@kolkrabbi/kol-x'). The gate accepts these; anything not
 * exported anymore is an error here too. 're-export:*' entries stay on the
 * roster under their OWNING package (dedup drops the re-exporting copy). */
export const EXEMPT = {
  /* ONE Knob (2026-10-02): kol-hardware's export is kol-component's Knob at `variant="panel"`, kept on
   * the path the racks import — a deprecated wrapper, on the ledger */
  Knob: 're-export:@kolkrabbi/kol-component',
  /* ONE FlipCard (2026-10-29, DocumentLibraryAndBoardParts): kol-component's; kol-hardware keeps the racks' path */
  FlipCard: 're-export:@kolkrabbi/kol-component',
  AssetGrid: 're-export:@kolkrabbi/kol-component', FeatureSplit: 're-export:@kolkrabbi/kol-component',
  ProsePreview: 're-export:@kolkrabbi/kol-component', SpectrumGrid: 're-export:@kolkrabbi/kol-component',
  /* shell — the keymap sheet moved to kol-component 2026-09-28; kol-shell re-exports it */
  ShortcutsOverlay: 're-export:@kolkrabbi/kol-component',
  /* the one nav rail moved to kol-component 2026-10-22; kol-shell re-exports these */
  NavRail: 're-export:@kolkrabbi/kol-component', VectorLoader: 're-export:@kolkrabbi/kol-component', useRailSlot: 're-export:@kolkrabbi/kol-component',
  /* the breadcrumb moved to kol-component 2026-12-03 (user ruling: a control, not a frame); kol-shell re-exports it */
  Breadcrumb: 're-export:@kolkrabbi/kol-component',
  /* the dock's slot followed it the same day (ToolRailSlotToComponent) */
  ToolRailSlot: 're-export:@kolkrabbi/kol-component',
  /* growth — the engine's sim class, plain JS; its stage is kol-component's GrowthLineStage */
  Growth: 'non-component',
  /* chess */
  ChessControlsProvider: 'non-component',
  /* workshop — contexts, providers, single-parent doc/tag sub-parts */
  ShellTocContext: 'non-component', ShellFullHeightContext: 'non-component', ShellContentWidthContext: 'non-component',
  ShellTocCollapsedContext: 'non-component', ShellNavCollapsedContext: 'non-component', ShellSearchScopeContext: 'non-component', ShellRailModeContext: 'non-component', TagModeProvider: 'non-component',
  DocsArticle: 'member-of:DocumentationReader', DocsHeader: 'member-of:DocumentationReader',
  DocsFrontmatter: 'member-of:DocumentationReader',
  TagModeOverlay: 'member-of:TagModeGate', TagGraph: 'member-of:TagModeOverlay',
  useExhibitToc: 'non-component',
  /* shell — namesake twins (NOT re-exports: the app-tier component shares a
   * name with a different site/dashboard-tier component; both stay on the
   * roster under their own package) + contexts + single-parent sub-parts */
  AppShell: 'namesake:framework-site-shell vs shell-app-shell',
  GridCard: 'namesake:dashboards-grid-cell vs shell-A4-card',
  NavHiddenContext: 'non-component', RailTop: 'non-component', RAIL_ZOOM: 'non-component',
  RailSlotProvider: 'non-component',
  MastheadContext: 'non-component',
  SettingsToggleContext: 'non-component',
  PageBleed: 'member-of:PageShell',
  LabeledControlSection: 'member-of:SettingsPanel', SettingsRow: 'member-of:SettingsPanel', SettingsSwitch: 'member-of:SettingsPanel', SettingsChoice: 'member-of:SettingsPanel',
  SettingsChipRow: 'member-of:SettingsPanel', SettingsFooter: 'member-of:SettingsPanel',
  /* the generator settings window's rows (plan-2026-11-05-float-editor W7.2) — shown on Dialog's settings variant; the five
     controls that are new shapes (ramp, range, point, lights, field map) have their own pages */
  SettingsGroup: 'member-of:ModalDialog', SettingsGrid: 'member-of:ModalDialog',
  SettingsRampHead: 'member-of:SettingsRamp', SettingsDisclosure: 'member-of:ModalDialog',
  /* the rail kit (RailKit 2026-10-24): the parts of a Rail's content; RailSection · RailRow are aliases of the two above */
  RailTabs: 'member-of:Rail', RailHint: 'member-of:Rail', RailActions: 'member-of:Rail', RailFoot: 'member-of:Rail', RailNav: 'member-of:Rail', RailSection: 'member-of:Rail', RailRow: 'member-of:Rail',
  AudioTile: 'member-of:KindPreview', VideoTile: 'member-of:KindPreview', DocFrontmatter: 'member-of:DocPage',
  /* component — headless system parts + single-parent sub-parts */
  ModalProvider: 'non-component',
  HueStrip: 'member-of:SpectrumControls', SBSquare: 'member-of:SpectrumControls',
  WheelTriangle: 'member-of:SpectrumControls', AlphaStrip: 'member-of:SpectrumControls',
  KeylineGuide: 'member-of:IconPlate',
  ModuleControls: 'member-of:ModuleLayout', ModuleRow: 'member-of:ModuleLayout', ModuleJacks: 'member-of:ModuleLayout',
  ConstructionFrameLine: 'member-of:ConstructionForm', ConstructionGuide: 'member-of:ConstructionForm', ConstructionAnchor: 'member-of:ConstructionForm',
  ConstructionDimension: 'member-of:ConstructionForm', ConstructionUnitBlock: 'member-of:ConstructionForm',
  KbdKeys: 'member-of:Kbd',
  MenuScroll: 'member-of:Menu', MenuHead: 'member-of:Menu', ToastHost: 'member-of:Toast', PopoverLayer: 'member-of:PopoverPanel',
  SwatchStack: 'member-of:SwatchControls', EyedropPick: 'member-of:SwatchControls',
  CanvasFrame: 'member-of:CanvasEditor',
  StudioCreateAction: 'member-of:StudioCreate',
}

/* ── Off-roster lists (moved from registry.js so the CI gate can import
 *    them without touching Vite-bound modules) ───────────────────────────── */

/* Route wrappers / behaviors / loaders — documented on /docs pages.
 * Providers/contexts render nothing themselves — a card would always be a
 * ghost; their story lives on the pages of the components they power. */
export const DOCS_ONLY = [
  'Layout', 'PageLayout', 'AppShell', 'ScrollToTop', 'IconLoader', 'Graphic',
  /* the website frame and what it provides (2026-10-28): a frame, like SiteLayout; providers and the no-op RouteLoader render nothing */
  'CursorProvider', 'WorkViewProvider', 'RouteLoader',
  'ChessControlsProvider', 'ModalProvider', 'ShellTocContext', 'ShellTocCollapsedContext', 'ShellNavCollapsedContext', 'ShellContentWidthContext', 'ShellSearchScopeContext',
]

/* Deprecated aliases / merged-away exports. Story lives on the survivor's page. */
export const DEPRECATED = [
  'QuantityStepper',
  /* MenuKolbox = MenuFolio = Menu (plan-2026-11-29-one-set-fold, aliases until 2026-12-29) */
  'MenuKolbox', 'MenuFolio',
  /* the settings window's pass-through wrappers, each now rendering its base (2026-11-12, plan-2026-11-12-one-header W6.1, LAW 17:
     "whats the point of taking a base, and wrapping it and adding nothing") */
  'SettingsCell', 'SettingsSlider', 'SettingsRange', 'SettingsSelect', 'SettingsSegmented', 'SettingsToggle', 'SettingsText',
  /* ShellSidebar = ShellRail, WorkshopSidebar = WorkshopRail, WorkshopDefaultSidebar = WorkshopDefaultRail (2026-11-08, user: "if it comes to view form the sides ITS RAIL") */
  /* Dialog = ModalDialog (2026-11-12, the family word leads) */
  'Dialog',
  /* FloatModule = RailFloat (2026-11-12, the family word leads) */
  'FloatModule',
  'ShellSidebar',
  /* Icon = IconLoader (2026-11-08, user: "rename icon to iconloader that is the fucking name") */
  'Icon',
  /* kol-component's RailSection = LabeledControlSection, RailRow = SettingsRow (2026-11-08, user: "I never approved the rename"); kol-workshop's own RailSection/RailRow are different components and stay */
  'RailSection', 'RailRow',
  /* QuickLookHeader = ModalHeader (2026-11-08, user: "are you both accounting for default and float?"): one modal header */
  'QuickLookHeader',
  /* SegmentedToggle = ButtonGroup layout="joined" (2026-11-06, plan-2026-11-06-buttons-page 2.7) */
  'SegmentedToggle',
  /* MenuDropdownItem · MenuDropdownDivider · MenuDropdownNest = MenuRow · MenuDivider · MenuFlyout (2026-10-31, the Menu* family) */
  'MenuDropdownItem', 'MenuDropdownDivider', 'MenuDropdownNest',
  /* ShellSearchOverlay = CommandOverlay (2026-10-17): one overlay with modes */
  'ShellSearchOverlay',
  /* ShellDrawer = Rail (2026-10-17): two words, rail and overlay */
  'ShellDrawer',
  /* TabChips and TabStrip = TabsRow `variant` (2026-10-17): one tab component (MobileTabBar dropped 2026-12-06) */
  'TabChips', 'TabStrip',
  /* SideNav = NavRail variant="site" (2026-10-22): one nav rail */
  'SideNav',
  /* Canvas = CanvasEditor (2026-10-23): the canvas family; PanZoomViewport = CanvasEditor's `panEnabled` on useCanvasViewport (PanViewport dropped 2026-12-06) */
  'Canvas', 'PanZoomViewport',
  /* DropdownTagFilter = SettingsMulti (2026-10-01): its own pill and hardcoded radius, no consumer */
  'DropdownTagFilter',
  /* the hardware twins merged into kol-component as `variant="panel"` (2026-10-01):
   * Fader = Slider and PanelLabel = LabeledControl. The knob: `Knob` is kol-component's name now
   * (its alias `RotaryDial` dropped 2026-12-06) */
  'Fader', 'PanelLabel',
  /* Content Set retirement wave — step 3 landed 2026-08-30: the eight absorbed
   * cards are GONE from the barrels, not deprecated. Sources quarantined to
   * `_tmp/2026-08-30-content-set-exports/`. kol-dashboards' `GridCard` is a
   * different component and was ruled KEEP (2026-08-27). */
  /* SectionSet (2026-08-26): the section family took the Section* prefix; the
   * old names are aliases of SectionHero / SectionSplit / SectionCards /
   * SectionCta / InspectorSection until the next major. */
  'FullBleedHero', 'FeatureSplit', 'FeaturesCardSection', 'CtaGlobal', 'Section',
  /* SectionNewsletter (2026-08-27): NewsletterBand = SectionNewsletter (title → headline, description → body) */
  'NewsletterBand',
  /* SectionHeroRound2 (2026-08-26): FeaturedCarousel = SectionHero media=[…] (kept as the engine).
   * FoundryCTA dropped 2026-09-25. */
  'FeaturedCarousel',
  /* CardFeatureItem = SectionCardItem (2026-08-26) */
  'CardFeatureItem',
  /* page-family-is-not-a-set (2026-09-03): SubPageHero = PageHero (BrandHero, and
   * kol-framework's AppShell, dropped 2026-12-06; kol-shell's AppShell is a different
   * component and stays live under its own name). */
  'SubPageHero',
  /* BentoCard = TiltBento (2026-08-27, the Tilt family) */
  'BentoCard',
  /* the Specimen fold (2026-12-04, plan-2026-12-04-type-in-figma-one-ramp-one-specimen W3.2): SpecimenWeights,
     SpecimenWeightsSection, SpecimenWeightsRow = the ramp's `weights`; SpecimenLive = SpecimenRamp `rows`;
     SpecimenSpec = SpecimenSample `meta`; SpecimenSampleGroup = a column of samples; SpecimenNote = SpecimenFooterGroup
     `notes`; SpecimenFontFace = SpecimenFontSheet `faces` */
  'SpecimenWeights', 'SpecimenWeightsSection', 'SpecimenWeightsRow', 'SpecimenLive',
  'SpecimenSpec', 'SpecimenSampleGroup', 'SpecimenNote', 'SpecimenFontFace',
]

/* kol-hardware's module faces (plan-2026-12-09-fxr-forks-home 4.4): no page each; all of them are drawn on the Modules page
 * (showcase/src/previews/Modules.jsx, plan-2026-12-09-folio-tickets-and-leftovers 2.1) and each face's page shows it (SHOWN_IN) */
const MODULE_FACES = [
  'ModuleAttenuator', 'ModuleClock', 'ModuleClockDivider', 'ModuleColorizer', 'ModuleComparator', 'ModuleConsole',
  'ModuleConstant', 'ModuleDelay', 'ModuleDither', 'ModuleEnvelope', 'ModuleExpression', 'ModuleFilter',
  'ModuleGenHifi', 'ModuleGenLofi', 'ModuleJoystick', 'ModuleKaleidoscope', 'ModuleLFO', 'ModuleLife', 'ModuleLineGen',
  'ModuleLogic', 'ModuleMagneto', 'ModuleMaths', 'ModuleMixer', 'ModuleModulatorGen', 'ModuleMonitor', 'ModuleMult',
  'ModuleNoise', 'ModuleOscilloscope', 'ModuleOutput', 'ModulePen', 'ModuleQuadVCA', 'ModuleQuantizer',
  'ModuleRGBOscillator', 'ModuleRadialGen', 'ModuleRamp', 'ModuleRaster', 'ModuleRecorder', 'ModuleReverb',
  'ModuleRingMod', 'ModuleRuttEtra', 'ModuleS2V', 'ModuleSMX3', 'ModuleSVG', 'ModuleSampleHold', 'ModuleScaleOffset',
  'ModuleScope', 'ModuleSequencer', 'ModuleSlitEcho', 'ModuleSwitch', 'ModuleTransform', 'ModuleV2S', 'ModuleVCA',
  'ModuleWaveform', 'ModuleWaveshaper', 'ModuleWindow', 'ModuleWireframe',
]

/* Components that ship without a preview file ON PURPOSE (pnpm validate:preview-files).
 * A reason is mandatory — the gate exists because "no preview yet" was never
 * written down anywhere, so nobody could tell debt from a ruling. Anything not
 * listed here needs showcase/src/previews/<Name>.jsx. */
export const NO_PREVIEW = (() => {
  /* THE 2026-08-15 SEED — debt, not rulings. These 46 shipped without a page
   * because nothing failed the build when they didn't; they are listed so the
   * gate can go live against NEW work while this backlog is worked down. A
   * name leaves this map by getting showcase/src/previews/<Name>.jsx (the gate
   * then fails on the stale exemption, so the list can't rot upward). */
  const debt = (names, why) => Object.fromEntries(names.map((n) => [n, `no preview yet (2026-08-15 seed) — ${why}`]))
  return {
    ...debt([],
      'chess apparatus parts; the board previews cover the system, these never got their own'),
    /* MediaLibrary has a preview since 2026-10-01 (the apps/media entry in a frame); the provider and
     * the explorer dispatch are shown inside it (SHOWN_IN) */
    MediaLibraryProvider: 'a context provider — it draws nothing of its own; shown inside MediaLibrary',
    RowMenuButton: 'renders only on a coarse-pointer device, inside a row or tile that has a context '
      + 'menu (MediaTile, ColumnBrowser, the media pages); nothing to show on a desktop preview (2026-09-23)',
    MediaLibraryExplorer: 'a variant dispatch over the two page components — it is what the MediaLibrary '
      + 'preview runs (`variant="explorer"`), so it is shown inside that one',
    ...debt([],
      'born 2026-08-15, shipped straight to consumers without a showcase surface'),
    ...Object.fromEntries(['NotesCatalog', 'NoteEditor', 'NoteThumb'].map((n) => [n, 'a part of the notes tool — it reads the '
      + 'tool\'s client, so it is shown inside the Notes preview (the apps/note entry on the fixture, 2026-10-01)'])),
    Folio: 'a whole app over a client: it runs as apps/folio on record\'s real corpus, which never goes on the showcase (2026-12-06)',
    ToolRow: 'the writer\'s tool row and its More menu, drawn around the tools Rich hands it; seen in apps/folio\'s Write and kol-fxr\'s Write',
    RailTop: 'a context: what a screen puts over every EditorRightRail on it; shown inside EditorRightRail\'s preview',
    RightRailTop: 'the rail\'s top, handed to EditorRightRail through RailTop; shown inside EditorRightRail\'s preview',
    RailPillRight: 'the undocked editor\'s right pill over a canvas, the same account, zoom and Preview as RightRailTop; seen in kol-fxr\'s Editor',
    DocsTopRail: 'a docs site\'s fixed top rail over the whole window; seen in kol-fxr\'s /docs',
    DocsSearchField: 'shown inside the DocsHome preview',
    DocsCopyPage: 'shown inside the DocsHome preview',
    DemoBar: 'a bar over a running demo app, above its frame; seen in kol-fxr\'s Try the demo',
    CommandPalette: 'the writer\'s command list over its menus, a host of CommandOverlay (which has a preview); seen in apps/folio\'s Write',
    Rich: 'the writer\'s rich-text page, toolbar and ruler, handed to the writer\'s shell through `children`; seen in apps/folio\'s Write and kol-fxr\'s Write (2026-12-09)',
    useTouchPrimary: 'a hook — it draws nothing; TouchDeviceOverlay, which reads it, has the preview',
    RailSlotProvider: 'a context — it draws nothing; NavRail renders the slot it publishes',
    SwitcherTools: 'a portal into the RailSwitcher\'s tools slot: it draws only inside a switcher, in the switcher\'s own row (2026-12-09)',
    /* kol-fxr's type lab (plan-2026-12-08-ds-owns-the-ui 3.2): each draws what the app's font engine hands it */
    GlyphCell: 'draws a glyph\'s path from the app\'s font engine (`tile.d`); seen in kol-fxr\'s Type screen (2026-12-09)',
    GlyphArt: 'GlyphCell\'s drawing, a font engine\'s path at a cap height; drawn inside GlyphCell and EditBar (2026-12-09)',
    RailResize: 'a drag on a rail\'s edge: it draws no face of its own, and its sizes are the app\'s `--<token>-*` (2026-12-09)',
    RailResizeSplit: 'the drag between two rail sections: its sizes are the app\'s `--<token>-*`; drawn inside FontBar (2026-12-09)',
    EditBar: 'the type lab\'s left bar in an edit tab: a font engine\'s glyphs and tiles; seen in kol-fxr\'s Type screen (2026-12-09)',
    FontBar: 'the type lab\'s left bar in the Font tab: a font engine\'s glyph set and its numbers; seen in kol-fxr\'s Type screen (2026-12-09)',
    FontWindow: 'a window over the page whose rows are the app\'s parameter rows; seen in kol-fxr\'s Type screen, File, Font settings (2026-12-09)',
    TypeScreenChrome: 'the type lab\'s whole screen, its canvas, rails and timeline the app\'s engines; seen as kol-fxr\'s #/type (2026-12-09)',
    DeckScreenChrome: 'a slide deck\'s whole screen, its slides, stage, history and saving the app\'s engines; seen as kol-fxr\'s #/deck (2026-12-09)',
    DeckSections: 'a deck\'s right rail sections over the app\'s slide model and its colour and font helpers; seen in kol-fxr\'s #/deck (2026-12-09)',
    TemplateWindow: 'the deck\'s Template style window over the app\'s slide model; opened from DeckSections in kol-fxr\'s #/deck (2026-12-09)',
    WindowNewSlide: 'the deck\'s New slide window over the app\'s set store and slide renderer; opened in kol-fxr\'s #/deck (2026-12-09)',
    PresentChrome: 'takes the whole screen through the Fullscreen API over the app\'s slide renderer; seen from Present in kol-fxr\'s #/deck (2026-12-09)',
    TunerScreenChrome: 'the tuner\'s whole screen, its board, rolls and panels the app\'s engines; seen as kol-fxr\'s #/tune (2026-12-09)',
    WindowExportFrame: 'the tuner\'s Export window over the app\'s export frame engine; opened from File, Export in kol-fxr\'s #/tune (2026-12-09)',
    /* kol-fxr's tool windows (plan-2026-12-08-ds-owns-the-ui 3.2): each draws what the app's engine hands it */
    WindowPane: 'opens beside an editor\'s left rail (`[data-rail="left"]`, else its canvas); seen as kol-fxr\'s File, Stroke and History windows (2026-12-09)',
    WindowExport: 'the Export window over the app\'s render, mark and native-sink engines; opened from Export in kol-fxr\'s editor (2026-12-09)',
    MotionWindow: 'the Motion window over the app\'s loop registry, its loops drawn by the engine; opened from Effects, Generate, Motion in kol-fxr\'s editor (2026-12-09)',
    WindowColorModes: 'the Color Modes window over the app\'s palette generator, layers and library; opened from Window, Color Modes in kol-fxr\'s editor (2026-12-09)',
    ModalColorModes: 'the Color Modes modal over the app\'s palette generator, layers and library; its body is PaletteBody (2026-12-09)',
    PaletteBody: 'the Color Modes modal\'s body over the app\'s palette generator, layers and library; drawn inside ModalColorModes (2026-12-09)',
    WindowFile: 'the File window over the app\'s layer, file and audio engines; opened from the File tab in kol-fxr\'s editor (2026-12-09)',
    WindowSaveAs: 'the Save as window over the app\'s file places and save; opened from File, Save as in kol-fxr\'s editor (2026-12-09)',
    WindowBatchExport: 'the Batch export window over the app\'s aspects and batch render; opened from File in kol-fxr\'s editor (2026-12-09)',
    WindowLayerEffects: 'the Layer Effects window over the app\'s layer model and its parameter rows; opened on a selected layer in kol-fxr\'s editor (2026-12-09)',
    /* kol-fxr's editor windows and the randomiser (plan-2026-12-08-ds-owns-the-ui 3.2): each opens beside the editor's rail or over its stage */
    WindowHistory: 'the editor\'s History window, beside its left rail, over the app\'s undo stack; seen in kol-fxr\'s editor (2026-12-09)',
    WindowNavigator: 'the editor\'s Navigator window, beside its left rail, over the app\'s canvas thumbnail and viewport; seen in kol-fxr\'s editor (2026-12-09)',
    WindowOutput: 'the editor\'s Output window, beside its left rail, over the app\'s export and recording; seen in kol-fxr\'s editor (2026-12-09)',
    WindowStroke: 'the editor\'s Stroke window, beside its left rail, over the selected layer; seen in kol-fxr\'s editor (2026-12-09)',
    ModalRollScopes: 'the roll scopes of the app\'s generator schema; opened from Labs\' and the randomiser\'s gear in kol-fxr (2026-12-09)',
    StepPicker: 'Morph\'s add-step window over the app\'s presets and saved files; opened from Steps in kol-fxr\'s #/morph (2026-12-09)',
    CategoryScreen: 'a randomiser card, opened from Generate in the EntryScreen preview (2026-12-09)',
    EffectScreen: 'a randomiser card, opened from the source card\'s From library in the EntryScreen preview (2026-12-09)',
    SourceScreen: 'a randomiser card, opened from Effects in the EntryScreen preview (2026-12-09)',
    useSheetFrame: 'a hook, it draws nothing: the randomiser cards read it to take the bottom rail on a phone (2026-12-09)',
    RailRandomiser: 'the randomiser\'s panel, every row a roll of the app\'s generator engine; seen in kol-fxr\'s #/randomiser (2026-12-09)',
    WindowLineSwell: 'the Line Swell picker, each tile drawn by the app\'s board engine; opened from Effects in kol-fxr\'s editor (2026-12-09)',
    LineSwellSettings: 'a Line Swell form\'s settings, its presets drawn by the app\'s board engine; seen in kol-fxr\'s editor rail (2026-12-09)',
    EndPointSelect: 'a member of PopoverStroke, shown in its preview (2026-12-09)',
    /* kol-fxr's rails and panels (plan-2026-12-08-ds-owns-the-ui 3.2): each draws what the app's engine hands it */
    LeftRail: 'the editor\'s Pages and Layers rail over the app\'s pages, layer tree, find and inserts; seen in kol-fxr\'s editor (2026-12-09)',
    RailPill: 'the collapsed rail\'s pill, over the editor\'s canvas at its top left; seen in kol-fxr\'s editor with the rail minimized (2026-12-09)',
    EffectBody: 'an effect layer\'s settings, called on the app\'s labs engine and its schema renderers; seen in kol-fxr\'s #/labs (2026-12-09)',
    StackCards: 'the added effects of the app\'s filter chain, drawn inside EffectBody; seen in kol-fxr\'s #/labs (2026-12-09)',
    EffectChips: 'the halftone family picker over the app\'s filter chain; seen in kol-fxr\'s #/labs (2026-12-09)',
    EffectSourceCard: 'over the canvas of an effect with no media, writing the app\'s layer source; seen in kol-fxr\'s #/labs (2026-12-09)',
    RailModules: 'Monitor\'s module browser over the app\'s module registry and rack, its parked modules drawn by the app; seen in kol-fxr\'s Monitor (2026-12-09)',
    RailRack: 'Monitor\'s rack rail over the app\'s patch routing, module registry and saved patches; seen in kol-fxr\'s Monitor (2026-12-09)',
    AppItemMenuProvider: 'a context — it draws nothing; the `app` card and row open its menu, shown in the CatalogPage preview (`app` variant, 2026-10-23)',
    CatalogGrid: 'rendered in the CatalogPage and StudioCreate previews — the grid both pages draw their cards and rows on (2026-10-23)',
    ShellNavColumn: 'the left rail\'s column — a frame around a rail, sticky inside the shell\'s scroll region. The Module '
      + '/modules/shell-rail-states mounts it with the real header and both rails in its three states (2026-10-02)',
    ...debt([],
      'kol-shell 0.1.0 — the package ships entirely unexercised (AGENT-CONTEXT ⚠️)'),
    ...debt([].slice(1),
      'styleguide combo slabs, ungated until the barrel parser was fixed 2026-08-15'),
    ...debt([],
      'kol-workshop 0.22.0 exhibit system — ships unexercised (AGENT-CONTEXT ⚠️)'),
    /* editor-panels-the-held-specs A1 (2026-09-03): AddLayerButton is the `+`
     * in the layers panel's tab row and renders INSIDE the LayerStack preview,
     * where it adds real rows to the tree — a page of its own would show one
     * button and a menu that adds to nothing. */
    AddLayerButton: 'rendered in the LayerStack preview, where it adds rows to the live tree (2026-09-03)',
    /* the full-screen viewer needs a real media set and a URL resolver to show
     * anything; the MediaLibrary preview opens it on real files (2026-09-04). */
    MediaInspector: 'opened from the MediaLibrary preview, over real files (2026-09-04 ruling)',
    EnvelopeModeToggle: 'rendered in the EnvelopeGenerator preview — the generator draws it when it keeps its own state (2026-09-27)',
    /* rulers-and-guides-are-private (2026-09-03): both layers render INSIDE the
     * Canvas preview, over its `panEnabled` viewport, where a drag off a ruler
     * makes a real guide. A page of their own would have to build a canvas to
     * show one tick. */
    CanvasRuler: 'rendered in the CanvasEditor preview, over its live viewport (2026-09-03 ruling)',
    CanvasGuides: 'rendered in the CanvasEditor preview — drag off a ruler to create one (2026-09-03 ruling)',
    /* editor-panels-the-held-specs B2 (2026-09-03) — a RULING: these two are
     * editing chrome whose every prop is a consumer's geometry and write path
     * (a path layer with nodes, a photo with a crop rect, screen→virtual,
     * an undo transaction). A preview would have to build a small editor to show
     * one drag. `packages/design-editor` in THIS repo runs both on real layers
     * and is built under the same gates — that is the exercise. */
    ...Object.fromEntries([
      ['ToolRailSlot', 'a member of ToolRail kolbox, drawn in ToolRail\'s kolbox preview (W31.2 batch 5)'],
      ['PathNodeOverlay', 'editing chrome over a consumer path layer — packages/design-editor runs it on real layers (2026-09-03 ruling)'],
      ['CropOverlay', 'editing chrome over a consumer photo layer — packages/design-editor runs it on real layers (2026-09-03 ruling)'],
    ]),
    /* editor-set-is-behind-its-source (2026-09-03) — a RULING. `Canvas`'s preview
     * renders `panEnabled`, which IS a PanZoomViewport, so a second page would
     * show the same pan/zoom/rulers twice; and a context object renders
     * nothing at all — its contract is that `SelectionOverlay` divides by it,
     * which the Canvas preview shows by zooming. */
    ...Object.fromEntries([
      ['CanvasZoomContext', 'a context object — nothing to render; the CanvasEditor preview exercises it by zooming (2026-09-03 ruling)'],
      /* the module faces: drawn together, a rack per group, on the Modules page (plan-2026-12-09-folio-tickets-and-leftovers 2.1) */
      ...MODULE_FACES.map((n) => [n, 'a module face; drawn with its group on the Modules page, its frame and rack, a stub jack handed in']),
    ['ConstructionScale', 'a context object — nothing to render; the ConstructionForm preview draws at its default scale of 1'],
      ['ModuleControls', 'a part of ModuleLayout; drawn on the ModuleLayout preview'],
      ['ModuleRow', 'a part of ModuleLayout; drawn on the ModuleLayout preview'],
      ['ModuleJacks', 'a part of ModuleLayout; drawn on the ModuleLayout preview'],
      ['RailCameraPoses', 'one of a labs rail\'s sections; drawn together on the RailLabs preview'],
      ['RailForms', 'one of a labs rail\'s sections; drawn together on the RailLabs preview'],
      ['RailAct', 'one of the editor right rail\'s sections or their parts; drawn together on the RailSections preview'],
      ['RailAlignment', 'one of the editor right rail\'s sections or their parts; drawn together on the RailSections preview'],
      ['RailAppearance', 'one of the editor right rail\'s sections or their parts; drawn together on the RailSections preview'],
      ['RailDim', 'one of the editor right rail\'s sections or their parts; drawn together on the RailSections preview'],
      ['RailField', 'one of the editor right rail\'s sections or their parts; drawn together on the RailSections preview'],
      ['RailFieldMode', 'one of the editor right rail\'s sections or their parts; drawn together on the RailSections preview'],
      ['RailHeadAct', 'one of the editor right rail\'s sections or their parts; drawn together on the RailSections preview'],
      ['RailHeadSplit', 'one of the editor right rail\'s sections or their parts; drawn together on the RailSections preview'],
      ['RailHeaderActions', 'one of the editor right rail\'s sections or their parts; drawn together on the RailSections preview'],
      ['RailLayout', 'one of the editor right rail\'s sections or their parts; drawn together on the RailSections preview'],
      ['RailPaintField', 'one of the editor right rail\'s sections or their parts; drawn together on the RailSections preview'],
      ['RailPosition', 'one of the editor right rail\'s sections or their parts; drawn together on the RailSections preview'],
      ['RailSizeRow', 'one of the editor right rail\'s sections or their parts; drawn together on the RailSections preview'],
      ['RailStrokeLine', 'one of the editor right rail\'s sections or their parts; drawn together on the RailSections preview'],
      ['useCanvasViewport', 'the engine under CanvasEditor and CanvasStudio — both previews ARE it (2026-10-23)'],
    ]),
    /* brand-book-mocks-two-consumers (2026-09-03) — a RULING, not debt: these
     * thirteen are one SET, and a mock of a mark in situ says nothing without a
     * brand behind it (a mark node, a palette, an info block). The styleguide
     * set page renders all thirteen off one authored `BRAND_BOOK` object, which
     * is both the exercise and the reference call shape; thirteen per-component
     * pages would each have to invent a brand to show anything. AssetCard and
     * Swatch DO have previews — they carry no brand. ProfileAvatar left this list in W18 (2026-09-30:
     * every atom previews) — its preview wears the KOL mark, so it invents no brand either. */
    ...Object.fromEntries([
      ].map((n) => [n, 'brand-book mock — the styleguide set page renders the whole set off one authored brand object (2026-09-03 ruling)'])),
    ...Object.fromEntries(['SiteLayout', 'WebsiteLayout'].map((n) => [n, 'a whole-page frame — shown live in apps/layouts, '
      + 'with its pages placed in it (showcase/src/nav/placements.js)'])),
    ...debt(['ShellLayout', 'TagModeGate'],
      'workshop shell + doc chrome; /workshop-preview renders the system, not the pieces'),
    ...debt([], 'a whole page — it IS /search in the showcase and in apps/workshop'),
  }
})()

/* SHOWN INSIDE ANOTHER PREVIEW (2026-10-01). A component ruled to have no preview of its own because it
 * only exists inside a host (NO_PREVIEW above says which, and why) still has a page — and that page
 * used to show nothing. It shows the HOST's preview now, with a line saying where to look. */
export const SHOWN_IN = {
  RailAct: 'RailSections', RailAlignment: 'RailSections', RailAppearance: 'RailSections', RailDim: 'RailSections', RailField: 'RailSections', RailFieldMode: 'RailSections', RailHeadAct: 'RailSections', RailHeadSplit: 'RailSections', RailHeaderActions: 'RailSections', RailLayout: 'RailSections', RailPaintField: 'RailSections', RailPosition: 'RailSections', RailSizeRow: 'RailSections', RailStrokeLine: 'RailSections',
  AddLayerButton: 'LayerStack',
  CanvasRuler: 'CanvasEditor',
  CanvasGuides: 'CanvasEditor',
  CanvasZoomContext: 'CanvasEditor',
  ConstructionScale: 'ConstructionForm',
  useCanvasViewport: 'CanvasStudio',
  EnvelopeModeToggle: 'EnvelopeGenerator',
  /* the tools' parts, on their tool's framed preview (2026-10-01) */
  NotesCatalog: 'Notes', NoteEditor: 'Notes', NoteThumb: 'Notes',
  MediaLibraryProvider: 'MediaLibrary', MediaLibraryExplorer: 'MediaLibrary',
  /* ruled 2026-09-04 to open from the MediaLibrary preview — which exists now */
  MediaInspector: 'MediaLibrary',
  ...Object.fromEntries(MODULE_FACES.map((n) => [n, 'Modules'])),
}

/* R1 membership flags — the 2026-08-09 pass, ledger at
 * docs/documentation/03-components/02-placement.md § The pass. A flagged
 * component stays LISTED and stays shipping: "flagged, not silently blessed,
 * and its page says so." Removal is the owner's call, never this file's. */
export const MEMBERSHIP_FLAGS = {
  ExitPreview:
    "fails membership tests 1 + 2 — a CMS escape hatch worn as DS chrome; flagged for removal, kept pending the owner's decision",
  TagModeGate:
    'orphaned export — its only mount was deleted by the ONE-search ruling (2026-08-01); the package still ships it',
  AlternativeControlsMock:
    'a preview harness in a published API — it assembles the chess control apparatus for showing, not for consuming',
}
