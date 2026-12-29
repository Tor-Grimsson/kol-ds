const CONTENT = import.meta.glob('./content/*.md', { query: '?raw', import: 'default' })
const built = (groups) => Object.fromEntries(Object.entries(groups).map(([group, names]) => [group, names.filter((name) => CONTENT[`./content/${slugOf(name)}.md`])]).filter(([, names]) => names.length))

/**
 * THE SITE. A section's groups are its rail, its landing and its pages. Where `components` is set a name is a component:
 * its words are `content/<slug>.md`, its examples `examples/<slug>/*.jsx`, its props the component's own comment.
 * Anywhere else a name is a page.
 */
export const SECTIONS = [
  {
    id: 'docs', label: 'Docs', path: '/docs', icon: 'book-open',
    lead: 'Install KOL and start using it.',
    groups: { Guides: ['Installation', 'Dark mode', 'States', 'Skills', 'Figma'] },
  },
  {
    id: 'components', label: 'Components', path: '/components', icon: 'component-01', components: true,
    lead: 'The parts every app and tool is built from.',
    groups: built({
      Atoms: ['Avatar', 'Badge', 'Button', 'Checkbox', 'ControlSlider', 'Divider', 'IconLoader', 'Kbd', 'Progress', 'Switch', 'Text', 'Textarea', 'Toggle'],
      Molecules: ['Accordion', 'Alert', 'Breadcrumb', 'ButtonGroup', 'Card', 'CardSection', 'Carousel', 'CodeBlock', 'Collapsible', 'ContextMenu', 'ControlGroup', 'ControlSliderGroup', 'ControlsCard', 'MenuDropdown', 'EmptyState', 'Input', 'SegmentedField', 'InputGroup', 'InputSuggest', 'Item', 'LabeledControl', 'LinkPreview', 'Media', 'Menu', 'MenuBar', 'MenuNavigation', 'MenuSelect', 'NavGroup', 'NavRow', 'Pagination', 'PopoverPanel', 'RadioGroup', 'Resizable', 'Rich text', 'ScrollArea', 'Skeleton', 'Stepper', 'TabsRow', 'Toast', 'ToggleGroup', 'Tooltip', 'Tree'],
      Organisms: ['AlertDialog', 'AppLanding', 'CommandOverlay', 'Database', 'DatePicker', 'ModalShell', 'Questionnaire', 'Rail', 'Table', 'Terminal'],
      Charts: ['Chart'],
      Files: ['Files', 'FileTable'],
    }),
    later: built({
      Workbox: ['Schedule'],
      Alignment: ['AlignmentGrid', 'OriginPicker', 'TransformationsPanel'],
      Bezier: ['Bezier', 'PathNodeOverlay'],
      Canvas: ['Canvas', 'CanvasGuides', 'CanvasRuler', 'OutputFrame', 'SelectionMeasure', 'TabsDocument', 'ToolRail', 'ZoomBar'],
      Color: ['PickerFill', 'Eyedropper', 'PaletteGenerator', 'Swatch', 'SwatchStack'],
      Stroke: ['Stroke'],
      Functions: ['FunctionPlot'],
      Analog: ['ControlKnob', 'ControlKnobGroup', 'FlipToggle', 'JackSocket', 'LED', 'XYPad'],
      Time: ['Timecode', 'TimelineDock', 'TimeStrip', 'Transport'],
      Foundry: ['GlyphMetrics', 'TypeTester', 'VariableLoader', 'VariablePlayer'],
      Phone: ['PhoneRail', 'PhoneScreen'],
    }),
  },
  {
    id: 'blocks', label: 'Blocks', path: '/blocks', icon: 'layout',
    lead: 'Standard layouts, ready to copy.',
    groups: { Layouts: ['Sidebar to icons', 'Sidebar with sections', 'Sidebar with a file tree'] },
  },
  {
    id: 'products', label: 'Products', path: '/products', icon: 'package',
    lead: 'Whole apps and frames, live at three widths.',
    groups: {
      Products: ['Chassis', 'Mobile', 'Folio', 'App hub', 'Docs', 'Media', 'File types', 'Metric', 'Database', 'Terminal', 'Schedule'],
      Frames: ['App shell', 'App studio', 'Site layout', 'Shell layout', 'Website layout'],
    },
  },
  {
    id: 'charts', label: 'Charts', path: '/charts', icon: 'chart-bars', components: true,
    lead: 'The charts a dashboard is built from.',
    groups: built({ Charts: ['Chart'] }),
  },
  {
    id: 'cli', label: 'CLI', path: '/cli', icon: 'terminal',
    lead: 'Programs that run in the terminal, live on their pages.',
    groups: { Programs: ['Pulse', 'Database'] },
  },
  {
    id: 'theme', label: 'Theme', path: '/theme', icon: 'palette',
    lead: 'The colours you can set.',
    groups: {},
  },
  {
    id: 'type', label: 'Type', path: '/type', icon: 'type',
    lead: 'The fonts and text styles.',
    groups: {},
  },
  {
    id: 'icons', label: 'Icons', path: '/icons', icon: 'grid',
    lead: 'Every icon in the set.',
    groups: {},
  },
]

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
export const pagesIn = (section) => Object.entries(section.groups).flatMap(([group, names]) => names.map((name) => ({ name, group })))
/** The design tools: their pages still open at their address, and nothing lists them until Core is done (plan 2.53). */
export const laterIn = (section) => Object.entries(section.later ?? {}).flatMap(([group, names]) => names.map((name) => ({ name, group })))
export const groupOf = (name) => SECTIONS.flatMap((s) => [...pagesIn(s), ...laterIn(s)]).find((p) => p.name === name)?.group
/** The address of a page by its name, or nothing when it has no page. */
export const hrefOfName = (name) => {
  for (const s of SECTIONS) if ([...pagesIn(s), ...laterIn(s)].some((p) => p.name === name)) return hrefOf(s, name)
  return null
}
