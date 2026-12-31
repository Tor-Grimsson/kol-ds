/**
 * What a page of Blocks or Products says of its layout, by its slug.
 *
 * `text` is its sentence. `choice` is what the bar over the preview switches between: the picked value goes to the layout
 * as the prop `name` and stands in the address, `/view/<slug>/<value>`. `at` is the page the layout opens on, on a choice's
 * option or on the whole entry. `code` is the app's file shown in place of the layout's own. `component` is the component
 * page with its props and examples. `made` is the few parts that make it what it is, each by its page's name or as
 * `[words, page]`. `also` is a second preview under the first, by its slug. `frames` shows the layout in a mobile frame and a
 * tablet frame in place of the widths. `wall` draws every option of the choice in a mobile frame, side by side. `src` is the folder whose files Code lists. `router: false` is a layout that brings
 * its own router and takes the address it stands at as `base`.
 */
export const ABOUT = {
  'sidebar-to-icons': { text: 'An app rail that rests as a column of icons, opens to show their names, and on a phone comes in from a button.' },
  'sidebar-with-sections': { text: 'A rail with its places in named sections and a file tree under them, that slides over the page on a phone.' },
  'sidebar-with-a-file-tree': { text: 'A rail with the files that changed, each with its status letter, over the whole project as a tree whose folders open in place.' },
  chassis: {
    text: 'The frame an app stands in.',
    choice: { name: 'variant', label: 'Screen', options: [{ value: 'home', label: 'Home' }, { value: 'editor', label: 'Working screen' }], default: 'home' },
    made: ['Rail', 'ToolRail', 'NavRow', 'FilesList', 'Menu'],
    also: 'mobile',
  },
  mobile: {
    title: 'Mobile',
    text: 'The frame an app stands in on mobile and on an upright tablet. On its side a tablet has the desktop frame.',
    component: '/components/phone-screen',
    frames: true,
    choice: {
      name: 'variant', label: 'Screen', default: 'home',
      options: [{ value: 'home', label: 'Home' }, { value: 'list', label: 'A list' }, { value: 'file', label: 'An open file' }, { value: 'rail', label: 'The rail' }],
    },
  },
  'mobile-views': {
    text: 'The screens an app is made of on mobile, side by side. Press them.',
    component: '/components/mobile-home',
    wall: true,
    choice: {
      name: 'variant', label: 'Screen', default: 'start',
      options: [
        { value: 'start', label: 'Preview start' },
        { value: 'browse', label: 'Browse' },
        { value: 'home', label: 'Home' },
        { value: 'files', label: 'Files' },
        { value: 'work', label: 'Work' },
        { value: 'sections', label: 'Home with sections' },
        { value: 'list', label: 'A list with search' },
        { value: 'file', label: 'A file' },
        { value: 'settings', label: 'Settings in a rail' },
        { value: 'form', label: 'A form' },
        { value: 'menu', label: 'A menu' },
      ],
    },
    made: ['MobileHome', 'PhoneRail', 'PhoneScreen', 'Menu'],
  },
  folio: { text: 'A library of texts, its reader and its writer.', router: false, code: 'folio/src/App.jsx', made: ['Rich text', 'Tree', 'CodeBlock', 'MenuDropdown', 'TabsRow'] },
  docs: {
    text: "An app's written pages, in the Chassis or alone.",
    choice: {
      name: 'variant', label: 'Shape', default: 'chassis',
      options: [
        { value: 'chassis', label: 'In the Chassis', at: '/docs', code: 'folio/src/docs/Docs.jsx' },
        { value: 'alone', label: 'Alone', code: 'docs/src/App.jsx' },
      ],
    },
    router: false,
    made: ['NavRow', 'Rich text', 'CodeBlock', 'Table'],
  },
  media: { text: 'The files in a bucket.', code: 'media/src/App.jsx', made: ['Files', 'Media', 'ContextMenu', 'ModalShell'] },
  metric: { text: 'Figures and charts over one period.', code: 'metric/src/demo7/DemoSeven.jsx', src: 'metric/src', made: [['Charts', 'Chart'], 'Table', 'DatePicker', 'Card'] },
  database: { text: 'A database viewer: the tables and their columns on a rail, a query editor and the result.', component: '/components/database', made: ['Tree', 'Table', 'CodeBlock', 'Rail'] },
  terminal: {
    text: 'The command line in a window. Option+L opens and closes it, and Escape ends what is running, then closes it.',
    component: '/components/terminal',
    made: ['Terminal', ['Pulse, a program', 'Pulse'], ['Database CLI, a program', 'Database CLI']],
    choice: {
      name: 'variant', label: 'Version', default: 'floating',
      options: [{ value: 'floating', label: 'Floating' }, { value: 'slide-in', label: 'Slide-in' }, { value: 'full', label: 'Whole screen' }, { value: 'window', label: 'S, M and L' }],
    },
  },
  schedule: {
    text: 'One calendar with four views, day, week, month and timeline, and a switch between them.',
    component: '/components/schedule',
    made: ['Schedule', 'ToggleGroup', 'Button'],
    choice: { name: 'variant', label: 'Shape', options: [{ value: 'alone', label: 'Alone' }, { value: 'chassis', label: 'In the Chassis' }], default: 'alone' },
  },
  classic: {
    text: 'The app rail beside a tool.',
    router: false,
    choice: {
      name: 'variant', label: 'Frame', default: 'shell',
      options: [
        { value: 'shell', label: 'Frame', text: 'The app rail beside a tool.', at: '/app/HubSettings', code: 'layouts/src/App.jsx' },
        { value: 'hub', label: 'With pages', text: 'The app rail and the standard pages around a tool.', code: 'layouts/src/media/App.jsx' },
        { value: 'studio', label: 'With studio', text: 'The pages of a studio app: Home, Library, Create, the studio itself and Settings.', code: 'layouts/src/studio/App.jsx' },
      ],
    },
    made: ['Rail', 'NavRow', 'CommandOverlay', 'Card'],
  },
  site: {
    text: 'A site with a rail of its pages at the left and the headings of the open one at the right.',
    router: false,
    choice: {
      name: 'variant', label: 'Frame', default: 'site',
      options: [
        { value: 'site', label: 'Site layout', text: 'A site with a rail of its pages at the left and the headings of the open one at the right.', at: '/site/CategoryPage', code: 'layouts/src/App.jsx' },
        { value: 'shell', label: 'Shell layout', text: 'Two rails around a written page.', at: '/shell/DocumentationReader', code: 'layouts/src/App.jsx' },
      ],
    },
    made: ['NavRow', 'Rich text', 'CommandOverlay'],
  },
  website: { text: 'A top bar with a full-screen menu, pages from edge to edge, and a footer.', router: false, at: '/website/ContentCollection', code: 'layouts/src/App.jsx', made: ['MenuNavigation', 'Card', 'Carousel'] },
}

/** Where a view address the site used to have leads now. */
export const MOVED_VIEWS = {
  'app-shell': 'classic/shell', 'app-hub': 'classic/hub', 'app-studio': 'classic/studio',
  'site-layout': 'site/site', 'shell-layout': 'site/shell', 'website-layout': 'website',
}
