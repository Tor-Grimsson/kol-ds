#!/usr/bin/env node
/**
 * parts.check.mjs — every part of his designs is on the screen (pnpm validate, gate folio-parts).
 *
 * The law: docs/documentation/09-apps/01-folio/10-design-reference.md. Each part there carries a `data-part` name in the
 * code; this opens Folio's four screens headless on the fixture corpus (apps/folio) and fails, naming the part, when one is
 * missing. A part leaves the list only on his word (lobby FolioLibraryToHisDesigns, 2026-12-21: the library was rebuilt
 * three times and lost its design each time).
 *
 * It serves apps/folio on its own free port from 5291 up and kills it at the end; FOLIO_URL=<url> checks a running one.
 */
import { spawn } from 'node:child_process'
import { createServer } from 'node:net'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..')

export const SCREENS = {
  front: {
    path: '/',
    parts: [
      'front-watercooler', 'front-pile', 'front-line', 'front-featured',
      'library-eyebrow', 'library-title', 'library-intro', 'library-spines', 'library-count', 'library-search', 'library-languages',
      'library-origins', 'library-shelves', 'library-shelved',
      'section-continue', 'continue-card', 'section-fresh', 'fresh-pager', 'section-all', 'all-table', 'all-original', 'all-pages',
      'section-desk', 'library-foot',
    ],
  },
  desk: { path: '/', parts: ['section-desk', 'desk-card'] },
  ebook: {
    path: '/business/studio-definition',
    parts: [
      'ebook-book', 'ebook-contents', 'ebook-progress', 'ebook-saved', 'ebook-label', 'ebook-title', 'ebook-text', 'ebook-highlights',
      'ebook-footnotes', 'ebook-prevnext', 'ebook-cover', 'ebook-notes', 'ebook-toc-rail', 'related',
    ],
  },
  originals: { path: '/business/harbour-start-2025/business-plan', parts: ['ebook-book', 'ebook-cover', 'ebook-originals'] },
  article: {
    path: '/documents/cv/testimonial-2023-06-20-en-ostrand-bakery',
    parts: ['article-headline', 'article-lede', 'article-byline', 'article-lead', 'article-contents', 'article-brief', 'article-text', 'related'],
  },
}

const PAIR = ['/documents/cv/testimonial-2023-06-20-en-ostrand-bakery', '/vault/clients/01-pellam-ferries']

const waitFor = async (url, ms = 40000) => {
  const end = Date.now() + ms
  while (Date.now() < end) {
    try { if ((await fetch(url)).ok) return true } catch {   }
    await new Promise((r) => setTimeout(r, 300))
  }
  return false
}
const freePort = async () => {
  for (let port = 5291; ; port++) {
    const free = await new Promise((done) => {
      const s = createServer().once('error', () => done(false)).once('listening', () => s.close(() => done(true)))
      s.listen(port)
    })
    if (free) return port
  }
}

let server = null
let base = process.env.FOLIO_URL
if (!base) {
  const port = await freePort()
  server = spawn(join(ROOT, 'apps', 'folio', 'node_modules', '.bin', 'vite'), ['--port', String(port), '--strictPort'], { cwd: join(ROOT, 'apps', 'folio'), detached: true, stdio: 'ignore' })
  base = `http://localhost:${port}`
}
const stop = () => { if (server) try { process.kill(-server.pid, 'SIGKILL') } catch {   } }

const missing = []
const wrong = []
const browser = await chromium.launch().catch(() => chromium.launch({ channel: 'chrome' }))
try {
  if (!(await waitFor(base))) throw new Error(`folio did not start at ${base}`)
  const page = await browser.newPage({ viewport: { width: 1440, height: 640 } })
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  const has = (name) => page.evaluate((n) => [...document.querySelectorAll('[data-part]')].some((el) => el.dataset.part.split(' ').includes(n)), name)
  const open = async (path) => { await page.goto(base + path, { waitUntil: 'networkidle' }); await page.waitForTimeout(800) }
  const look = async (screen) => { for (const part of SCREENS[screen].parts) if (!(await has(part))) missing.push(`${screen}: ${part}`) }

  await open('/')
  const chapter = 'business/studio-definition'
  await page.evaluate((key) => {
    const s = JSON.parse(localStorage.getItem('folio-demo-4') ?? '{}')
    localStorage.setItem('folio-demo-4', JSON.stringify({ ...s, highlights: { [key]: [{ text: 'Two desks, one proof press.', at: Date.now() }] } }))
  }, chapter)
  await open(SCREENS.ebook.path)
  await look('ebook')
  const box = '[data-reader-text]'
  const before = await page.evaluate((sel) => { const el = document.querySelector(sel); if (!el) return null; el.scrollTop = Math.round((el.scrollHeight - el.clientHeight) / 2); el.dispatchEvent(new Event('scroll')); return el.scrollTop }, box)
  await page.waitForTimeout(700)
  await page.reload({ waitUntil: 'networkidle' })
  await page.waitForTimeout(900)
  const after = await page.evaluate((sel) => document.querySelector(sel)?.scrollTop ?? null, box)
  if (!before) wrong.push('ebook: the text did not scroll, so the reading position was not tested')
  else if (Math.abs((after ?? 0) - before) > 40) wrong.push(`ebook: the reading position did not come back (${before} before the reload, ${after} after)`)
  const ebookRelated = await page.evaluate(() => [...document.querySelectorAll('[data-part~="related"] [data-related]')].map((a) => a.dataset.related))

  await open(SCREENS.originals.path)
  await look('originals')

  await open(SCREENS.article.path)
  await look('article')
  const toc = await page.evaluate(() => ({
    list: [...document.querySelectorAll('[data-part~="article-contents"] [data-heading]')].map((a) => a.dataset.heading),
    body: [...document.querySelectorAll('[data-part~="article-text"] :is(h1, h2, h3)[id]')].map((h) => h.id),
  }))
  if (toc.list.join('|') !== toc.body.join('|')) wrong.push(`article: "In this article" (${toc.list.length}) does not match its headings (${toc.body.length})`)
  const articleRelated = await page.evaluate(() => [...document.querySelectorAll('[data-part~="related"] [data-related]')].map((a) => a.dataset.related))
  if (!articleRelated.includes(PAIR[1])) wrong.push(`article: ${PAIR[1]}, which links to it, is not under related`)
  await open(PAIR[1])
  const back = await page.evaluate(() => [...document.querySelectorAll('[data-part~="related"] [data-related]')].map((a) => a.dataset.related))
  if (!back.includes(PAIR[0])) wrong.push(`${PAIR[1]}: ${PAIR[0]}, which it links to, is not under related`)
  if (!ebookRelated.includes('/business/harbour-start-2025/pitch-deck')) wrong.push('ebook: the business plan it links to is not under related')

  await open(SCREENS.front.path)
  await look('front')
  await look('desk')
  const count = await page.evaluate(async () => {
    const shown = Number(document.querySelector('[data-part~="library-count"] [data-count]')?.dataset.count)
    const all = Number(document.querySelector('[data-part~="library-shelves"]')?.dataset.total)
    return { shown, all }
  })
  if (!(count.shown > 0) || count.shown !== count.all) wrong.push(`front: the count (${count.shown}) is not the library's document count (${count.all})`)
  if (errors.length) wrong.push(...errors.map((e) => `page error: ${e}`))
} catch (e) {
  wrong.push(e.message)
} finally {
  await browser.close()
  stop()
}

const problems = [...missing.map((m) => `missing part ${m}`), ...wrong]
if (problems.length) {
  console.error(`folio-parts: ${problems.length} violation(s)\n${problems.map((p) => `  ${p}`).join('\n')}`)
  process.exit(1)
}
console.log('folio-parts: 0 violations')
