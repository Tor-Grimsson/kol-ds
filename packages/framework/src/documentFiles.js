import { kindOf, extOf } from '@kolkrabbi/kol-component'

const unprefix = (s) => s.replace(/^\d+[-_.]\s*/, '')
const titleCase = (s) => s.replace(/[-_]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())

export default function documentFiles(modules = {}, { root = '' } = {}) {
  return Object.entries(modules).map(([path, url]) => {
    const rel = root && path.startsWith(root) ? path.slice(root.length) : path
    const parts = rel.replace(/^\.?\//, '').split('/')
    const name = parts.pop()
    const stem = name.replace(/\.[a-z0-9]+$/i, '')
    return { id: unprefix(stem), title: titleCase(unprefix(stem)), group: parts.length ? titleCase(unprefix(parts[parts.length - 1])) : '', file: typeof url === 'string' ? url : '', ext: extOf(name), kind: kindOf({ key: name }) }
  })
}
