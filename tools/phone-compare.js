/* The phone compare: a build held against its reference picture, in points on a 428 by 926 screen, 4 points of give.
 * `node _local/tmp/530-chess-phone-second-pass/run.mjs tools/phone-compare.js <address> <screens.json>`, against a dev
 * server already running. The screens are a list of `{ name, at, open, parts }`; a part is `{ sel }` with the numbers
 * read off the picture: `left`, `top`, `width`, `height`, `pitch` (one row to the next), `count` (its presses; 0, not
 * on screen). A part that is missing counts as a fault. Returns JSON { total, report }. */
async (shared) => {
  const argv = typeof process === 'undefined' ? [] : process.argv
  const address = argv.find((a) => /^https?:/.test(a))
  const list = argv.find((a) => a.endsWith('.json'))
  if (!address || !list) throw new Error('give an address and a list of screens: <address> <screens.json>')
  const BASE = address.replace(/\/*$/, '/')
  const SCREENS = JSON.parse(process.getBuiltinModule('node:fs').readFileSync(list, 'utf8'))
  const W = 428, H = 926, TOL = 4
  const page = await shared.context().newPage()
  await page.setViewportSize({ width: W, height: H })
  const errors = []
  page.on('pageerror', (e) => errors.push(String(e).slice(0, 160)))
  const press = async (step) => {
    const [kind, what] = [step.slice(0, step.indexOf(':')), step.slice(step.indexOf(':') + 1)]
    const target = kind === 'css' ? page.locator(what).first() : kind === 'label' ? page.locator(`[aria-label="${what}"]`).first() : page.getByText(what, { exact: true }).first()
    await target.click({ timeout: 3000 }).catch(() => errors.push(`no press: ${step}`))
    await page.waitForTimeout(600)
  }
  const report = {}
  let total = 0
  for (const s of SCREENS) {
    await page.goto(BASE + s.at, { waitUntil: 'load' })
    await page.waitForTimeout(1000)
    await page.addStyleTag({ content: ':root{--kol-safe-top:47px;--kol-safe-bottom:34px}' })
    await page.evaluate(() => window.dispatchEvent(new Event('resize')))
    await page.waitForTimeout(500)
    for (const step of s.open ?? []) await press(step)
    const faults = await page.evaluate(({ parts, TOL }) => {
      const out = []
      for (const p of parts) {
        const all = [...document.querySelectorAll(p.sel)].filter((e) => e.getClientRects().length)
        if (p.count === 0) { if (all.length) out.push(`${p.sel}: ${all.length} on screen, 0 wanted`); continue }
        if (!all.length) { out.push(`${p.sel}: missing`); continue }
        const b = all[0].getBoundingClientRect()
        for (const k of ['left', 'top', 'width', 'height']) if (p[k] != null && Math.abs(b[k] - p[k]) > TOL) out.push(`${p.sel}: ${k} ${Math.round(b[k])}, reference ${p[k]}`)
        if (p.count != null) { const n = all[0].querySelectorAll('button').length; if (n !== p.count) out.push(`${p.sel}: ${n} presses, reference ${p.count}`) }
        if (p.pitch != null && all.length > 1) { const tops = [...new Set(all.map((e) => Math.round(e.getBoundingClientRect().top)))].sort((a, c) => a - c); const d = tops[1] - tops[0]; if (Math.abs(d - p.pitch) > TOL) out.push(`${p.sel}: pitch ${d}, reference ${p.pitch}`) }
      }
      return out
    }, { parts: s.parts ?? [], TOL })
    report[s.name] = faults.length ? faults : 'ok'
    total += faults.length
  }
  await page.close()
  return JSON.stringify({ total, errors, report })
}
