/* The phone check: the rules of docs/documentation/10-products/02-chassis/04-phone.md, counted on live screens.
 * `node _local/retired/418-phone-check-runner tools/phone-check.js <address> <screens.json>`, against a dev
 * server that is already running. The screens are a list of `{ name, at, open, wait }`: `at` the path after the address,
 * `open` the presses that bring up a state, `wait` the ms it needs to load (600). tools/phone-showcase.json is the
 * showcase's. It returns one entry per screen and per opened state, and a total; a phone picture is shown only at total
 * 0. A screen the phone does not carry is not counted by a rule of its own: it is checked as any other screen. A part
 * that runs edge to edge carries `data-bleed`; text outside the type scale (a clock's digits, a page's one large title)
 * carries `data-type-free`. A subtree with `data-density="desk"` is not phone chrome (a rack, a module's front): it is
 * left out of the margin, type, weight and clipped rules, and what stands in `data-bleed` is left out of clipped too. A
 * full page over the screen (`data-phone-full`, the search) is not counted as floating. */
async (shared) => {
  const argv = typeof process === 'undefined' ? [] : process.argv
  const address = argv.find((a) => /^https?:/.test(a))
  const list = argv.find((a) => a.endsWith('.json'))
  if (!address || !list) throw new Error('give an address and a list of screens: <address> <screens.json>')
  const BASE = address.replace(/\/*$/, '/')
  const SCREENS = JSON.parse(process.getBuiltinModule('node:fs').readFileSync(list, 'utf8'))
  const W = 390, H = 844, SAFE_TOP = 47, SAFE_BOTTOM = 34, MARGIN = 16
  const SIZES = [10, 13, 16, 17]
  const WEIGHTS = 2
  const press = async (page, step) => {
    const [kind, ...rest] = step.split(':')
    const what = rest.join(':')
    const at = kind === 'css' ? page.locator(what).first()
      : kind === 'label' ? page.locator(`[aria-label="${what}"]`).first()
      : kind === 'tab' ? page.getByRole('tab', { name: what, exact: true }).first()
      : kind === 'item' ? page.getByRole('menuitem', { name: what }).first()
      : page.getByRole('button', { name: what, exact: true }).first()
    await at.click({ timeout: 4000 })
    await page.waitForTimeout(500)
  }
  const page = await shared.context().newPage()
  const errors = []
  page.on('pageerror', (e) => errors.push(String(e).slice(0, 200)))
  await page.setViewportSize({ width: W, height: H })
  const report = {}
  let total = 0
  for (const s of SCREENS) {
    await page.goto(BASE + s.at, { waitUntil: 'load' })
    await page.waitForTimeout(s.wait ?? 600)
    await page.addStyleTag({ content: `:root{--kol-safe-top:${SAFE_TOP}px;--kol-safe-bottom:${SAFE_BOTTOM}px}` })
    await page.evaluate(() => window.dispatchEvent(new Event('resize')))
    await page.waitForTimeout(300)
    try { for (const step of s.open ?? []) await press(page, step) } catch (e) { report[s.name] = { n: 1, failed: String(e).slice(0, 160) }; total += 1; continue }
    await page.waitForTimeout(400)
    const r = await page.evaluate(({ W, H, SAFE_TOP, SAFE_BOTTOM, MARGIN, SIZES, WEIGHTS }) => {
      const out = { margin: [], type: [], weight: [], clipped: [], safe: [], desk: [], rail: [], lit: [] }
      const vis = (e) => { const b = e.getBoundingClientRect(); const c = getComputedStyle(e); return b.width > 0 && b.height > 0 && c.visibility !== 'hidden' && c.opacity !== '0' && b.bottom > 0 && b.top < H }
      const within = (e, sel) => !!e.closest(sel)
      const tag = (e) => (e.getAttribute('aria-label') || e.textContent || e.tagName).trim().replace(/\s+/g, ' ').slice(0, 24)
      const BLEED = '[data-bleed], [data-density="desk"], [data-mobile-tab-bar], [role="menu"], .kol-menu-panel'
      const CANVAS = '[data-bleed], [data-density="desk"]'
      const FREE = '[data-type-free], [data-bleed], [data-density="desk"], [data-mobile-large-title], [data-clock], .kol-avatar'
      /* 14 is the word in a button, a tab and a field, and nowhere else */
      const CONTROL = '.kol-btn, [role="tab"], .kol-tabs-tab, .kol-toggle-group-cell, .kol-input, .kol-dd-field'
      const runsSideways = (e) => { for (let p = e; p && p !== document.body; p = p.parentElement) { const o = getComputedStyle(p).overflowX; if ((o === 'auto' || o === 'scroll') && p.scrollWidth > p.clientWidth + 1) return true } return false }
      /* a bar's presses are finger-sized boxes that run to the screen's edge; what they draw is held to the margin by the words rule */
      const BARS = '[data-phone-top], [data-phone-title], [data-phone-head] :not([data-phone-filled]), [data-phone-foot], [data-phone-tabs]'
      const sizes = new Set(), weights = new Set()
      const texts = []
      const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
      while (w.nextNode()) { const t = w.currentNode; if (!t.textContent.trim()) continue; const e = t.parentElement; if (!e || !vis(e)) continue; const rg = document.createRange(); rg.selectNodeContents(t); const b = rg.getBoundingClientRect(); if (!b.width) continue; texts.push({ e, b }) }
      for (const t of texts) {
        const e = t.e
        let b = t.b
        /* a line that ends in an ellipsis is cut on purpose: measure what is drawn, its box, not the words behind it */
        for (let p = e, n = 0; p && n < 3; p = p.parentElement, n++) { const pc = getComputedStyle(p); if (pc.textOverflow === 'ellipsis' && pc.overflowX === 'hidden') { const pb = p.getBoundingClientRect(); b = { left: Math.max(b.left, pb.left), right: Math.min(b.right, pb.right), top: b.top, bottom: b.bottom }; break } }
        const scrolls = (() => { for (let p = e; p && p !== document.body; p = p.parentElement) { const o = getComputedStyle(p).overflowY; if (o === 'auto' || o === 'scroll') return true } return false })()
        /* words in a strip that scrolls sideways (a table's columns, a row of pills or cards, the moves) run past the margin and the edge on purpose */
        const sideways = runsSideways(e)
        const c = getComputedStyle(e)
        if (!within(e, BLEED) && !sideways) {
          if (b.left < MARGIN - 0.5 || b.right > W - MARGIN + 0.5) out.margin.push(`${tag(e)} ${Math.round(b.left)}-${Math.round(b.right)}`)
        }
        if (!within(e, FREE)) {
          const px = Math.round(parseFloat(c.fontSize) * 10) / 10
          sizes.add(px); weights.add(c.fontWeight)
          if (!['450', '600'].includes(c.fontWeight)) (out.who ??= []).push(`${c.fontWeight} ${tag(e)} <${e.className.toString().slice(0, 40)}> in <${(e.parentElement?.closest('[class*="kol-"]')?.className.toString() ?? '').slice(0, 40)}>`)
          if (!SIZES.includes(px) && !(px === 14 && within(e, CONTROL))) out.type.push(`${tag(e)} ${px} <${e.className.toString().slice(0, 40)}>`)
        }
        if (!within(e, CANVAS) && !sideways && (b.right > W + 0.5 || b.left < -0.5)) out.clipped.push(`${tag(e)} off the side`)
        for (let p = within(e, CANVAS) ? null : e; p && p !== document.body; p = p.parentElement) {
          const pc = getComputedStyle(p)
          if (pc.overflowY === 'hidden' || pc.overflowX === 'hidden') {
            const pb = p.getBoundingClientRect()
            const scroller = pc.overflowY === 'auto' || pc.overflowY === 'scroll'
            if ((!scroller && b.bottom > pb.bottom + 1 && b.top < pb.bottom - 1) || (b.right > pb.right + 1 && b.left < pb.right - 1)) { out.clipped.push(`${tag(e)} cut by its box`); break }
          }
          if (pc.overflowY === 'auto' || pc.overflowY === 'scroll') break
        }
        const fixed = (() => { for (let p = e; p && p !== document.body; p = p.parentElement) { const pos = getComputedStyle(p).position; if (pos === 'fixed' || pos === 'sticky') return true } return false })()
        if (b.top < SAFE_TOP - 0.5) out.safe.push(`${tag(e)} under the status band`)
        if (fixed && !scrolls && !within(e, '[data-mobile-tab-bar]') && b.bottom > H - SAFE_BOTTOM + 0.5) out.safe.push(`${tag(e)} on the home indicator`)
      }
      if (weights.size > WEIGHTS) out.weight.push(`weights ${[...weights].join(' ')}`)
      document.querySelectorAll('button, a, input, textarea, [role="tab"], [role="radio"]').forEach((e) => {
        if (!vis(e)) return
        /* a ghost icon button draws no box: its icon is held to the margin, its press may pass it */
        const b = ((e.matches('.kol-btn-icon.kol-tone-ghost') && e.querySelector('svg')) || e).getBoundingClientRect()
        /* a control's box may sit one pixel out where its line overlaps its neighbour's; its words are held to the margin above */
        if (!within(e, BLEED) && !within(e, BARS) && !runsSideways(e) && (b.left < MARGIN - 1.5 || b.right > W - MARGIN + 1.5) && b.width < W) out.margin.push(`${tag(e)} ${Math.round(b.left)}-${Math.round(b.right)}`)
      })
      document.querySelectorAll('[data-density="phone"]').forEach(() => {})
      document.querySelectorAll('.kol-rail, [data-shell-rails] > *, [data-rail-drawer], .kol-topbar, [data-topbar]').forEach((e) => { if (vis(e)) out.desk.push(`${e.className.toString().slice(0, 30) || e.tagName}`) })
      document.querySelectorAll('[role="dialog"], [data-kolbox-popover], .kol-popover').forEach((e) => { if (vis(e) && !within(e, '[data-phone-rail], [data-mobile-screen], [data-phone-full]')) out.desk.push(`floating ${tag(e)}`) })
      { const rails = [...document.querySelectorAll('[data-phone-rail]')].filter(vis); if (rails.length > 1) out.rail.push(`${rails.length} rails open`) }
      const lit = [...document.querySelectorAll('[data-mobile-tab-bar] [aria-current="page"], [data-mobile-tab-bar] [aria-pressed="true"]')]
      const bar = document.querySelector('[data-mobile-tab-bar]')
      if (bar) {
        if (lit.length > 1) out.lit.push(`${lit.length} lit`)
        bar.querySelectorAll('button').forEach((e) => { const i = e.querySelector('[data-tab-icon]') ?? e.querySelector('span'); const l = e.querySelector('[data-tab-name]') ?? e.querySelector('span:last-child'); if (i && l && getComputedStyle(i).color !== getComputedStyle(l).color) out.lit.push(`${tag(e)} icon and name differ`) })
      }
      const uniq = (a) => [...new Set(a)]
      for (const k of Object.keys(out)) out[k] = uniq(out[k])
      return { out, sizes: [...sizes].sort((a, b) => a - b), weights: [...weights] }
    }, { W, H, SAFE_TOP, SAFE_BOTTOM, MARGIN, SIZES, WEIGHTS })
    const who = r.out.who ?? []; delete r.out.who
    const counts = Object.fromEntries(Object.entries(r.out).map(([k, v]) => [k, v.length]))
    const n = Object.values(counts).reduce((a, b) => a + b, 0)
    total += n
    report[s.name] = n === 0 ? `0, sizes ${r.sizes.join(' ')}, weights ${r.weights.join(' ')}` : { n, counts, sizes: r.sizes, weights: r.weights, first: Object.fromEntries(Object.entries(r.out).filter(([, v]) => v.length).map(([k, v]) => [k, v.slice(0, 4)])), who: who.slice(0, 5) }
  }
  await page.close()
  return JSON.stringify({ total, errors: [...new Set(errors)].slice(0, 5), report })
}
