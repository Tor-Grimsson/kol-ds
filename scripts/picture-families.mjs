#!/usr/bin/env node
/**
 * picture-families.mjs — every family component pictured in Default and Kolbox (plan-2026-12-13-family-pages 2.1).
 *
 *   pnpm picture:families            start the showcase on a task port, picture, stop it
 *   pnpm picture:families -- --url http://localhost:5391    use a showcase already running
 *   pnpm picture:families -- --only Divider,Button             retake just these
 *
 * Writes docs/documentation/03-components/_assets/families/<family>/<slug>--default.png and --kolbox.png from
 * /components/preview/<Name>; a component drawn in a host is pictured by its host's preview. It doubles as the
 * empty-card run: a preview that draws nothing, or throws, is listed and the run exits 1. Run by hand, never in validate.
 */
import { spawn } from 'node:child_process'
import { mkdirSync, copyFileSync, existsSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'
import { FAMILIES, FAMILY_BY_NAME } from '../showcase/src/nav/families.js'
import { kindOf } from '../showcase/src/nav/kinds.js'
import { slugify, familySlug, picturedBy } from './extract-families.mjs'

const REPO = join(dirname(fileURLToPath(import.meta.url)), '..')
const ASSETS = join(REPO, 'docs/documentation/03-components/_assets/families')
const { chromium } = createRequire(join(REPO, 'package.json'))('playwright')
const given = process.argv.includes('--url') ? process.argv[process.argv.indexOf('--url') + 1] : null
const PORT = 5397
const only = process.argv.includes('--only') ? process.argv[process.argv.indexOf('--only') + 1].split(',') : null

let server = null
const base = given ?? `http://localhost:${PORT}`
if (!given) {
  server = spawn('npx', ['vite', '--port', String(PORT), '--strictPort'], { cwd: join(REPO, 'showcase'), stdio: 'ignore', detached: true })
  for (let i = 0; i < 60; i++) { try { if ((await fetch(base)).ok) break } catch {   } await new Promise((r) => setTimeout(r, 1000)) }
}
const stop = () => { if (server) try { process.kill(-server.pid) } catch {   } }
process.on('exit', stop)

const want = new Map()
for (const n of Object.keys(FAMILY_BY_NAME)) {
  if (kindOf(n) !== 'component') continue
  const by = picturedBy(n)
  if (!by) continue
  const fam = familySlug(FAMILY_BY_NAME[n][0])
  if (!want.has(by)) want.set(by, new Set())
  want.get(by).add(fam)
}

const empty = []
const browser = await chromium.launch({ channel: 'chrome' })
for (const style of ['default', 'kolbox']) {
  const ctx = await browser.newContext({ viewport: { width: 1200, height: 900 }, deviceScaleFactor: 1, colorScheme: 'light' })
  await ctx.addInitScript((s) => { localStorage.setItem('kol-style', s); localStorage.setItem('kol-theme', 'light') }, style)
  const page = await ctx.newPage()
  let errs = []
  page.on('pageerror', (e) => errs.push(e.message))
  await page.goto(`${base}/components/preview/Button`, { waitUntil: 'networkidle' })
  await page.waitForTimeout(4000)
  for (const [name, fams] of [...want].filter(([n]) => !only || only.includes(n))) {
    errs = []
    await page.evaluate((n) => { history.pushState({}, '', `/components/preview/${n}`); dispatchEvent(new PopStateEvent('popstate')) }, name)
    await page.waitForTimeout(700)
    const broken = () => page.evaluate(() => document.body.innerText.includes('live preview unavailable'))
    if (await broken()) { await page.goto(`${base}/components/preview/${name}`, { waitUntil: 'networkidle' }); await page.waitForTimeout(3500) }
    if (await broken()) { empty.push(`${style} ${name} (the preview throws)`); continue }
    const box = await page.evaluate(() => {
      const root = document.querySelector('#root')
      let r = null
      const paints = (el, cs) => [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())
        || /^(IMG|SVG|CANVAS|VIDEO|INPUT|TEXTAREA|svg)$/.test(el.tagName)
        || !/rgba\(0, 0, 0, 0\)|transparent/.test(cs.backgroundColor) || cs.backgroundImage !== 'none'
        || parseFloat(cs.borderTopWidth) > 0 || parseFloat(cs.borderLeftWidth) > 0 || cs.boxShadow !== 'none'
      for (const el of root.querySelectorAll('*')) {
        const b = el.getBoundingClientRect()
        const cs = getComputedStyle(el)
        if (b.width < 1 || b.height < 1 || cs.visibility === 'hidden' || +cs.opacity === 0) continue
        if (b.width >= innerWidth * 0.95 && b.height >= innerHeight * 0.9) continue
        if (el.closest('svg') && el.tagName !== 'svg') continue
        if (!paints(el, cs)) continue
        r = r ? { x: Math.min(r.x, b.x), y: Math.min(r.y, b.y), r: Math.max(r.r, b.right), b: Math.max(r.b, b.bottom) } : { x: b.x, y: b.y, r: b.right, b: b.bottom }
      }
      const text = root.innerText.trim().length
      return r && { x: Math.max(0, r.x - 16), y: Math.max(0, r.y - 16), width: Math.min(1200, r.r + 16) - Math.max(0, r.x - 16), height: Math.min(900, r.b + 16) - Math.max(0, r.y - 16), text }
    })
    if (box && box.height < 24) { box.y = Math.max(0, box.y - (24 - box.height) / 2); box.height = 24 }
    if (box && box.width < 24) { box.x = Math.max(0, box.x - (24 - box.width) / 2); box.width = 24 }
    if (!box || errs.length) { empty.push(`${style} ${name}${errs.length ? ` (${errs[0].slice(0, 80)})` : ''}`); continue }
    const [first, ...rest] = [...fams]
    const out = join(ASSETS, first, `${slugify(name)}--${style}.png`)
    mkdirSync(dirname(out), { recursive: true })
    await page.screenshot({ path: out, clip: box })
    for (const f of rest) { mkdirSync(join(ASSETS, f), { recursive: true }); copyFileSync(out, join(ASSETS, f, `${slugify(name)}--${style}.png`)) }
  }
  await ctx.close()
}
await browser.close()
stop()
console.log(`pictures: ${only ? only.length : want.size} previews in 2 Styles${empty.length ? `, ${empty.length} empty or failing:` : ', none empty'}`)
for (const e of empty) console.log('  ' + e)
process.exit(empty.length ? 1 : 0)
