/* The chassis check: the desk rules of docs/documentation/10-products/02-chassis/01-overview.md, counted on live screens.
 * `node _local/retired/418-phone-check-runner/run.mjs tools/chassis-check.js <address> <screens.json>`, against a dev
 * server that is already running. The screens are a list of `{ name, at, open, wait }`: `at` the path after the address,
 * `open` the presses that bring up a state, `wait` the ms it needs to load (600). tools/chassis-showcase.json is the
 * showcase's. It returns one entry per screen and a total, and the process ends on 0 only at total 0. Four mistakes
 * count, each a KOL part in the wrong place:
 *   bar       a ToolRail's root inside another ToolRail's root, which is what a Transport in a ToolRail draws
 *   width     `--kol-rail-docked-w`, `--kol-editor-left-w` or `--kol-editor-right-w` set by the app: on the page's root
 *             anything but the theme's 240 or the drag's own inline width, and on any other element anything but
 *             RailResize's wrapper or the docs rail's own token
 *   settings  a SettingsSections root inside a docked Rail
 *   home      a Home with one view and no `switch={false}`, which ChassisHome marks `data-home-switch="missing"`
 * A setting in the dock (a menu, a switch) is not counted: the DOM does not say which toggle is a tool. A Home drawn
 * by a kol-shell older than the mark is not seen. */
async (shared) => {
  const argv = typeof process === 'undefined' ? [] : process.argv
  const address = argv.find((a) => /^https?:/.test(a))
  const list = argv.find((a) => a.endsWith('.json'))
  if (!address || !list) throw new Error('give an address and a list of screens: <address> <screens.json>')
  const BASE = address.replace(/\/*$/, '/')
  const SCREENS = JSON.parse(process.getBuiltinModule('node:fs').readFileSync(list, 'utf8'))
  const W = 1440, H = 900
  const RAIL = '240px'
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
    await page.goto(BASE + s.at.replace(/^\//, ''), { waitUntil: 'load' })
    await page.waitForTimeout(s.wait ?? 600)
    try { for (const step of s.open ?? []) await press(page, step) } catch (e) { report[s.name] = { n: 1, failed: String(e).slice(0, 160) }; total += 1; continue }
    await page.waitForTimeout(400)
    const out = await page.evaluate(({ RAIL }) => {
      const out = { bar: [], width: [], settings: [], home: [] }
      const tag = (e) => `${e.tagName.toLowerCase()}${e.getAttribute('aria-label') ? ` "${e.getAttribute('aria-label')}"` : ''} ${e.className.toString().slice(0, 40)}`.trim()
      document.querySelectorAll('[data-kol-dock] [data-kol-dock]').forEach((e) => out.bar.push(tag(e)))
      document.querySelectorAll('.kol-rail--docked .kol-settings-sections').forEach((e) => out.settings.push(`in ${tag(e.closest('.kol-rail--docked'))}`))
      document.querySelectorAll('[data-home-switch="missing"]').forEach((e) => out.home.push(tag(e)))
      const DOCKED = '--kol-rail-docked-w'
      const VARS = [DOCKED, '--kol-editor-left-w', '--kol-editor-right-w']
      const rules = []
      const walk = (list, outer) => {
        for (const r of list) {
          const sel = r.selectorText ?? outer
          if (r.style && sel) for (const v of VARS) { const value = r.style.getPropertyValue(v).trim(); if (value) rules.push({ sel, v, value }) }
          if (r.cssRules?.length) walk(r.cssRules, sel)
        }
      }
      for (const sheet of document.styleSheets) { try { walk(sheet.cssRules) } catch { /* a sheet from another origin */ } }
      const root = document.documentElement
      const matches = (e, sel) => { try { return e.matches(sel) } catch { return false } }
      for (const e of [root, ...document.body.querySelectorAll('*')]) {
        for (const v of VARS) {
          const inline = e.style?.getPropertyValue(v).trim()
          const set = [...(inline ? [{ value: inline, inline: true }] : []), ...rules.filter((r) => r.v === v && matches(e, r.sel))]
          for (const d of set) {
            const kols = (v === DOCKED && d.value === RAIL) || (e === root
              ? v !== DOCKED && d.inline
              : (d.inline && e.hasAttribute('data-rail-size')) || d.value === 'var(--kol-docs-rail-w)')
            if (!kols) out.width.push(`${v}: ${d.value} on ${tag(e)}`)
          }
        }
      }
      for (const k of Object.keys(out)) out[k] = [...new Set(out[k])]
      return out
    }, { RAIL })
    const counts = Object.fromEntries(Object.entries(out).map(([k, v]) => [k, v.length]))
    const n = Object.values(counts).reduce((a, b) => a + b, 0)
    total += n
    report[s.name] = n === 0 ? 0 : { n, counts, first: Object.fromEntries(Object.entries(out).filter(([, v]) => v.length).map(([k, v]) => [k, v.slice(0, 4)])) }
  }
  await page.close()
  if (typeof process !== 'undefined') process.exitCode = total === 0 ? 0 : 1
  return JSON.stringify({ total, errors: [...new Set(errors)].slice(0, 5), report })
}
