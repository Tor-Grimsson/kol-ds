import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { basename, dirname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseFrontmatter } from '@kolkrabbi/kol-markdown'

/**
 * `virtual:props`: `{ Part: [{ prop, type, def, desc }] }` for every part a content page names, read from the `@param`
 * lines of the component's own comment. The component file is the only place a prop is written.
 */
const HERE = dirname(fileURLToPath(import.meta.url))
const CONTENT = join(HERE, 'src/content')
const REPO = join(HERE, '../..')
const EXAMPLES = join(HERE, 'src/examples')
const ID = 'virtual:props'
const SOURCE_ID = 'virtual:sources'
const PARAM = /^@param\s+\{([^}]*)\}\s+(\[[^\]]*\]|\S+)\s*(?:-\s+)?([\s\S]*)$/

export function propsOf(source, part) {
  const at = source.search(new RegExp(`\\b(function|const) ${part}\\b`))
  const blocks = [...source.matchAll(/\/\*\*([\s\S]*?)\*\//g)].filter((b) => b[1].includes('@param'))
  const block = blocks.filter((b) => b.index < at).pop() ?? blocks[0]
  if (!block) return []
  const text = block[1].split('\n').map((l) => l.replace(/^\s*\*? ?/, '').trim()).join('\n')
  return text.split(/\n(?=@)/).map((t) => t.trim().replace(/\s*\n\s*/g, ' ').match(PARAM)).filter(Boolean)
    .map(([, type, raw, desc]) => {
      const [name, ...def] = raw.replace(/^\[|\]$/g, '').split('=')
      return { prop: name.replace(/^props\./, ''), type, def: def.join('=') || null, desc: desc.trim() }
    })
    .filter((p) => p.prop !== 'props')
}

const jsxIn = (dir) => (existsSync(dir) ? readdirSync(dir, { withFileTypes: true }).flatMap((f) => {
  if (f.isDirectory()) return ['node_modules', 'dist', '_local', '.next', 'build'].includes(f.name) ? [] : jsxIn(join(dir, f.name))
  return /\.[jt]sx$/.test(f.name) ? [join(dir, f.name)] : []
}) : [])
const tagsIn = (code) => new Set([...code.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/<([A-Z]\w*)/g)].map((m) => m[1]))
const homeOf = (part) => ['packages/component/src', 'packages/database/src', 'packages/framework/src', 'packages/hardware/src', 'packages/shell/src', 'packages/terminal/src'].flatMap((d) => jsxIn(join(REPO, d))).find((f) => new RegExp(`export (default )?(function|const) ${part}\\b`).test(readFileSync(f, 'utf8')))
const LEVEL = { atoms: 'atom', molecules: 'molecule', organisms: 'organism' }
const APP_PACKAGES = ['folio', 'workshop', 'content', 'notes', 'shell']

/** Beside the props: what a part is, what it draws, what draws it and which apps use it, read from the code. The other
 *  KOL repos are read only when they sit beside this one, so the public build names this repo's apps alone. */
export function linksOf(pages) {
  const own = jsxIn(join(REPO, 'packages')).map((file) => ({ file, name: basename(file).replace(/\.\w+$/, ''), tags: tagsIn(readFileSync(file, 'utf8')) }))
  const known = new Set(own.filter((f) => /^[A-Z]/.test(f.name)).map((f) => f.name))
  const apps = readdirSync(join(REPO, 'apps')).filter((a) => a !== 'showcase').map((a) => [a, join(REPO, 'apps', a, 'src')])
  const beside = existsSync(join(REPO, '../kol-fxr')) ? readdirSync(join(REPO, '..')).filter((d) => d.startsWith('kol-') && d !== basename(REPO)).map((d) => [d, join(REPO, '..', d)]) : []
  const used = [...APP_PACKAGES.map((a) => [a, own.filter((f) => f.file.startsWith(join(REPO, 'packages', a) + '/')).map((f) => f.tags)]), ...[...apps, ...beside].map(([a, dir]) => [a, jsxIn(dir).map((f) => tagsIn(readFileSync(f, 'utf8')))])]
  return Object.fromEntries(pages.map(({ title, source, parts: mine }) => {
    const self = own.find((f) => f.file === join(REPO, source))
    const hits = (tags) => mine.some((m) => tags.has(m))
    return [title, {
      level: LEVEL[source.split('/').at(-2)] ?? null,
      drawnWith: [...(self?.tags ?? [])].filter((t) => known.has(t) && !mine.includes(t) && t !== self.name).sort(),
      drawnBy: own.filter((f) => f !== self && known.has(f.name) && !mine.includes(f.name) && hits(f.tags)).map((f) => f.name).filter((n, i, all) => all.indexOf(n) === i).sort(),
      apps: [...new Set(used.filter(([, files]) => files.some(hits)).map(([a]) => a))].sort(),
    }]
  }))
}

const defines = (file, part) => new RegExp(`\\b(function|const) ${part}\\b`).test(readFileSync(file, 'utf8'))
const listIn = (text, key) => [].concat(parseFrontmatter(text)[key] || [])

/** The package file that draws a part: the one with its name, else the one that exports it, in its own package first. */
function fileOf(part, pkg) {
  const files = [join(REPO, 'packages', pkg, 'src'), join(REPO, 'packages')].flatMap(jsxIn)
  return files.find((f) => basename(f).replace(/\.\w+$/, '') === part)
    ?? files.find((f) => new RegExp(`export (default )?(function|const) ${part}\\b`).test(readFileSync(f, 'utf8')))
}

/**
 * `virtual:sources`: `{ '<page>/<example>': { path, load } }`, the package file an example is about. It is the page's part
 * the example draws, the one named like the example first (`donut` is DonutChart); with none of them in it, the page's
 * `source`, else the first part it imports. The file itself is read only when `load` is called.
 */
export function sourcesOf() {
  const out = {}
  for (const page of readdirSync(CONTENT).filter((f) => f.endsWith('.md'))) {
    const text = readFileSync(join(CONTENT, page), 'utf8')
    const { title, source } = parseFrontmatter(text)
    const own = source && join(REPO, source)
    const parts = listIn(text, 'parts').concat(listIn(text, 'parts').length ? [] : title ?? [])
    const slug = page.replace(/\.md$/, '')
    for (const id of listIn(text, 'examples')) {
      const file = join(EXAMPLES, slug, `${id}.jsx`)
      if (!existsSync(file)) continue
      const code = readFileSync(file, 'utf8')
      const tags = tagsIn(code)
      const from = Object.fromEntries([...code.matchAll(/import\s+\{([^}]*)\}\s+from\s+'@kolkrabbi\/kol-([\w-]+)/g)]
        .flatMap(([, names, pkg]) => names.split(',').map((n) => [n.trim().split(/\s+as\s+/)[0], pkg])).filter(([n]) => n))
      const drawn = parts.filter((p) => tags.has(p))
      const part = drawn.find((p) => p.toLowerCase().startsWith(id.replace(/-/g, ''))) ?? drawn[0]
      const first = Object.keys(from).find((n) => tags.has(n))
      const path = part
        ? (own && defines(own, part) ? own : fileOf(part, from[part] ?? 'component') ?? own)
        : own || (first && fileOf(first, from[first]))
      if (path) out[`${slug}/${id}`] = path
    }
  }
  return out
}

const sourcesModule = () => `export default {\n${Object.entries(sourcesOf()).map(([key, file]) => `  ${JSON.stringify(key)}: { path: ${JSON.stringify(relative(REPO, file))}, load: () => import(${JSON.stringify(`${file}?raw`)}).then((m) => m.default) },`).join('\n')}\n}`

export function propsFromSource() {
  return {
    name: 'kol-props-from-source',
    configureServer({ watcher, moduleGraph, ws }) {
      const refresh = (file) => {
        if (!file.startsWith(CONTENT) && !file.startsWith(EXAMPLES)) return
        for (const id of [ID, SOURCE_ID]) {
          const mod = moduleGraph.getModuleById('\0' + id)
          if (mod) moduleGraph.invalidateModule(mod)
        }
        ws.send({ type: 'full-reload' })
      }
      watcher.on('add', refresh).on('unlink', refresh)
    },
    resolveId: (id) => (id === ID || id === SOURCE_ID ? '\0' + id : undefined),
    load(id) {
      if (id === '\0' + SOURCE_ID) return sourcesModule()
      if (id !== '\0' + ID) return
      const out = {}
      const pages = []
      for (const file of readdirSync(CONTENT).filter((f) => f.endsWith('.md'))) {
        const path = join(CONTENT, file)
        this.addWatchFile(path)
        const { title, source, parts } = parseFrontmatter(readFileSync(path, 'utf8'))
        if (source) pages.push({ title, source, parts: [].concat(parts || title) })
        for (const part of [].concat(parts || [])) {
          const own = source && readFileSync(join(REPO, source), 'utf8')
          const src = own && new RegExp(`\\b(function|const) ${part}\\b`).test(own) ? join(REPO, source) : homeOf(part) ?? (source && join(REPO, source))
          if (!src) continue
          this.addWatchFile(src)
          out[part] = propsOf(readFileSync(src, 'utf8'), part)
        }
      }
      return `export const links = ${JSON.stringify(linksOf(pages))}\nexport default ${JSON.stringify(out)}`
    },
  }
}
