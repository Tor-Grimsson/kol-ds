import { COMPONENTS_AZ, CATEGORY_LABELS, groupComponents, TOP_LEVEL, hasPreview, PACKAGE_ORDER, packageLabel } from './registry.js'
import { BLOCKS } from '../lib/blocks-registry.js'
import { ICON_CATEGORIES, categoryOf } from './icon-categories.js'
import { SETS } from '../lib/sets-registry.js'
import { CARDS } from '../lib/cards-registry.js'
import { VAULT, VAULT_TREE, MDX_DOCS, vaultDocHref } from './vault.js'
import { isSurfaceAdmitted, isComponentAdmitted, anyComponentsAdmitted, isChapterAdmitted, isCategoryAdmitted } from './admitted.js'

import { labelFromSlug as label } from './labels.js'
import { KOL_ICON_TAGS } from '@kolkrabbi/kol-icons'
import { ICON_SETS } from './icon-sets.js'

/**
 * shell-nav — the adapter from the showcase's own data into the shapes
 * @kolkrabbi/kol-workshop's ShellLayout wants.
 *
 * The showcase has THREE content types where the website's workshop had two:
 *   1. components — 197 entries derived from package barrels (roster.js)
 *   2. surfaces   — hand-authored pages (foundations, icons, blocks, sets, docs)
 *   3. markdown   — the repo's own docs/ vault (injected by the consumer)
 * The shell only needs `routes` (header tabs + optional child trees) and
 * `searchItems`; everything else is rendered through `renderSidebar`, so the
 * component tree keeps its Atomic⇄Function grouping toggle.
 *
 * Nothing here decides IA order — that is a user ruling. This file only maps.
 */

export const ALL_ROUTES = [
  { id: 'library', label: 'Library', icon: 'layers', path: '/library' },
  { id: 'styles', label: 'Styles', icon: 'drop', path: '/styles' },
  { id: 'docs', label: 'Docs', icon: 'book-open', path: '/docs' },
  { id: 'search', label: 'Search', icon: 'search', path: '/search' },
  { id: 'development', label: 'Development', icon: 'code', path: '/development' },
]

export const LIBRARY_CHAPTERS = [
  { id: 'composition', label: 'Composition', path: '/composition' },
  { id: 'collection', label: 'Collection', path: '/collection' },
]
export const LIBRARY_CHILDREN = {
  composition: [
    { id: 'components', label: 'Components', path: '/components' },
    { id: 'blocks', label: 'Modules', path: '/modules' },
    { id: 'templates', label: 'Templates', path: '/templates' },
    { id: 'apps', label: 'Apps', path: '/apps' },
  ],
  collection: [
    { id: 'sets', label: 'Sets', path: '/sets' },
    { id: 'packages', label: 'Packages', path: '/packages' },
  ],
}
export const parentOf = (childId) =>
  Object.keys(LIBRARY_CHILDREN).find((k) => LIBRARY_CHILDREN[k].some((c) => c.id === childId)) ?? childId
const libraryAdmitted = () => Object.values(LIBRARY_CHILDREN).flat().some((c) =>
  c.id === 'components' ? anyComponentsAdmitted() : c.id === 'packages' || isSurfaceAdmitted(c.id))

const lookupDoc = (file) => VAULT.find((d) => d.file.endsWith(file))
export const LOOKUP_ROOT = '/library/lookup'
export const LOOKUP = [
  { label: 'Names', icon: 'bookmark', file: '00-overview/05-names.md', description: 'What every level and kind is called, the site tree, and the plan shape.' },
  { label: 'Opacity', icon: 'opacity', file: '01-foundations/10-opacity-lookup.md', description: 'Every ink ladder, role and stop.' },
  { label: 'Sizes', icon: 'resize-fixed', file: '01-foundations/09-size-lookup.md', description: 'One height per size, every family.' },
  { label: 'Color', icon: 'drop', file: '01-foundations/11-color-lookup.md', description: 'Every color value, looked up.' },
  { label: 'Typography', icon: 'type', file: '01-foundations/12-typography-lookup.md', description: 'Every type class, with its real values.' },
  { label: 'Tones', icon: 'brightness', file: '01-foundations/13-tone-lookup.md', description: 'The seven control tones, ordered by depth.' },
  { label: 'Tiers', icon: 'layers', file: '03-components/00-taxonomy.md', description: 'Atom, molecule, organism, utility — what each is.' },
  { label: 'Placement', icon: 'target', file: '03-components/02-placement.md', description: 'The runbook for placing a new component.' },
].map((x) => ({ ...x, doc: lookupDoc(x.file) })).filter((x) => x.doc)
  .map((x) => ({ id: `lookup-${x.doc.id}`, label: x.label, icon: x.icon, description: x.description, path: `${LOOKUP_ROOT}/${x.doc.id}` }))

export const START_ROOT = '/library/start'
export const START = [
  { label: 'Introduction', icon: 'info', file: '00-overview/INDEX.md', description: 'What KOL is, and what it ships.' },
  { label: 'Installation', icon: 'download', file: '00-overview/03-install.md', description: 'The install lines and the consumer contract.' },
].map((x) => ({ ...x, doc: lookupDoc(x.file) })).filter((x) => x.doc)
  .map((x) => ({ id: `start-${x.doc.id}`, label: x.label, icon: x.icon, description: x.description, path: `${START_ROOT}/${x.doc.id}` }))

const lookupPages = (...labels) => LOOKUP.filter((x) => labels.includes(x.label))
export const LOOKUP_GROUPS = [
  { id: 'lookup-start', label: 'Start', path: START_ROOT, description: 'What KOL is and how to install it.', items: START },
  { id: 'lookup-foundations', label: 'Foundations', path: `${LOOKUP_ROOT}/foundations`, description: 'Opacity, sizes, color, typography and tones — every value, looked up.', items: lookupPages('Opacity', 'Sizes', 'Color', 'Typography', 'Tones') },
  { id: 'lookup-taxonomy', label: 'Taxonomy', path: `${LOOKUP_ROOT}/taxonomy`, description: 'What each level is called, the tiers, and where a component belongs.', items: lookupPages('Names', 'Tiers', 'Placement') },
]

export const DOCS_GUIDES = [
  { id: 'docs-shell', label: 'Shell & Layout', path: '/styles/shell-and-layout' },
  { id: 'docs-menus', label: 'Menus', path: '/styles/menus' },
  { id: 'docs-loaders', label: 'Loaders', path: '/styles/loaders' },
  { id: 'docs-type-roles', label: 'Type roles', path: '/styles/type-roles' },
]

export const DOCS_SPECIMENS = [
  { id: 'spec-foundations', label: 'Tokens', path: '/foundations/tokens', source: 'packages/theme/kol-theme.css · kol-opacity.css' },
  { id: 'spec-color', label: 'Color', path: '/foundations/color', source: 'packages/theme/kol-color.css · packages/framework/kol-brand-color.css' },
  { id: 'spec-styles', label: 'Styles', path: '/foundations/styles', source: 'showcase/src/usage/styles.json (scripts/extract-styles.mjs)' },
  { id: 'spec-effects', label: 'Effects', path: '/foundations/effects', source: 'showcase/src/usage/styles.json (scripts/extract-styles.mjs)' },
  { id: 'spec-typography', label: 'Typography', path: '/foundations/typography', source: 'packages/theme/kol-typography.css · kol-type-roles.css' },
  { id: 'spec-mono', label: 'TG Rot Mono', path: '/foundations/mono', parent: 'spec-typography', source: 'packages/theme/kol-typography-mono.css' },
  { id: 'spec-tones', label: 'Tones', path: '/foundations/tones', parent: 'spec-color', source:'packages/component/src/utilities/tone.js · packages/theme/kol-color.css' },
]

export const DEV_TOOLS = [
  { id: 'dev-references', label: 'References', path: '/references', description: 'The reference graph — what depends on what, with a weight.' },
  { id: 'dev-quarantine', label: 'Quarantine', path: '/quarantine', description: 'What the sidebar admits, what it holds, and the rule each waits on.' },
]

export const SEARCH_VIEWS = [
  { value: 'results', label: 'Results', path: '/search/results' },
  { value: 'tags', label: 'Tags', path: '/search/tags', description: 'Every tag in use, by namespace, with its count.' },
  { value: 'graph', label: 'Graph', path: '/search/graph', description: 'Every tag as a node, a line where two share a page.' },
  { value: 'index', label: 'A–Z', path: '/search/index', description: 'Every page on the site, A to Z, by space.' },
]

export const LAST_QUERY_KEY = 'kol-search-last-query'
export const lastSearchQuery = () => { try { return sessionStorage.getItem(LAST_QUERY_KEY) ?? '' } catch { return '' } }

export const DEV_RECORDS = [
  { id: 'dev-phase-log', label: 'Phase log', path: '/development/log', description: 'Every run of work, newest first — the phases, the decisions, the plan behind each.' },
  { id: 'dev-open-questions', label: 'Open questions', path: '/development/open-questions', description: 'Decisions still waiting, shown side by side so they are picked by eye.' },
]

export const SHELL_ROUTES = ALL_ROUTES.filter((r) =>
  r.id === 'development' ||
  r.id === 'styles' ||
  (r.id === 'library' ? libraryAdmitted() : isSurfaceAdmitted(r.id)))

export const SPACE_PREFIXES = {
  '/styles': ['/styles', '/foundations', '/icons'],
  '/library': ['/library', '/composition', '/components', '/modules', '/blocks', '/templates', '/apps', '/app', '/collection', '/sets', '/cards', '/packages'],
  '/docs': ['/docs', '/documentation'],
  '/search': ['/search'],
  '/development': ['/development', '/references', '/quarantine', '/lobby'],
}

export const isShellTabActive = (pathname) => (href) =>
  (SPACE_PREFIXES[href] ?? [href]).some((p) => pathname === p || pathname.startsWith(`${p}/`))

const titleCase = (s = '') => s.replace(/^./, (c) => c.toUpperCase())
const vaultCategoryLabel = (file) => label(file.replace(/^.*?docs\//, '').split('/')[0])

export const buildShellSearchItems = () => {
  const componentTags = Object.fromEntries(MDX_DOCS.map((d) => [d.href, d.metadata?.tags ?? []]))
  const components = COMPONENTS_AZ.map((c) => ({
    id: `cmp-${c.slug}`,
    title: c.displayName,
    kind: 'component',
    space: 'library',
    category: CATEGORY_LABELS[c.category] ?? titleCase(c.category),
    tags: componentTags[`/components/${c.slug}`] ?? [],
    keywords: [c.name, c.pkg].filter(Boolean),
    description: c.description,
    href: `/components/${c.slug}`,
  }))
  const surfaces = [
    ...ALL_ROUTES.flatMap((r) => [
      { id: `space-${r.id}`, title: r.label, kind: 'space', space: r.id, category: 'Spaces', href: r.path },
      ...(r.id === 'library' ? LIBRARY_CHAPTERS.flatMap((ch) => [
        { id: `space-${ch.id}`, title: ch.label, kind: 'space', space: 'library', category: 'Library', href: ch.path },
        ...LIBRARY_CHILDREN[ch.id].map((c) => ({ id: `space-${c.id}`, title: c.label, kind: 'space', space: 'library', category: ch.label, href: c.path })),
      ]) : []),
    ]),
  ]
  const blocks = BLOCKS.map((b) => ({ id: `block-${b.key}`, title: b.title, kind: 'block', space: 'library', category: 'Modules', href: `/modules/${b.key}` }))
  const sets = SETS.map((x) => ({ id: `set-${x.key}`, title: x.title, kind: 'set', space: 'library', category: 'Sets', href: `/sets/${x.key}` }))
  const packages = PACKAGE_ORDER.filter((dir) => TOP_LEVEL.some((c) => c.pkgDir === dir)).map((dir) => ({ id: `pkg-${dir}`, title: packageLabel(dir), kind: 'package', space: 'library', category: 'Packages', keywords: [`@kolkrabbi/kol-${dir}`], href: `/packages/${dir}` }))
  const cards = CARDS.map((c) => ({ id: `card-${c.key}`, title: c.title, kind: 'card', space: 'library', category: 'Cards', href: `/cards/${c.key}` }))
  const views = SEARCH_VIEWS.filter((v) => v.value !== 'results').map((v) => ({ id: `search-${v.value}`, title: v.label, kind: 'tool', space: 'search', category: 'Search', description: v.description, href: v.path }))
  const guides = DOCS_GUIDES.map((g) => ({ id: g.id, title: g.label, kind: 'guide', space: 'styles', category: 'Guides', href: g.path }))
  const specimens = DOCS_SPECIMENS.map((g) => ({ id: g.id, title: g.label, kind: 'specimen', space: 'styles', category: 'Foundations', href: g.path }))
  const icons = Object.entries(ICON_SETS).flatMap(([set, { title: setTitle, groups }]) => {
    return [
      ...(set === Object.keys(ICON_SETS)[0] ? [{ id: 'icons', title: 'Icons', kind: 'icon set', space: 'styles', category: 'Icon sets', href: '/icons' }] : []),
      { id: `icons-${set}`, title: setTitle, kind: 'icon set', space: 'styles', category: 'Icon sets', keywords: [set], href: `/icons/${set}` },
      ...(ICON_CATEGORIES[set] ?? []).map((c) => ({ id: `icons-${set}-c-${c.slug}`, title: c.name, kind: 'icon category', space: 'styles', category: c.name, keywords: [setTitle, ...c.groups.map(label)], href: `/icons/${set}/${c.slug}` })),
      ...Object.entries(groups).flatMap(([folder, names]) => [
        { id: `icons-${set}-${folder}`, title: label(folder), kind: 'icon group', space: 'styles', category: categoryOf(set, folder)?.name ?? setTitle, href: `/icons/${set}/${folder}` },
        ...names.map((name) => ({ id: `icon-${name}`, title: name, kind: 'icon', space: 'styles', category: label(folder), within: 'Icons', withinHref: '/icons', keywords: [setTitle, ...(KOL_ICON_TAGS[name] ?? [])], href: `/icons/${set}/${folder}` })),
      ]),
    ]
  })
  const tools = DEV_TOOLS.map((t) => ({ id: t.id, title: t.label, kind: 'tool', space: 'development', category: 'Tools', description: t.description, href: t.path }))
  const records = DEV_RECORDS.map((t) => ({ id: t.id, title: t.label, kind: 'record', space: 'development', category: 'Records', description: t.description, href: t.path }))
  const vaultDocs = VAULT.map((d) => ({
    id: `doc-${d.id}`,
    title: d.title,
    kind: d.metadata?.type === 'index' ? 'index' : 'doc',
    space: vaultDocHref(d.id).startsWith('/development') ? 'development' : 'docs',
    category: vaultDocHref(d.id).startsWith('/development') ? 'Phase log' : vaultCategoryLabel(d.file),
    tags: d.metadata?.tags || [],
    headings: d.headings || [],
    description: d.metadata?.description || '',
    date: d.metadata?.updated,
    href: vaultDocHref(d.id),
  }))
  return [...surfaces, ...components, ...blocks, ...sets, ...packages, ...cards, ...views, ...guides, ...specimens, ...icons, ...tools, ...records, ...vaultDocs]
}

export const ADMITTED_COMPONENTS = TOP_LEVEL.filter((c) => isComponentAdmitted(c.category))

export const admittedVaultTree = () =>
  VAULT_TREE.filter((g) => (g.chapter ? isChapterAdmitted(g.chapter) : isCategoryAdmitted(g.category)))

export const componentTreeRoutes = (mode, unpreviewed = false) =>
  groupComponents(mode, unpreviewed ? ADMITTED_COMPONENTS : ADMITTED_COMPONENTS.filter(hasPreview)).map(([key, label, items]) => ({
    id: `cmp-${key}`,
    label,
    path: `/components/${mode === 'atomic' ? 'tier' : mode}/${key}`,
    children: items.flatMap((c) => [
      { id: c.slug, label: c.displayName, path: `/components/${c.slug}` },
      ...(c.name === 'RackCase' ? [{ id: 'hardware-modules', label: 'Modules', path: '/components/modules' }] : []),
    ]),
  }))
