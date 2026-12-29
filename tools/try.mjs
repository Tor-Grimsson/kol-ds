/* An app of another repo on KOL from this machine, before a release: `node tools/try.mjs fxr` starts it on its own
   try port and prints the address. Nothing in the app changes: its own vite config is read, and every @kolkrabbi
   package is answered from packages/ here. */
import { createRequire } from 'node:module'
import { existsSync, mkdirSync, readdirSync, readFileSync, realpathSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const KOL = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const REPOS = resolve(KOL, '..')
const APPS = {
  fxr: ['kol-fxr', 5465], monitor: ['kol-monitor', 5489], chess: ['kol-chess', 5419],
  media: ['kol-website/apps/media', 5477], metric: ['kol-website/apps/metric', 5476], record: ['kol-website/apps/record', 5475],
}
const app = process.argv[2]
if (!APPS[app]) { console.error(`one of: ${Object.keys(APPS).join(', ')}`); process.exit(1) }
const root = join(REPOS, APPS[app][0]), port = APPS[app][1]
process.chdir(root)

/* every address a KOL package exports, as an alias to the file in packages/ here */
const alias = [], names = [], dirs = {}
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
for (const d of readdirSync(join(KOL, 'packages'))) {
  const at = join(KOL, 'packages', d), f = join(at, 'package.json')
  if (!existsSync(f)) continue
  const { name, exports, main } = JSON.parse(readFileSync(f, 'utf8'))
  if (!name?.startsWith('@kolkrabbi/')) continue
  names.push(name); dirs[at + '/'] = name
  const rows = Object.entries(typeof exports === 'object' ? exports : { '.': exports ?? main ?? './src/index.js' })
  rows.sort(([a], [b]) => a.includes('*') - b.includes('*') || b.length - a.length)
  for (const [key, to] of rows) {
    const file = typeof to === 'string' ? to : to.import ?? to.default
    if (!file) continue
    alias.push({ find: new RegExp(`^${esc(name + key.slice(1)).replace('\\*', '([^?]+)')}(?=\\?|$)`), replacement: join(at, file).replace('*', '$1') })
  }
}
/* what a KOL file imports from npm is the app's own copy, the one its server prepared; and the class scan reads packages/ here */
const SOURCE = /@source\s+(["'])[^"']*node_modules\/(@kolkrabbi\/[^/"']+)([^"']*)\1/g
const here = (all, q, name, rest) => {
  const at = Object.keys(dirs).find((d) => dirs[d] === name)
  return at ? `@source ${q}${at.slice(0, -1)}${rest}${q}` : all
}
function sheetsOf(file, code, seen = new Set()) {
  for (const [, , to] of code.matchAll(/@import\s+(["'])(\.[^"']+\.css)\1/g)) {
    const at = resolve(dirname(file), to)
    if (seen.has(at) || !existsSync(at)) continue
    seen.add(at)
    sheetsOf(at, readFileSync(at, 'utf8'), seen)
  }
  return seen
}
const kolHere = {
  name: 'kol-from-this-machine', enforce: 'pre',
  async resolveId(id, from) {
    const dir = from && Object.keys(dirs).find((d) => from.startsWith(d))
    if (!dir || /^[./\0]|^@kolkrabbi\/|^virtual:|^node:/.test(id)) return null
    for (const asker of [join(root, 'node_modules', dirs[dir], 'package.json'), join(root, 'package.json')]) {
      const hit = existsSync(asker) && await this.resolve(id, realpathSync(asker), { skipSelf: true }).catch(() => null)
      if (hit) return hit
    }
    return null
  },
  transform(code, id) {
    const file = id.split('?')[0]
    if (!file.endsWith('.css')) return null
    /* Tailwind reads an imported sheet itself, so the sources of those are added to the sheet that imports them */
    const nested = [...sheetsOf(file, code)].flatMap((at) => readFileSync(at, 'utf8').match(SOURCE) ?? [])
    if (!nested.length && code.search(SOURCE) < 0) return null
    return [code, ...new Set(nested.map((line) => `${line};`))].join('\n').replace(SOURCE, here)
  },
}
/* kol-theme's list of sources names the packages by their npm folders; here it names packages/ */
const work = join(KOL, 'node_modules/.cache/kol-try')
mkdirSync(work, { recursive: true })
writeFileSync(join(work, 'kol-sources.css'), Object.keys(dirs).map((d) => `@source "${d}src";`).join('\n') + '\n')
alias.unshift({ find: /^@kolkrabbi\/kol-theme\/kol-sources\.css$/, replacement: join(work, 'kol-sources.css') })
const require = createRequire(join(root, 'package.json'))
const viteAt = join(dirname(require.resolve('vite/package.json')), 'dist/node/index.js')
const { createServer, loadConfigFromFile, mergeConfig } = await import(pathToFileURL(viteAt).href)
const { config } = await loadConfigFromFile({ command: 'serve', mode: 'development' }, undefined, root)
const merged = mergeConfig(config, {
  configFile: false, root,
  cacheDir: join(work, app),
  resolve: { alias },
  optimizeDeps: { exclude: names },
  server: { port, strictPort: true, host: true, fs: { allow: [KOL, REPOS] } },
})
merged.plugins = [kolHere, ...(merged.plugins ?? [])]
const server = await createServer(merged)
await server.listen()
server.printUrls()
