import { buildInventory, fileLabel } from '@kolkrabbi/kol-workshop/engine'
import { CHAPTER_PAGES } from './chapter-pages.js'

const railTitle = (d) => fileLabel(d.file)

/**
 * THE VAULT — the repo's own docs/ library, loaded into the main shell
 * (user order, delivered 2026-07-30): every markdown doc under docs/,
 * inventoried by the workshop engine and rendered by DocumentationReader
 * with the real frontmatter panel — the kolkrabbi.io/workshop model, fed
 * this repo's content through the package's content-injection seam.
 */
export const VAULT_MODULES = import.meta.glob('../../../docs/**/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
})

const VAULT_CONTENT = Object.fromEntries(
  Object.entries(VAULT_MODULES).filter(([path]) => {
    const rel = path.replace(/^.*?docs\//, '')
    return rel.includes('/')
  })
)

export const VAULT = buildInventory(VAULT_CONTENT)

const isPhaseLog = (d) => /docs\/operations\/09-phase-log\//.test(d.file)
export const PHASE_LOG = VAULT.filter(isPhaseLog)
const PHASE_LOG_IDS = new Set(PHASE_LOG.map((d) => d.id))

export const relatedDocs = (files) => files
  .map((f) => VAULT.find((d) => d.file.endsWith(f)))
  .filter(Boolean)
  .map((d) => ({ label: d.metadata?.title ?? d.title ?? d.id, to: vaultDocHref(d.id) }))

export const vaultDocHref = (id) => (PHASE_LOG_IDS.has(id) ? `/development/log/${id}` : `/documentation/${id}`)

export const PHASE_LOG_INDEX = PHASE_LOG.find((d) => /09-phase-log\/index\.md$/i.test(d.file))
export const PHASE_LOG_ROUTE = {
  id: 'dev-phase-log',
  label: 'Phase log',
  path: '/development/log',
  children: PHASE_LOG
    .filter((d) => d !== PHASE_LOG_INDEX && !d.file.includes('/_files/'))
    .sort((a, b) => b.file.localeCompare(a.file))
    .map((d) => ({ id: `log-${d.id}`, label: d.title, path: vaultDocHref(d.id) })),
}

const relPath = (file) => file.replace(/^.*?docs\//, '')

import { labelFromSlug as label } from './labels.js'

export const VAULT_TREE = (() => {
  const groups = new Map()
  for (const d of VAULT) {
    if (isPhaseLog(d) || d.file.includes('/_files/')) continue
    const segs = relPath(d.file).split('/')

    if (segs.length === 2 && segs[1].toLowerCase() === 'index.md') continue

    const key = segs.length > 2
      ? `${segs[0]}/${segs[1]}`
      : `${segs[0]}//${segs[1]}`
    if (!groups.has(key)) groups.set(key, [])
    groups.get(key).push(d)
  }
  return [...groups.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, docs]) => {
      const loose = key.includes('//')
      const segs = key.split(loose ? '//' : '/')
      const chapter = loose ? null : segs[1]
      const indexDoc = loose ? null : docs.find((d) => /\/index\.md$/i.test(d.file))

      return {
        id: `vault-${key.replace(/\/+/g, '-')}`,
        category: segs[0],
        chapter,
        loose,
        label: loose ? fileLabel(segs[1]) : label(chapter),
        ...(indexDoc ? { path: vaultDocHref(indexDoc.id) } : {}),
        ...(loose ? { path: vaultDocHref(docs[0].id), children: [] } : {}),
        children: loose ? [] : [
          ...(indexDoc ? [{ id: `vd-${indexDoc.id}`, label: 'About', path: vaultDocHref(indexDoc.id) }] : []),
          ...docs
            .filter((d) => !/\/index\.md$/i.test(d.file))
            .slice()
            .sort((a, b) => a.file.localeCompare(b.file))
            .map((d) => ({ id: `vd-${d.id}`, label: railTitle(d), path: vaultDocHref(d.id) })),
          ...(CHAPTER_PAGES[chapter] ?? []).map((p) => ({
            id: p.id,
            label: p.label,
            path: p.path,
          })),
        ],
      }
    })
})()

export const VAULT_SEARCH_ITEMS = VAULT.map((d) => ({
  label: d.title,
  path: vaultDocHref(d.id),
  tags: d.metadata?.tags || [],
  headings: d.headings || [],
  keywords: [],
}))

const MDX_DOC_MODULES = import.meta.glob('../docs/components/*.mdx', { eager: true })

export const MDX_DOCS = Object.entries(MDX_DOC_MODULES).map(([path, mod]) => {
  const name = (path.split('/').pop() || '').replace('.mdx', '')
  const meta = mod.meta ?? {}
  return {
    id: `component-${meta.slug ?? name.toLowerCase()}`,
    title: meta.title ?? name,
    file: path,
    href: `/components/${meta.slug ?? name.toLowerCase()}`,
    metadata: meta,
    headings: [],
  }
})

export const TAG_INVENTORY = [...VAULT, ...MDX_DOCS]
