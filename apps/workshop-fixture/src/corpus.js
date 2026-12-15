import { buildInventory, fileLabel } from '@kolkrabbi/kol-markdown'
import { COMPONENTS, BLOCKS, SETS } from './components.js'

export const SPACES = [
  { id: 'components', label: 'Components', icon: 'component-01', path: '/components' },
  { id: 'blocks', label: 'Blocks', icon: 'layout', path: '/blocks' },
  { id: 'sets', label: 'Sets', icon: 'view-list', path: '/sets' },
  { id: 'docs', label: 'Docs', icon: 'book-open', path: '/docs' },
  { id: 'apps', label: 'Apps', icon: 'grid', path: '/apps' },
  { id: 'development', label: 'Development', icon: 'library', path: '/development' },
]

export const docSpace = (file) => (relPath(file).startsWith('development/') ? 'development' : 'docs')
export const docHref = (id, file) => (file && docSpace(file) === 'development' ? `/development/${id}` : `/docs/${id}`)
export const componentHref = (slug) => `/components/${slug}`

function relPath(file) { return file.replace(/^.*?docs\//, '') }
const labelFromSlug = (s = '') => s.replace(/^\d+-/, '').replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase())

export const DEV_PAGES = [
  { id: 'dev-references', title: 'References', description: 'Who uses what — counted from the blocks and sets.', href: '/development/references' },
  { id: 'dev-quarantine', title: 'Quarantine', description: 'What is held out of the sidebar until its rule is written.', href: '/development/quarantine' },
]

export function buildCorpus(modules) {
  const inventory = buildInventory(modules)

  const tree = (() => {
    const groups = new Map()
    for (const d of inventory) {
      const [category, chapter] = relPath(d.file).split('/')
      const key = `${category}/${chapter}`
      if (!groups.has(key)) groups.set(key, { category, chapter, docs: [] })
      groups.get(key).docs.push(d)
    }
    return [...groups.values()]
      .sort((a, b) => `${a.category}/${a.chapter}`.localeCompare(`${b.category}/${b.chapter}`))
      .map(({ category, chapter, docs }) => {
        const index = docs.find((d) => /\/index\.md$/i.test(d.file))
        return {
          id: `vault-${category}-${chapter}`,
          category,
          label: labelFromSlug(chapter),
          ...(index ? { path: docHref(index.id, index.file) } : {}),
          children: [
            ...(index ? [{ id: `vd-${index.id}`, label: 'About', path: docHref(index.id, index.file) }] : []),
            ...docs
              .filter((d) => d !== index)
              .sort((a, b) => a.file.localeCompare(b.file))
              .map((d) => ({ id: `vd-${d.id}`, label: fileLabel(d.file), path: docHref(d.id, d.file) })),
          ],
        }
      })
  })()

  const tiers = ['Atoms', 'Molecules', 'Organisms', 'Utilities']
  const componentTree = tiers.map((tier) => ({
    id: `tier-${tier.toLowerCase()}`,
    label: tier,
    children: COMPONENTS.filter((c) => c.category === tier).map((c) => ({ id: `cmp-${c.slug}`, label: c.name, path: componentHref(c.slug) })),
  }))

  const searchItems = [
    ...inventory.map((d) => {
      const category = relPath(d.file).split('/')[0]
      return {
        id: `doc-${d.id}`,
        title: d.title,
        kind: d.metadata.type === 'index' ? 'index' : 'doc',
        space: docSpace(d.file),
        category: labelFromSlug(category),
        tags: d.metadata.tags || [],
        headings: d.headings,
        description: d.metadata.description || '',
        date: d.metadata.updated,
        status: d.metadata.status,
        href: docHref(d.id, d.file),
      }
    }),
    ...COMPONENTS.map((c) => ({
      id: `cmp-${c.slug}`,
      title: c.name,
      kind: 'component',
      space: 'components',
      category: c.category,
      tags: c.tags,
      keywords: [c.fn, c.pkg],
      description: c.description,
      href: componentHref(c.slug),
    })),
    ...BLOCKS.map((b) => ({ id: `block-${b.key}`, title: b.title, kind: 'block', space: 'blocks', category: 'Blocks', keywords: b.uses, description: b.description, href: `/blocks/${b.key}` })),
    ...SETS.map((s) => ({ id: `set-${s.key}`, title: s.title, kind: 'set', space: 'sets', category: 'Sets', keywords: s.members, description: s.description, href: `/sets/${s.key}` })),
    ...DEV_PAGES.map((p) => ({ ...p, kind: 'page', space: 'development', category: 'Development' })),
  ]

  const byId = Object.fromEntries(inventory.map((d) => [d.id, docHref(d.id, d.file)]))
  const hrefOf = (id) => byId[id] ?? docHref(id)

  return { inventory, tree, componentTree, searchItems, hrefOf }
}
