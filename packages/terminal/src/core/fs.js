
export const MAX_FILE = 1024 * 1024
export const HOME = '/home/guest'

export function resolve(path = '', cwd = HOME) {
  const p = String(path).trim()
  const start = p.startsWith('/') ? '' : p.startsWith('~') ? HOME : cwd
  const rest = p.replace(/^~/, '')
  const parts = []
  for (const s of `${start}/${rest}`.split('/')) {
    if (!s || s === '.') continue
    if (s === '..') parts.pop(); else parts.push(s)
  }
  return `/${parts.join('/')}`
}

const split = (abs) => {
  const [, top = '', ...rest] = abs.split('/')
  return { top, sub: rest.join('/') }
}

export function homeProvider(store, key = 'kol-cli-home', root = 'guest') {
  const own = (sub) => (sub === root ? '' : sub.startsWith(`${root}/`) ? sub.slice(root.length + 1) : null)
  const inner = filesProvider(store, key)
  const gate = (sub) => { const o = own(sub); if (o === null) throw new Error(`no such file or directory: /home/${sub}`); return o }
  return {
    about: 'your files, kept in this browser',
    list: (sub) => (sub === '' ? [{ name: root, dir: true }] : inner.list(gate(sub))),
    read: (sub) => inner.read(gate(sub)),
    write: (sub, text, o) => inner.write(gate(sub), text, o),
    remove: (sub) => inner.remove(gate(sub)),
  }
}

export function filesProvider(store, key = 'kol-cli-home') {
  const load = () => { try { return JSON.parse(store.getItem(key) || '{}') } catch { return {} } }
  const save = (files) => {
    try { store.setItem(key, JSON.stringify(files)) } catch { throw new Error('the browser\'s store is full: remove a file first') }
  }
  return {
    about: 'your files, kept in this browser',
    list(sub) {
      const files = load()
      const pre = sub ? `${sub}/` : ''
      const seen = new Map()
      for (const [p, text] of Object.entries(files)) {
        if (!p.startsWith(pre)) continue
        const [name, ...deeper] = p.slice(pre.length).split('/')
        if (deeper.length) seen.set(name, { name, dir: true })
        else seen.set(name, { name, dir: false, size: text.length })
      }
      if (sub && !seen.size && !Object.keys(files).some((p) => p === sub)) throw new Error(`no such folder: ~/${sub}`)
      return [...seen.values()].sort((a, b) => a.name.localeCompare(b.name))
    },
    read(sub) {
      const files = load()
      if (!(sub in files)) throw new Error(`no such file: ~/${sub}`)
      return files[sub]
    },
    write(sub, text, { append = false } = {}) {
      if (!sub || sub.endsWith('/')) throw new Error('give the file a name')
      const files = load()
      const next = append ? (files[sub] ?? '') + text : text
      if (next.length > MAX_FILE) throw new Error(`${sub} would pass 1 MB, the most one file holds here`)
      files[sub] = next
      save(files)
    },
    remove(sub) {
      const files = load()
      if (!(sub in files)) throw new Error(`no such file: ~/${sub}`)
      if (!sub.startsWith('.trash/')) files[`.trash/${sub.split('/').pop()}`] = files[sub]
      delete files[sub]
      save(files)
    },
  }
}

export function createFs(mounts = {}) {
  const at = (path, env) => {
    const abs = resolve(path, env?.cwd ?? HOME)
    const { top, sub } = split(abs)
    return { abs, top, sub, mount: mounts[top] }
  }
  const need = (m, verb, abs) => {
    if (!m.mount) throw new Error(`no such file or directory: ${abs}`)
    if (!m.mount[verb]) throw new Error(`${abs}: ${verb === 'write' ? 'read only' : `cannot ${verb} here`}`)
    return m.mount
  }
  return {
    mounts,
    resolve: (path, env) => at(path, env).abs,
    async list(path = '.', { env } = {}) {
      const m = at(path, env)
      if (m.abs === '/') return Object.entries(mounts).map(([name, p]) => ({ name, dir: true, note: p.about }))
      return need(m, 'list', m.abs).list(m.sub)
    },
    async read(path, { env } = {}) {
      const m = at(path, env)
      return need(m, 'read', m.abs).read(m.sub)
    },
    async write(path, text, { append = false, env } = {}) {
      const m = at(path, env)
      return need(m, 'write', m.abs).write(m.sub, text, { append, env })
    },
    async remove(path, { env } = {}) {
      const m = at(path, env)
      return need(m, 'remove', m.abs).remove(m.sub)
    },
    async isDir(path, { env } = {}) {
      const m = at(path, env)
      if (m.abs === '/' || (m.mount && !m.sub)) return !!m.mount || m.abs === '/'
      const parent = m.abs.slice(0, m.abs.lastIndexOf('/')) || '/'
      try { return (await this.list(parent, { env })).some((e) => e.name === m.abs.split('/').pop() && e.dir) } catch { return false }
    },
  }
}
