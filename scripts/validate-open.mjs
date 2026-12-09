#!/usr/bin/env node
/**
 * validate-open.mjs — every route of this repo's apps opens without throwing (pnpm validate:open).
 *
 * plan-2026-12-09-fxr-forks-home 5.1 "Nothing publishes unopened": kol-folio 0.3.2 reached npm with a writer that threw
 * on open ("Button is not defined"), and no gate opened a screen. This one does. Each app below is served in-process
 * (Vite's createServer, a free port from 5291 up, closed before the next), and every route is opened in one headless
 * Chromium, in Default and in Kolbox. A failure is a page error, or a console error that names a missing identifier
 * (React reports an error a boundary caught on the console, not as a page error).
 *
 * Where the routes come from, read at run time:
 *   showcase   every `path="..."` in showcase/src/App.jsx
 *   folio      every `path="..."` in packages/folio/src/FolioRoutes.jsx (the app mounts kol-folio's router)
 *   media      no router: the one page
 *   layouts    apps/layouts/src/nav.js (each frame's pages and the folded apps), loaded through the app's own server;
 *              inside a folded app (/site/hub, /app/studio ...) every link the pages show under its prefix
 * A route with a parameter (`/components/:slug`) is opened once, on the first link a page showed that fits it; one that
 * no page linked to is printed as not opened, so it is seen, but does not fail the gate.
 *
 * The skin: `kol-style` in localStorage (kol-shell's useStyle) and `data-theme-variant` on <html> for an app that keeps
 * no style of its own (the showcase).
 *
 *   node scripts/validate-open.mjs [app ...]       the gate (no args = every app); exit 1 on any failure
 *   OPEN_PROBE=1 node scripts/validate-open.mjs folio
 *                                                  self-test: Button's import is taken out of kol-folio's EditorChrome.jsx
 *                                                  in memory (the 0.3.2 bug, the file on disk untouched); the gate must fail
 *   OPEN_VERBOSE=1 ...                             prints each page view and its time
 */
import { readFileSync } from 'node:fs'
import { createServer as netServer } from 'node:net'
import { join, dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { chromium } from 'playwright'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const { createServer } = await import(pathToFileURL(join(ROOT, 'showcase/node_modules/vite/dist/node/index.js')))
const SKINS = ['default', 'kolbox']
const POOL = 4
const MISSING = /is not defined|does not provide an export named|is not exported by/

const pathsIn = (file) => [...readFileSync(join(ROOT, file), 'utf8').matchAll(/\bpath="([^"]+)"/g)].map((m) => m[1])

const APPS = {
  showcase: { dir: 'showcase', routes: async () => ({ patterns: pathsIn('showcase/src/App.jsx') }) },
  folio: { dir: 'apps/folio', routes: async () => ({ patterns: pathsIn('packages/folio/src/FolioRoutes.jsx') }) },
  media: { dir: 'apps/media', routes: async () => ({ patterns: ['/'] }) },
  layouts: {
    dir: 'apps/layouts',
    routes: async (server) => {
      const { FRAMES, FOLDED } = await server.ssrLoadModule('/src/nav.js')
      const folded = Object.values(FOLDED).flat().map((x) => x.to)
      return { patterns: [...FRAMES.flatMap((f) => f.pages.map((p) => `/${f.id}/${p}`)), ...folded], crawl: folded }
    },
  },
}

/* a route pattern as a test on a pathname; its static form, or null when it takes a parameter */
const toTest = (p) => new RegExp('^' + p.replace(/\/\*$/, '(/.*)?').replace(/\/:\w+\?/g, '(/[^/]+)?').replace(/:\w+/g, '[^/]+') + '/?$')
const staticOf = (p) => (p === '*' ? null : (p = p.replace(/\/\*$/, '').replace(/\/:\w+\?/g, '')).includes(':') ? null : p || '/')

const freePort = (port) => new Promise((ok) => {
  const s = netServer().once('error', () => ok(freePort(port + 1)))
  s.listen(port, '127.0.0.1', () => s.close(() => ok(port)))
})

/* the self-test: kol-folio's EditorChrome without Button's import, as 0.3.2 shipped it */
const probe = {
  name: 'open-probe',
  enforce: 'pre',
  transform(code, id) {
    if (id.endsWith('/packages/folio/src/EditorChrome.jsx')) return code.replace(/import \{ Button, /, 'import { ')
  },
}

const only = process.argv.slice(2)
const targets = Object.keys(APPS).filter((a) => !only.length || only.includes(a))
const failures = []
const unopened = []
let opened = 0
const started = Date.now()
/* Playwright's own build where it is installed, else the machine's Chrome (this Mac has no Playwright download) */
const browser = await chromium.launch().catch(() => chromium.launch({ channel: 'chrome' }))

try {
  for (const app of targets) {
    const port = await freePort(5291)
    const server = await createServer({
      root: join(ROOT, APPS[app].dir),
      configFile: join(ROOT, APPS[app].dir, 'vite.config.js'),
      logLevel: 'silent',
      clearScreen: false,
      plugins: process.env.OPEN_PROBE ? [probe] : [],
      server: { port, strictPort: true, host: '127.0.0.1', watch: null, hmr: false },
    })
    try {
      await server.listen()
      const base = `http://127.0.0.1:${port}`
      const { patterns, crawl = [] } = await APPS[app].routes(server)
      const tests = patterns.filter((p) => p !== '*').map((p) => ({ p, test: toTest(p), param: !staticOf(p) }))
      for (const skin of SKINS) {
        const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
        await ctx.addInitScript((s) => {
          try { localStorage.setItem('kol-style', s) } catch { /* about:blank */ }
          const stamp = () => { const html = document.documentElement; if (html) s === 'default' ? html.removeAttribute('data-theme-variant') : html.setAttribute('data-theme-variant', s) }
          stamp()
          document.addEventListener('DOMContentLoaded', stamp)
        }, skin)
        /* the first load pre-bundles the app's dependencies and may reload: warm it, uncounted */
        const warm = await ctx.newPage()
        await warm.goto(base + '/', { waitUntil: 'networkidle', timeout: 120000 }).catch(() => {})
        await warm.close()

        const queue = [...new Set(patterns.map(staticOf).filter((x) => x != null))]
        const seen = new Set(queue)
        const filled = new Set()
        const offer = (path) => {
          if (seen.has(path)) return
          const t = tests.find((x) => x.param && !filled.has(x.p) && x.test.test(path))
          if (t) filled.add(t.p)
          else if (!crawl.some((c) => path === c || path.startsWith(c + '/'))) return
          seen.add(path)
          queue.push(path)
        }
        const worker = async () => {
          const page = await ctx.newPage()
          let errs = []
          page.on('pageerror', (e) => errs.push(e.message.split('\n')[0]))
          page.on('console', (m) => { if (m.type() === 'error' && MISSING.test(m.text())) errs.push(m.text().split('\n')[0]) })
          for (let path; (path = queue.shift()) !== undefined;) {
            errs = []
            const t0 = Date.now()
            try {
              await page.goto(base + path, { waitUntil: 'load', timeout: 60000 })
              await page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => {})
              await page.waitForTimeout(300)
              /* a page that draws its links from data it fetches may have none yet: one more look */
              let links = await page.$$eval('a[href]', (as) => as.map((a) => a.href))
              if (!links.length) links = await page.waitForTimeout(1500).then(() => page.$$eval('a[href]', (as) => as.map((a) => a.href)))
              for (const h of links) {
                const u = new URL(h)
                if (u.origin === base) offer(u.pathname.replace(/\/$/, '') || '/')
              }
            } catch (e) {
              errs.push(`did not open: ${e.message.split('\n')[0]}`)
            }
            opened++
            if (process.env.OPEN_VERBOSE) console.log(`  ${app} ${skin} ${path}  ${Date.now() - t0}ms`)
            for (const e of new Set(errs)) failures.push(`${app} ${skin} ${path}  ${e}`)
          }
          await page.close()
        }
        /* a worker that finds its queue empty while another still adds links stops early; the pool refills until done */
        while (queue.length) await Promise.all(Array.from({ length: Math.min(POOL, queue.length) }, worker))
        if (skin === SKINS[0]) for (const t of tests) if (t.param && !filled.has(t.p)) unopened.push(`${app} ${t.p}`)
        await ctx.close()
      }
    } finally {
      await server.close()
    }
  }
} finally {
  await browser.close()
}

const secs = Math.round((Date.now() - started) / 1000)
if (unopened.length) console.log(`open: ${unopened.length} route(s) with a parameter no page linked to, not opened\n  ${unopened.join('\n  ')}`)
if (failures.length) {
  console.error(`open: ${failures.length} violation(s) over ${opened} page views, ${targets.length} apps, ${secs}s\n`)
  for (const f of failures) console.error('  ' + f)
  process.exit(1)
}
console.log(`open: clean (${opened} page views, ${targets.length} apps, Default and Kolbox, ${secs}s)`)
