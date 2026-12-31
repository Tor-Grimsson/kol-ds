const CONTENT = import.meta.glob('./content/*.md', { query: '?raw', import: 'default' })
const LAYOUTS = import.meta.glob('./blocks/layouts/*.jsx')
/** A name's page has words: it is a component page. */
export const written = (name) => Boolean(CONTENT[`./content/${slugOf(name)}.md`])
const paged = (name) => written(name) || Boolean(LAYOUTS[`./blocks/layouts/${slugOf(name)}.jsx`])
const kept = (names) => (Array.isArray(names) ? names.filter(paged) : built(names))
const built = (groups) => Object.fromEntries(Object.entries(groups).map(([group, names]) => [group, kept(names)]).filter(([, names]) => namesOf(names).length))

/**
 * THE SITE. A section's groups are its rail, its landing and its pages. Where `components` is set a name is a component:
 * its words are `content/<slug>.md`, its examples `examples/<slug>/*.jsx`, its props the component's own comment; one with
 * no words and a layout in `blocks/layouts/` is that layout's page. Anywhere else a name is a page. A group that holds
 * groups of its own is written as an object of them.
 */
export const SECTIONS = [
  {
    id: 'docs', label: 'Docs', path: '/docs', icon: 'book-open',
    lead: 'Install KOL and start using it.',
    groups: {
      Guides: ['Installation', 'Dark mode', 'States', 'Skills', 'Figma'],
      Theme: ['Surfaces', 'Accent', 'Controls', 'Status', 'Set your own'],
      Type: ['Fonts', 'Page roles', 'App roles'],
    },
  },
  {
    id: 'components', label: 'Components', path: '/components', icon: 'component-01', components: true,
    lead: 'The parts every app and tool is built from.',
    groups: built({
      Atoms: ['Avatar', 'Badge', 'Button', 'Checkbox', 'ControlSlider', 'Divider', 'FieldError', 'IconLoader', 'Kbd', 'Progress', 'Rating', 'Switch', 'Text', 'Textarea', 'Toggle'],
      Molecules: ['Accordion', 'Alert', 'Breadcrumb', 'ButtonGroup', 'Card', 'CardSection', 'Carousel', 'CodeBlock', 'Collapsible', 'ContextMenu', 'ControlGroup', 'ControlSliderGroup', 'ControlsCard', 'MenuDropdown', 'DropZone', 'EmptyState', 'Input', 'SegmentedField', 'InputGroup', 'InputSuggest', 'Item', 'LabeledControl', 'LinkPreview', 'Media', 'Menu', 'MenuSelect', 'OptionRow', 'Output', 'Pagination', 'PopoverPanel', 'RadioGroup', 'Resizable', 'Rich text', 'ScrollArea', 'Skeleton', 'Stepper', 'TabsRow', 'Toast', 'ToggleGroup', 'Tooltip'],
      Organisms: ['AlertDialog', 'CommandOverlay', 'DatePicker', 'ModalShell', 'Questionnaire', 'Rail', 'Terminal'],
      Charts: ['Chart', 'RadialBars', 'LineageChart'],
      Navigation: ['NavRow', 'MenuNavigation', 'MenuBar', 'RailSwitcher', 'Sidebar to icons', 'Sidebar with sections', 'Sidebar with a file tree'],
      Files: ['AssetGrid', 'Tree', 'Files', 'FilesList', 'MediaLibrary', 'Table', 'Database', 'CmsCollection'],
      'Design tools': {
        Layouts: ['A4Page'],
        Alignment: ['AlignmentGrid', 'OriginPicker', 'TransformationsPanel'],
        Bezier: ['Bezier', 'PathNodeOverlay'],
        Canvas: ['Canvas', 'CanvasGuides', 'CanvasRuler', 'PointReadout', 'SelectionMeasure', 'TabsDocument', 'ToolRail', 'ZoomBar'],
        Color: ['PickerFill', 'Eyedropper', 'PaletteGenerator', 'Swatch', 'SwatchStack'],
        Stroke: ['Stroke'],
        Functions: ['FunctionPlot'],
        Analog: ['ControlKnob', 'ControlKnobGroup', 'FlipToggle', 'JackSocket', 'LED', 'LightPad', 'Modular', 'XYPad'],
        Time: ['Timecode', 'TimelineDock', 'TimeStrip', 'Transport'],
        Foundry: ['GlyphMetrics', 'TypeTester', 'VariableLoader', 'VariablePlayer'],
        Editor: ['ChassisEditor', 'ChassisHome', 'ConstructionFrameLine', 'DeckSections', 'EditBar', 'GlyphCell', 'HomeRail', 'LeftRail', 'RailAct', 'RailAppearance', 'RailLayout', 'RailPosition', 'RailResize', 'RailResizeSplit', 'RailSizeRow', 'RailTweaks', 'SelectionOverlay', 'SwitcherTools', 'TypeInfoLetter', 'TypeInfoSelection', 'TypeInfoNib', 'TypeScreenChrome', 'WindowExport', 'WindowFrame', 'WindowNew'],
      },
      Mobile: ['MobileHome', 'MobileFiles', 'MobileFileList', 'MobileBrowse', 'MobileWork', 'MobileTools', 'MobilePicker', 'MobileStart', 'MobilePlaces', 'PhoneRail', 'PhoneScreen'],
      Workbox: ['Schedule'],
      Site: ['AppLanding', 'SignInPage'],
    }),
  },
  {
    id: 'products', label: 'Products', path: '/products', icon: 'package',
    lead: 'Whole apps and frames, live at three widths.',
    groups: {
      Products: ['Folio', 'Docs', 'Media', 'Metric', 'Database', 'Terminal', 'Schedule'],
      Tools: ['Pulse', 'Database CLI', 'vcap'],
      Frames: ['Chassis', 'Classic', 'Mobile views', 'Site', 'Website'],
    },
  },
  {
    id: 'icons', label: 'Icons', path: '/icons', icon: 'grid',
    lead: 'Every icon in the set.',
    groups: {},
  },
]

/** Where an address the site used to have leads now. */
export const MOVED = {
  '/blocks': '/components',
  '/blocks/sidebar-to-icons': '/components/sidebar-to-icons',
  '/blocks/sidebar-with-sections': '/components/sidebar-with-sections',
  '/blocks/sidebar-with-a-file-tree': '/components/sidebar-with-a-file-tree',
  '/blocks/mobile-views': '/products/mobile-views',
  '/components/nav-group': '/components/nav-row#nav-group',
  '/components/file-table': '/components/files-list',
  '/blocks/database': '/products/database',
  '/blocks/terminal': '/products/terminal',
  '/products/mobile': '/products/chassis#mobile',
  '/products/file-types': '/products/media#file-types',
  '/products/app-shell': '/products/classic',
  '/products/app-hub': '/products/classic?variant=hub',
  '/products/app-studio': '/products/classic?variant=studio',
  '/products/site-layout': '/products/site',
  '/products/shell-layout': '/products/site?variant=shell',
  '/products/website-layout': '/products/website',
  '/charts': '/components/chart',
  '/charts/chart': '/components/chart',
  '/cli': '/products/pulse',
  '/cli/pulse': '/products/pulse',
  '/cli/database': '/products/database-cli',
  '/theme': '/docs/surfaces',
  '/type': '/docs/fonts',
}

export function slugOf(name) {
  return name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').replace(/\s+/g, '-').toLowerCase()
}
export const hrefOf = (section, name) => `${section.path}/${slugOf(name)}`
/** The pages before and after a path, in the order the site lists them. */
export const neighboursOf = (path) => {
  const all = SECTIONS.flatMap((s) => pagesIn(s).map(({ name }) => ({ name, href: hrefOf(s, name) })))
  const at = all.findIndex((p) => p.href === path)
  return { prev: all[at - 1], next: all[at + 1] }
}
/** The names in a group, whether it lists them or holds them in groups of its own. */
export function namesOf(names) {
  return Array.isArray(names) ? names : Object.values(names).flat()
}
/** Every page of a section with its group, and `sub` where the group holds groups of its own. */
export const pagesIn = (section) => Object.entries(section.groups).flatMap(([group, names]) => (Array.isArray(names)
  ? names.map((name) => ({ name, group }))
  : Object.entries(names).flatMap(([sub, under]) => under.map((name) => ({ name, group, sub })))))
export const groupOf = (name) => SECTIONS.flatMap(pagesIn).find((p) => p.name === name)?.group
/** The address of a page by its name, or nothing when it has no page. */
export const hrefOfName = (name) => {
  for (const s of SECTIONS) if (pagesIn(s).some((p) => p.name === name)) return hrefOf(s, name)
  return null
}
