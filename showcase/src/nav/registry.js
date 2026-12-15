import USAGE from '../usage/usage-index.json'
import DOCS_META from '../usage/docs-meta.json'
import EXTRACTED_DESCRIPTIONS from '../usage/descriptions.json'
import { PREVIEWS } from '../lib/previews-registry.js'
import { COMPONENT_GROUPS, MEMBER_OF } from '../lib/component-groups.js'
import { ROSTER } from './roster.js'
import { ACRONYM_COMPONENTS } from '../../../scripts/lib/parse-barrel.mjs'
import { FUNCTIONS_BY_NAME, DOCS_ONLY, DEPRECATED, familyOf, FAMILIES, SHOWN_IN } from './classification.js'
import { labelFromSlug } from './labels.js'

/**
 * The component registry — single source of truth for the showcase.
 * Marries three layers:
 *   1. usage-index.json  — mined metadata (pkg, category, count, apps, examples)
 *   2. PREVIEWS             — one-file live previews: render + ?raw source (lib/previews-registry.js)
 *   3. DESCRIPTIONS      — one-line human summary, authored here
 * Drives the sidebar nav, the /components index, and each /components/:slug page.
 */

const DESCRIPTIONS = {
  Button: 'Trigger an action or event — primary, secondary, outline, ghost, or icon-only.',
  Slider: 'Select a numeric value from a range with a draggable track.',
  SliderStops: 'The stops of a gradient over the bar they make: each a keyboard slider, a press adds one, a drag off lets one go.',
  ButtonGrip: 'The handle a row is reordered by: a drag, and ArrowUp or ArrowDown move the row by one.',
  Divider: 'A thin rule separating content, horizontal or vertical.',
  Input: 'Single-line text field with prefix/suffix, icons, and size variants.',
  ToggleCheckbox: 'A labeled checkbox for a binary opt-in.',
  ToggleSwitch: 'A labeled on/off switch.',
  ColorSwatch: 'A color chip with selectable, framed, and transparent states.',
  Label: 'A form-field label.',
  Stepper: 'Increment or decrement a number with +/− controls.',
  Textarea: 'Multi-line text field with filled, ghost, and outline variants.',
  Avatar: 'A circular initial/identity chip in four sizes.',
  TransparentX: 'A checkerboard fill marking transparency.',

  Dropdown: 'A single-select menu with size and primary/grey/outline variants.',
  Section: 'A small-caps label above a stack of controls, for inspectors.',
  LabeledControl: 'A label-and-hint wrapper around any control.',
  Badge: 'A status pill — success, warning, critical, info, outline.',
  ViewToggle: 'Switch between view modes — grid/list, icon, or binary.',
  MenuDropdownItem: 'A clickable row inside a dropdown menu.',
  Tag: 'A removable, optionally hashed keyword chip.',
  Pill: 'A compact rounded label — outline, subtle, inverse.',
  SectionLabel: 'A label with an icon affordance for collapsible sections.',
  Tooltip: 'A floating hint on hover or focus, built on Floating UI.',
  SegmentedToggle: 'A joined N-way segmented control.',
  PropertyInput: 'A stacked label + number/text input for inspector panels.',
  MenuItem: 'A composable menu trigger with a dropdown panel.',
  QuantityInput: 'A compact integer quantity picker — chevron pair or a − value + split pill.',
  DropdownTagFilter: 'A multi-select tag filter (all selected by default).',
  MenuDropdownDivider: 'A separator row inside a dropdown menu.',
  MenuDropdownNest: 'A nested submenu inside a dropdown menu.',
  ContentFilters: 'A full filter bar — search, tag groups, view modes — for content grids.',
  MenuPopover: 'A click-open action menu / popover.',
  Menu: 'An action menu — a trigger and rows as data: labels, dividers, icons, checks, key caps, disabled with a reason, flyouts.',
  MenuTrigger: 'The menu chip — a tab button, pressed while its menu is open; icon-only is the ⋮.',
  MenuPanel: 'The faint raised panel a menu floats on.',
  MenuRow: 'A clickable row inside a menu.',
  MenuDivider: 'A rule between a menu’s groups.',
  MenuLabel: 'A section name inside a menu.',
  MenuFlyout: 'A menu row that opens a submenu beside it (or inline).',
  MenuFilter: 'A filter menu — category rows with flyouts and disabled rows, the active filters as chips under it.',
  MenuDatePicker: 'A date-range menu — range groups with key shortcuts, a custom range, a compare row.',
  MenuMore: 'The ⋮ menu — the more chip and its rows.',

  AccordionPanel: 'A single collapsible panel.',
  Accordion: 'A stack of independently collapsible panels.',
  ButtonGroup: 'A responsive layout wrapper for a group of Buttons — stacked on mobile, a row from sm, aligned left/center/right.',
  AssetPlaceholder: 'A missing-asset fallback that preserves aspect ratio.',
  Carousel: 'A draggable, loopable slider built on Embla.',
  Image: 'A raster image with graceful missing-asset fallback.',
  FullscreenOverlay: 'A fullscreen modal overlay dismissed on Esc or backdrop.',
  ExitPreview: 'A link out of preview mode; router-agnostic via `linkComponent`.',
  CodeBlock: 'A syntax-highlighted code block with copy-to-clipboard.',

  MediaLibrary: 'A browser over an object bucket — ONE component, two variants: `page` fills its box, `modal` opens over the app. Folders disclose in place; the client is injected, never imported.',
  MediaPicker: 'The modal view of an object bucket — the same body as MediaBrowser inside FullscreenOverlay, plus a pick contract.',
  MediaLibraryProvider: 'The headless core behind both media views — one list call, client-side folder derivation, open-folder set and sort key. The client is injected, never imported.',
  EmptyState: 'A stacked eyebrow/title/body/footer block for empty panels and unshipped inspectors.',
  OverlayGlassPanel: 'A frosted-glass content card floating over hero or carousel media.',
  Figure: 'A caption’d, aspect-locked media frame for long-form prose.',
  MediaViewer: 'The fullscreen paged media viewer — arrow keys, swipe, wrap-around, on FullscreenOverlay + embla.',
  MediaTileGallery: 'A stack, grid or waterfall of framed media tiles opening the shared MediaViewer at the clicked index.',
  AssetGrid: 'A thin responsive N-column grid for tiling asset figures.',
  CurveOverlay: 'An SVG easing/curve visualizer with a two-handle bezier editor in custom mode.',
  DocsToc: 'An on-page table of contents that highlights the heading in view via useScrollSpy.',
  BackgroundVideo: 'A non-interactive background HLS video — hls.js with Safari-native fallback.',
  PriceDisplay: 'A baseline-aligned price line formatted via Intl.NumberFormat with an optional muted note.',
  ProsePreview: 'A full rich-text specimen exercising the whole kol-prose stylesheet in one view.',
  Knob: 'A drag-to-set rotary knob numeric input with a 270° sweep and arrow-key stepping.',
  SpecimenSample: 'One caption and one sample, driven by family/weight/size/line-height props; caption above or beside, or the metrics beside (meta).',
  ShapeDropdown: 'A split icon-button + variant-menu — act on the current variant or pick another.',
  SplitToolButton: 'A single-trigger split tool button — one click arms the last-picked variant and opens the variant menu.',
  SpecList: 'A compact label/value definition list with Divider-separated rows.',
  TabsRow: 'A labeled underline tab strip — active tab gets a 2px underline.',
  ErrorBoundary: 'Catches render errors in its subtree and shows a recovery fallback with retry and go-home.',
  FeatureSplit: 'An editorial media-and-text split section — kicker, display pull, lede, stats or CTAs.',
  SearchInput: 'A controlled search field — leading icon, shortcut kbd chip, clear ×; Input’s search sibling.',
  ShellDrawer: 'An edge-anchored slide-in drawer with focus trap, scroll-lock, and Esc/backdrop close.',
  ShellSearchOverlay: 'The ⌘K search modal — dim, bare search field, keyboard-roved result rows.',
  ShellHeader: 'The shell top bar — brand slot, nav anchors, search field, theme toggle, trailing actions.',

  FullBleedHero: 'A full-bleed media hero — cover image or video, an optional scrim, and one centered content slot.',
  CardFeatureItem: 'A fixed-height feature card — title + optional icon, a polymorphic visual, and a mono description; optionally a link.',
  FeaturesCardSection: 'The N-up feature-cards band — heading + lede over a responsive row of CardFeatureItem, capped by a CTA row.',
  CtaGlobal: 'An editorial two-column contact/CTA band — a display wordmark beside stacked label-over-value rows.',
  NewsletterBand: 'A centered subscribe band — heading + lede over an email Input and submit Button with an aria-live status line.',
  BentoCard: 'A media hover-card for bento walls — auto-detected HLS/video/image behind a content stack, with a pointer 3D tilt.',
  TiltBento: 'A media hover-card for bento walls — auto-detected HLS/video/image behind a content stack, with a pointer 3D tilt.',
  FeaturedCarousel: 'A full-width carousel of featured media — wide image/HLS-video slides with a glass panel, prev/next, optional autoplay.',

  TiltCard: 'A self-contained image card with a pointer-following spring 3D tilt; a grounded variant plants it at the bottom edge.',
  AnimatedTitle: 'A scroll-triggered heading that reveals its words one by one as it enters the viewport (GSAP + ScrollTrigger).',
  AsciiCursor: 'A decorative ASCII cursor-follow overlay; vanishes on coarse pointers and prefers-reduced-motion.',
  LoaderOverlay: 'A loading curtain mounted over everything — wraps FullscreenOverlay, renders children or an injected `loader` slot.',

  SpectrumControls: 'The HSV color-picker family — HueStrip, SBSquare, WheelTriangle, and the composed square picker.',
  SwatchControls: 'A paint-chip stack + eyedropper — swatch slots on ColorSwatch with an EyeDropper-API pick affordance.',
  ColorInputRow: 'A swatch chip + # hex input row — the merged ColorField/SwatchRow with optional palette-ref popover, lock toggle, and token-name column.',
  ColorRamp: 'One specimen row of color chips — label + note above captioned ColorSwatch chips, from live CSS vars or static colors.',
  SpectrumGrid: 'A matrix view of the ramp system — rows are ramps, columns are stops, each a live-resolved ColorSwatch tile.',

  SourcesReferences: 'An end-of-article sources & references list — numbered boxes with title, optional note, and link.',
  ArticleHeader: 'An article masthead — flat-prop title, meta, and an Avatar byline (de-Sanitized).',
  ImageBlock: 'A prose image block on the Figure shell — aspect-locked frame, label, caption.',
  VideoBlock: 'A prose video block on the Figure shell — embed or poster with a caption.',
  PortableTextRenderer: 'A block-array renderer — maps a plain {type,…} block list to KOL components.',
  StackHero: 'A blog hero on FullBleedHero — cover media + title/lede, with a tall variant.',
  WorkViewToggle: 'A sliding-pill grid/list toggle with inline search (controlled).',
  GalleryCarousel: 'A project media gallery — DS Carousel opening into MediaViewer at the clicked index.',
  ParallaxShelf: 'A scroll-parallax horizontal shelf of WorkCards.',
  DiagonalMarqueeRiver: 'A gsap diagonal marquee grid with a renderItem slot (reduced-motion static).',
  CanvasEditor: 'The editor\'s artboard — a pan/zoom stage owning the 1080-virtual-pixel coordinate contract.',
  CanvasStudio: 'An infinite dotted surface to arrange things on — the rack\'s and the desk\'s canvas.',
  SelectionOverlay: 'Transform handles + bounding box in the canvas 1080-virtual space.',
  EditorShell: 'A two-rail editor frame — left/right panel slots around a canvas region.',
  AlignmentGrid: 'An align-to-artboard control — DS Button cells firing an onAlign seam.',
  OriginPicker: 'A 3×3 origin / anchor picker — nine radio points holding `[x, y]`, a field\'s height at the same size.',
  BezierPathEditor: 'A 2D bezier node editor — anchors with in / out handles in a box of any aspect, a value of normalised points.',
  FunctionPlot: 'A plot of y = f(u) over one loop — the curve, the zero line and a cursor at the current u.',
  ParamBindDot: 'The dot beside a param row — hollow at rest, the accent when bound, a click opens its menu.',

  SpecimenHeader: 'The Specimen section head on SectionHeader: icon, title and, with controls, the weight and style dropdowns.',

  Popover: 'The floating-primitive module — usePopover, PopoverPanel, and Tooltip on Floating UI.',
  Modal: 'The modal system — ModalProvider + useModal for imperative dialogs.',

  Table: 'A data table driven by column definitions and rows.',
  FileTable: 'A list of files: the head, one row per file, opens on a double click or Enter.',

  Graphic: 'An SVG illustration loader addressed by category + name.',
  GRAPHICS: 'A map of available graphic categories to their names (data export).',

  PageSection: 'A titled, labeled content section with anchor support.',
  ThemeToggle: 'A light/dark switcher persisted to localStorage.',
  SideNav: 'The grouped, scroll-spied navigation rail.',
  ScrollToTop: 'Resets scroll position on route change.',
  Layout: 'The outer page layout wrapper.',
  PageHero: 'The page kit\'s opening band — label · title · lede on SectionText, with an optional mark and back link.',
  AppShell: 'The top-level app frame — sidenav, drawer, modal provider, outlet.',
  SiteLayout: 'The site frame — the .kol-brand-layout grid: the site rail, the phone drawer, modal provider, outlet, optional TOC rail; pageWash on the plane, bare for an embed. PageLayout and AppShell alias it.',
  PageLayout: 'Alias of SiteLayout (renamed 2026-10-24).',
  PortalFooter: 'The portal footer.',
  SubPageHero: 'A compact hero for subpages.',

  Icon: 'An SVG icon by name, from the 1008 icons of the interface set, across 20 categories.',
}

export const CATEGORY_ORDER = [
  'atoms', 'molecules', 'organisms', 'modules', 'utilities',
  'misc',
]
export const CATEGORY_LABELS = {
  atoms: 'Atoms',
  molecules: 'Molecules',
  organisms: 'Organisms',
  modules: 'Modules',
  utilities: 'Utilities',
  misc: 'Misc',
}

export const PACKAGE_ORDER = [
  'component', 'framework', 'shell', 'workshop', 'hardware', 'dashboards', 'chess',
  'content', 'store', 'notes', 'icons',
]
export const packageLabel = (dir) => labelFromSlug(dir)

export function slugify(name) {
  return name
    .replace(/_/g, '-')
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1-$2')
    .toLowerCase()
}

const isDataExport = (name) => /^[A-Z0-9_]+$/.test(name) && !ACRONYM_COMPONENTS.has(name)

export { DOCS_ONLY, DEPRECATED } from './classification.js'

export const FUNCTIONS = {
  action: 'Action',
  input: 'Input',
  display: 'Display',
  feedback: 'Feedback',
  navigation: 'Navigation',
  wayfinding: 'Wayfinding',
  overlay: 'Overlay',
  media: 'Media',
  structure: 'Structure',
  utility: 'Utility',
}

const USAGE_BY_NAME = new Map(USAGE.map((u) => [u.name, u]))

export const COMPONENTS = ROSTER
  .filter((c) => c.tier !== 'hooks')
  .filter((c) => !isDataExport(c.name) && !DOCS_ONLY.includes(c.name) && !DEPRECATED.includes(c.name))
  .map((c) => {
    const usage = USAGE_BY_NAME.get(c.name)
    return {
      name: c.name,
      displayName: labelFromSlug(c.name),
      pkg: c.pkg,
      category: c.tier,
      pkgDir: c.pkgDir,
      family: familyOf(c.name),
      function: FUNCTIONS_BY_NAME[c.name],
      count: usage?.count ?? 0,
      apps: usage?.apps ?? [],
      files: usage?.files ?? 0,
      examples: usage?.examples ?? [],
      slug: slugify(c.name),
      preview: PREVIEWS[c.name] || null,
      description: EXTRACTED_DESCRIPTIONS[c.name] || DESCRIPTIONS[c.name] || '',
      meta: DOCS_META[c.name] || null,
    }
  })
  .sort((a, b) => (b.count - a.count) || a.name.localeCompare(b.name))

const BY_NAME = new Map(COMPONENTS.map((c) => [c.name, c]))
for (const [parent, members] of Object.entries(COMPONENT_GROUPS)) {
  const p = BY_NAME.get(parent)
  if (p) p.members = members.map((m) => BY_NAME.get(m)).filter(Boolean)
}

export const TOP_LEVEL = COMPONENTS.filter((c) => !MEMBER_OF[c.name])
export const hasPreview = (c) => !!(PREVIEWS[c.name] || PREVIEWS[SHOWN_IN[c.name]])

export const COMPONENTS_AZ = [...TOP_LEVEL].sort((a, b) => a.name.localeCompare(b.name))

const BY_SLUG = new Map(COMPONENTS.map((c) => [c.slug, c]))
export const getComponentBySlug = (slug) => BY_SLUG.get(slug) || null

export function componentsByCategory(list = TOP_LEVEL) {
  const by = {}
  for (const c of list) (by[c.category] ||= []).push(c)
  for (const k of Object.keys(by)) by[k].sort((a, b) => a.name.localeCompare(b.name))
  return CATEGORY_ORDER.filter((k) => by[k]).map((k) => [k, by[k]])
}

export function componentsByFunction(list = TOP_LEVEL) {
  const by = {}
  for (const c of list) (by[c.function] ||= []).push(c)
  for (const k of Object.keys(by)) by[k].sort((a, b) => a.name.localeCompare(b.name))
  return Object.keys(FUNCTIONS).filter((k) => by[k]).map((k) => [k, by[k]])
}

export const familyKey = (f) => f.toLowerCase().replace(/\s+/g, '-')

export function groupComponents(mode = 'atomic', list = TOP_LEVEL) {
  if (mode === 'family') {
    const by = {}
    for (const c of list) (by[c.family] ||= []).push(c)
    for (const k of Object.keys(by)) by[k].sort((a, b) => a.name.localeCompare(b.name))
    return FAMILIES.filter((f) => by[f]).map((f) => [familyKey(f), f, by[f]])
  }
  if (mode === 'atomic') {
    return componentsByCategory(list).map(([k, items]) => [k, CATEGORY_LABELS[k] ?? k, items])
  }
  if (mode === 'package') {
    const by = {}
    for (const c of list) (by[c.pkgDir] ||= []).push(c)
    for (const k of Object.keys(by)) by[k].sort((a, b) => a.name.localeCompare(b.name))
    const order = [...PACKAGE_ORDER, ...Object.keys(by).filter((k) => !PACKAGE_ORDER.includes(k)).sort()]
    return order.filter((k) => by[k]).map((k) => [`pkg-${k}`, packageLabel(k), by[k]])
  }
  return componentsByFunction(list).map(([k, items]) => [k, FUNCTIONS[k] ?? k, items])
}

export const TOTAL = TOP_LEVEL.length
export const WITH_PREVIEWS = TOP_LEVEL.filter((c) => c.preview).length
