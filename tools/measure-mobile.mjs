/* What a mobile page draws, against the sheet of plan-2026-12-29 (one mobile layout):
   `node tools/measure-mobile.mjs <url> [--tap <css>]… [--out <file.png>] [--all] [--mobile] [--height <px>] [--classic] [--light]`.
   Opens it at 390 by 844 with touch, in Kolbox dark, presses each --tap in turn, and prints every control that is off.
   --mobile puts a page that has no mobile layout of its own, a component's page in the showcase, in KOL's mobile settings.
   --height opens a taller screen, so a long page is measured to its foot.
   --all prints the ones that are right too. Exits 1 when something is off. */
import { chromium } from 'playwright'

const args = process.argv.slice(2)
const url = args[0]
if (!url) { console.error('a page to open, such as http://127.0.0.1:5489/'); process.exit(1) }
const every = (flag) => args.flatMap((a, i) => (a === flag ? [args[i + 1]] : []))
const [out] = every('--out'), height = Number(every('--height')[0]) || 844, mode = args.includes('--light') ? 'light' : 'dark', style = args.includes('--classic') ? 'default' : 'kolbox'

const browser = await chromium.launch({ channel: 'chrome' })
const context = await browser.newContext({ viewport: { width: 390, height }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, colorScheme: mode })
await context.addInitScript(([m, s]) => { try { localStorage.setItem('kol-theme', m); localStorage.setItem('kol-theme-v', '3'); localStorage.setItem('kol-style', s) } catch {} }, [mode, style])
const page = await context.newPage()
const thrown = []
page.on('pageerror', (e) => thrown.push(e.message.slice(0, 200)))
await page.goto(url, { waitUntil: 'load' })
await page.waitForTimeout(3000)
if (args.includes('--mobile')) { await page.evaluate(() => document.body.setAttribute('data-density', 'phone')); await page.waitForTimeout(400) }
for (const sel of every('--tap')) { await page.locator(sel).first().tap(); await page.waitForTimeout(700) }

const rows = await page.evaluate(() => {
  const seen = (e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth && getComputedStyle(e).visibility !== 'hidden' }
  const all = (s) => [...document.querySelectorAll(s)].filter(seen).filter((e) => !e.closest('[data-density="desk"], .kol-hw, [data-module-id]'))
  const px = (v) => Math.round(parseFloat(v) * 10) / 10
  const name = (e) => (e.getAttribute('aria-label') || e.textContent || e.className || e.tagName).trim().replace(/\s+/g, ' ').slice(0, 30)
  const found = []
  const add = (kind, e, want) => {
    const r = e.getBoundingClientRect(), c = getComputedStyle(e)
    const has = { height: px(r.height), width: px(r.width), text: px(c.fontSize), left: px(c.paddingLeft), right: px(c.paddingRight), corner: Math.max(px(c.borderTopLeftRadius), px(c.borderTopRightRadius), px(c.borderBottomLeftRadius)), x: px(r.left), foot: px(innerHeight - r.bottom) }
    has.round = has.corner >= has.height / 2 - 0.5
    const off = Object.entries(want).filter(([k, v]) => (typeof v === 'number' ? Math.abs(has[k] - v) > 0.6 : has[k] !== v)).map(([k, v]) => `${k} ${has[k]}, not ${v}`)
    found.push({ kind, name: name(e), off })
  }
  const split = '.kol-bucket-split, .kol-btn-split, .kol-btn-split--narrow', joined = '.kol-btn-group--icons', group = '.kol-toggle-group'
  for (const e of all('.kol-input')) {
    if (e.closest('textarea') || e.querySelector('textarea')) continue
    if (e.querySelector('input[type="search"]')) add('search', e, { height: 44, round: true, text: 16 })
    else if (!e.matches('.kol-input-group > :not(:first-child, :last-child)')) add('field', e, { round: true })
  }
  for (const e of all('.kol-btn')) {
    if (e.closest(`${joined}, ${group}, .kol-input, .kol-menu-panel`)) continue
    if (e.closest(split)) add('split', e, { height: 32, text: 14, ...(e.matches('.kol-btn-split-menu') ? {} : { round: true }) })
    else if (e.matches('.kol-labeled-control-stack.kol-labeled-control--md > .kol-labeled-control-body .kol-dd-trigger:not(.kol-input-group *)')) add('field', e, { height: 44, text: 16, round: true })
    else if (e.matches('.kol-btn-icon')) add('icon button', e, { height: 32, width: 32, round: true })
    else if (e.matches('.kol-phone-press, .w-full, .kol-btn-group--stack > *')) add('big button', e, { height: 44, text: 16, round: true })
    else if (!e.matches('.kol-btn-link, .kol-input-group > :not(:first-child, :last-child), .kol-input-group > :not(:first-child, :last-child) *, .kol-btn-text[class*="h-auto"]')) add('button', e, { height: 32, text: 14, left: 12, right: 12, round: true })
  }
  for (const e of all(joined)) add('joined icons', e, { height: 32, round: true })
  for (const e of all(group)) {
    if (e.matches('.kol-toggle-group--vertical, .kol-toggle-group--joined')) continue
    add('tabs in a bar', e, { height: 40, round: true })
    for (const c of e.querySelectorAll('[aria-pressed="true"]')) add('the tab that is on', c, { height: 32, text: 14, round: true })
  }
  for (const e of all('.kol-phone-tabs')) {
    add('nav', e, { height: 62, round: true, foot: 21 })
    const places = [...e.querySelectorAll('[data-mobile-tab]')]
    if (places.length > 4 && !e.matches('[data-tools]')) found.push({ kind: 'nav', name: name(e), off: [`${places.length} places, not 4 at most`] })
    if (!e.matches('[data-tools]')) for (const p of places) add('place', p, { height: 52, width: 84.5 })
  }
  for (const e of all('[data-phone-rail]')) add('rail', e, { x: 8, foot: 8, corner: 32 })
  for (const e of document.querySelectorAll('[data-bottom-rail]')) if (seen(e)) found.push({ kind: 'rail', name: name(e), off: ['the old rail from the foot'] })
  return found
})
if (out) await page.screenshot({ path: out })
await browser.close()

const wrong = rows.filter((r) => r.off.length)
for (const r of args.includes('--all') ? rows : wrong) console.log(`${r.off.length ? 'OFF ' : 'ok  '} ${r.kind}: ${r.name}${r.off.length ? ` (${r.off.join('; ')})` : ''}`)
for (const t of thrown) console.log(`THROWN ${t}`)
console.log(`${rows.length} controls, ${wrong.length} off${thrown.length ? `, ${thrown.length} thrown` : ''}`)
process.exit(wrong.length || thrown.length ? 1 : 0)
