import { splitFrontmatter } from '@kolkrabbi/kol-markdown'

const unprefix = (s) => s.replace(/^\d+[-_.]\s*/, '')
const titleCase = (s) => s.replace(/[-_]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())

export default function documentTabs(modules = {}, { root = '' } = {}) {
  return Object.entries(modules).map(([file, source]) => {
    const rel = root && file.startsWith(root) ? file.slice(root.length) : file
    const parts = rel.replace(/^\.?\//, '').split('/')
    const stem = parts.pop().replace(/\.md$/i, '')
    const { fields, body } = splitFrontmatter(typeof source === 'string' ? source : '')
    const fm = Object.fromEntries(fields)
    const h1 = /^#\s+(.+)$/m.exec(body)?.[1]?.trim()
    return { id: unprefix(stem), title: fm.title || h1 || titleCase(unprefix(stem)), group: parts.length ? titleCase(unprefix(parts[parts.length - 1])) : '', file, source: typeof source === 'string' ? source : '' }
  })
}
