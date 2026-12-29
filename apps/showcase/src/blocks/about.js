/**
 * What a page of Blocks or Products says of its layout, by its slug.
 *
 * `text` is its sentence. `choice` is what the bar over the preview switches between: the picked value goes to the layout
 * as the prop `name` and stands in the address, `/view/<slug>/<value>`. `at` is the page the layout opens on, on a choice's
 * option or on the whole entry. `code` is the app's file shown in place of the layout's own. `component` is the component
 * page with its props and examples. `frames` shows the layout in a mobile frame and a tablet frame in place of the width switch. `router: false` is a layout that brings its own router and takes the address it stands
 * at as `base`.
 */
export const ABOUT = {
  'sidebar-to-icons': { text: 'An app rail that rests as a column of icons, opens to show their names, and on a phone comes in from a button.' },
  'sidebar-with-sections': { text: 'A rail with its places in named sections and a file tree under them, that slides over the page on a phone.' },
  'sidebar-with-a-file-tree': { text: 'A rail with the files that changed, each with its status letter, over the whole project as a tree whose folders open in place.' },
  chassis: {
    text: 'The frame an app stands in.',
    choice: { name: 'variant', label: 'Screen', options: [{ value: 'home', label: 'Home' }, { value: 'editor', label: 'Working screen' }], default: 'home' },
  },
  mobile: {
    text: 'The frame an app stands in on mobile and on an upright tablet. On its side a tablet has the desktop frame.',
    component: '/components/phone-screen',
    frames: true,
    choice: {
      name: 'variant', label: 'Screen', default: 'home',
      options: [{ value: 'home', label: 'Home' }, { value: 'list', label: 'A list' }, { value: 'file', label: 'An open file' }, { value: 'rail', label: 'The rail' }],
    },
  },
  folio: { text: 'A library of texts, its reader and its writer.', router: false, code: 'folio/src/App.jsx' },
  'app-hub': { text: 'The app rail and the standard pages around a tool.', code: 'layouts/src/media/App.jsx' },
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
  },
  media: { text: 'The files in a bucket.', code: 'media/src/App.jsx' },
  metric: { text: 'Figures and charts over one period.', code: 'metric/src/demo7/DemoSeven.jsx' },
  database: { text: 'A database viewer: the tables and their columns on a rail, a query editor and the result.', component: '/components/database' },
  terminal: {
    text: 'The command line in a window. Option+L opens and closes it, and Escape ends what is running, then closes it.',
    component: '/components/terminal',
    choice: {
      name: 'variant', label: 'Version', default: 'floating',
      options: [{ value: 'floating', label: 'Floating' }, { value: 'slide-in', label: 'Slide-in' }, { value: 'full', label: 'Whole screen' }, { value: 'window', label: 'S, M and L' }],
    },
  },
  schedule: {
    text: 'One calendar with four views, day, week, month and timeline, and a switch between them.',
    component: '/components/schedule',
    choice: { name: 'variant', label: 'Shape', options: [{ value: 'alone', label: 'Alone' }, { value: 'chassis', label: 'In the Chassis' }], default: 'alone' },
  },
  'app-shell': { text: 'The app rail beside a tool.', router: false, at: '/app/HubSettings', code: 'layouts/src/App.jsx' },
  'app-studio': { text: 'The pages of a studio app: Home, Library, Create, the studio itself and Settings.', code: 'layouts/src/studio/App.jsx' },
  'site-layout': { text: 'A site with a rail of its pages at the left and the headings of the open one at the right.', router: false, at: '/site/SiteHero', code: 'layouts/src/App.jsx' },
  'shell-layout': { text: 'Two rails around a written page.', router: false, at: '/shell/DocumentationReader', code: 'layouts/src/App.jsx' },
  'website-layout': { text: 'A top bar with a full-screen menu, pages from edge to edge, and a footer.', router: false, at: '/website/SiteHero', code: 'layouts/src/App.jsx' },
}
