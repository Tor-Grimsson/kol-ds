#!/usr/bin/env node
/* measure-skins — one control, one build (plan-2026-12-08-one-build-per-control W1).
 * Opens each control's showcase preview, measures every `kol-*` element and every glyph on Default and on Kolbox,
 * and lists where the GEOMETRY differs: height, padding, gap, border width, glyph box. Width is left out, the font moves it.
 *
 *   node scripts/measure-skins.mjs [base-url] [--out file.json] [--colour] [--nest] [--type] [--touch] [--all | Family ...]
 *
 * `--colour` (plan-2026-12-08-default-on-roles 5.1) reads COLOUR instead: every part's fill against the ground behind it,
 * at rest and with hover forced, on the page surface and on a raised one, in both skins. It lists a fill that VANISHES
 * (it is there and equals its ground: the Media window's bucket split, 2026-12-08) and a part filled in one skin and
 * bare in the other. The first measure compared boxes at rest only, so every such fault was found by eye.
 *
 * Needs the showcase running (pnpm dev); base-url defaults to http://localhost:5173. Exits 1 when anything differs. */
import { chromium } from 'playwright'
import { readdirSync, writeFileSync } from 'node:fs'

const FAMILIES = {
  Button: ['Button', 'ButtonSplit', 'ButtonGroup', 'IconFrame'],
  Input: ['Input', 'Textarea', 'Label', 'LabeledControl', 'ColorInputRow'],
  Dropdown: ['Dropdown', 'Menu', 'MenuItem', 'OptionRow'],
  Toggle: ['ToggleSwitch', 'ToggleCheckbox', 'Slider', 'SegmentedToggle', 'TabsRow'],
  Rest: ['Kbd', 'Tag', 'Tooltip', 'Breadcrumb', 'NavRow'],
}
/* the named exceptions (plan 4.5): Kolbox's Tag is fxr's control-height chip, Default's a four-size pill */
const EXCEPT = /\bkol-tag\b/
/* a LINE a skin draws or leaves out is its look: the XY pad's and its puck's, the colour swatch's ring */
const LINE = /\bkol-(xy-pad|xy-pad-puck|color-swatch)\b/
/* a preview that MOVES (parallax, a running clip) differs between two reads of itself: left out, named */
const MOVING = ['ParallaxShelf']
const SIZES = [undefined, 'xs', 'sm', 'md', 'lg']

const args = process.argv.slice(2)
const outAt = args.indexOf('--out')
const out = outAt >= 0 ? args.splice(outAt, 2)[1] : null
const base = args[0]?.startsWith('http') ? args.shift() : 'http://localhost:5173'
/* `--all`: every preview in the showcase, at its own size only */
const colour = args.includes('--colour') && args.splice(args.indexOf('--colour'), 1)
/* `--type` adds each part's computed type to the raw capture (family, size, line, tracking, weight, case): never compared
   between skins, a skin's type is its own; a later run proves a skin did not move. `--touch` emulates a coarse pointer */
const type = args.includes('--type') && args.splice(args.indexOf('--type'), 1)
const touch = args.includes('--touch') && args.splice(args.indexOf('--touch'), 1)
const nested = args.includes('--nest') && args.splice(args.indexOf('--nest'), 1)
const all = args.includes('--all') && args.splice(args.indexOf('--all'), 1)
if (all) FAMILIES.All = readdirSync(new URL('../showcase/src/previews/', import.meta.url)).filter((f) => f.endsWith('.jsx')).map((f) => f.slice(0, -4))
const want = all ? ['All'] : args.length ? args : Object.keys(FAMILIES)

/* runs in the page: every kol-* element and every svg, keyed by its place in the tree (the JSX is the same in both skins) */
const measure = (withType) => {
  const rows = {}
  let i = 0
  for (const el of document.querySelectorAll('#root *')) {
    i++
    const kol = [...el.classList].filter((c) => c.startsWith('kol-') || c.startsWith('toggle-')).slice(0, 3).join('.')
    const svg = el.tagName === 'svg'
    if (!kol && !svg) continue
    const c = getComputedStyle(el)
    if (c.display === 'none') continue
    const r = el.getBoundingClientRect()
    if (!r.width && !r.height) continue
    /* a height the content makes (its type, its children) is not the build's: only a PINNED height is compared */
    const was = el.style.height
    el.style.height = 'auto'
    const pinned = el.getBoundingClientRect().height !== r.height
    el.style.height = was
    rows[`${i} ${svg ? 'svg' : kol}`] = svg
      ? { glyph: r.width }
      : { ...(withType ? { type: [c.fontFamily.split(',')[0].replace(/"/g, ''), c.fontSize, c.lineHeight, c.letterSpacing, c.fontWeight, c.textTransform].join(' | ') } : {}), ...(pinned ? { h: r.height } : {}), pad: `${c.paddingTop} ${c.paddingRight} ${c.paddingBottom} ${c.paddingLeft}`, gap: c.gap, border: c.borderTopWidth }
  }
  return rows
}

/* runs in the page (--colour): each part's fill, line and ink as numbers, and its fill laid over the ground behind it.
 * A colour is resolved by painting it (a computed value may be `color(srgb …)` or a mix), so alpha is read, not parsed */
const paint = (surface) => {
  const cv = document.createElement('canvas'); cv.width = cv.height = 1
  const cx = cv.getContext('2d', { willReadFrequently: true })
  const px = () => [...cx.getImageData(0, 0, 1, 1).data]
  const rgba = (c) => { cx.clearRect(0, 0, 1, 1); cx.fillStyle = '#000'; cx.fillStyle = c; cx.fillRect(0, 0, 1, 1); return px() }
  const over = (layers) => { cx.clearRect(0, 0, 1, 1); for (const c of layers) { cx.fillStyle = c; cx.fillRect(0, 0, 1, 1) } return px().slice(0, 3) }
  /* the page is painted in the surface under test, so a part is read as it would sit on a window of that ground */
  document.body.style.backgroundColor = `var(${surface})`
  const page = getComputedStyle(document.body).backgroundColor
  /* the showcase's own stage paints over the body: every full-width opaque wrapper that is not a KOL part takes the surface too */
  for (const el of document.querySelectorAll('#root, #root *')) {
    if ('stageWas' in el.dataset) { el.style.backgroundColor = el.dataset.stageWas; delete el.dataset.stageWas }
    if ([...el.classList].some((c) => c.startsWith('kol-'))) continue
    const r = el.getBoundingClientRect()
    if (r.width < innerWidth * 0.5 || rgba(getComputedStyle(el).backgroundColor)[3] < 255) continue
    el.dataset.stageWas = el.style.backgroundColor
    el.style.backgroundColor = `var(${surface})`
  }
  const far = (a, b) => Math.max(...a.map((v, i) => Math.abs(v - b[i])))
  const rows = {}
  let i = 0
  for (const el of document.querySelectorAll('#root *')) {
    i++
    const own = [...el.classList].filter((c) => c.startsWith('kol-') || c.startsWith('toggle-'))
    /* an icon button is named as one, whatever its fourth class (the hover step reads it, plan 11.3) */
    const kol = own.slice(0, 3).join('.') + (own.indexOf('kol-btn-icon') > 2 ? '.kol-btn-icon' : '') + (own.includes('kol-ink-step') ? '.kol-ink-step' : '') + (el.closest('.kol-btn-group--icons-sunken, .kol-playback-bar') ? '.kol-own-hover' : '')
    if (!kol) continue
    const c = getComputedStyle(el)
    if (c.display === 'none' || c.visibility === 'hidden') continue
    const r = el.getBoundingClientRect()
    if (!r.width || !r.height) continue
    /* the ground: the surface, then every ancestor's fill laid over it */
    const under = [page]
    const chain = []
    for (let a = el.parentElement; a && a !== document.documentElement; a = a.parentElement) chain.unshift(getComputedStyle(a).backgroundColor)
    under.push(...chain)
    const ground = over(under)
    const before = getComputedStyle(el, '::before')
    const fills = [c.backgroundColor, ...(before.content !== 'none' && before.display !== 'none' ? [before.backgroundColor] : [])]
    const alpha = Math.max(...fills.map((f) => rgba(f)[3]))
    const image = c.backgroundImage !== 'none'
    const shown = over([...under, ...fills])
    const row = { shown: shown.join(','), fill: alpha ? fills.join(' + ') : '', image, nested: far(ground, over([page])) > 0, delta: alpha ? far(shown, ground) : null, ink: rgba(c.color).join(','), line: parseFloat(c.borderTopWidth) && rgba(c.borderTopColor)[3] ? rgba(c.borderTopColor).join(',') : '' }
    rows[`${i} ${kol}`] = row
  }
  return rows
}

/* runs in the page (--nest, plan-2026-12-08-default-on-roles 9.4): A NESTED CORNER FOLLOWS ITS PARENT. A painted, rounded
 * part that sits in the corner of a painted, rounded part (the same small inset above and beside it) is listed when its
 * corner plus that inset is not its parent's corner: two equal corners at an inset cannot run parallel. A corner is
 * read as drawn (never more than half the box), so a pill in a pill passes. */
const nest = () => {
  const rows = {}
  const painted = (c) => !/^rgba\(.*, 0\)$|^transparent$/.test(c.backgroundColor) || parseFloat(c.borderTopWidth) > 0
  const corner = (c, b) => Math.min(parseFloat(c.borderTopLeftRadius) || 0, b.height / 2, b.width / 2)
  let i = 0
  for (const el of document.querySelectorAll('#root *')) {
    i++
    const kol = [...el.classList].filter((c) => c.startsWith('kol-')).slice(0, 2).join('.')
    if (!kol) continue
    const c = getComputedStyle(el), b = el.getBoundingClientRect()
    if (!b.width || !b.height || !painted(c) || !corner(c, b)) continue
    let p = el.parentElement
    for (; p && p.id !== 'root'; p = p.parentElement) { const pc = getComputedStyle(p); if (painted(pc) && parseFloat(pc.borderTopLeftRadius)) break }
    if (!p || p.id === 'root') continue
    const pc = getComputedStyle(p), pb = p.getBoundingClientRect()
    const d = Math.min(b.top - pb.top, pb.bottom - b.bottom), side = Math.min(b.left - pb.left, pb.right - b.right)
    if (d <= 0 || d > 8 || Math.abs(side - d) > 0.5) continue
    const pr = corner(pc, pb), cr = corner(c, b)
    if (Math.abs(pr - (cr + d)) > 0.5) rows[`${i} ${kol}`] = { parent: [...p.classList].filter((x) => x.startsWith('kol-')).slice(0, 2).join('.') || p.tagName.toLowerCase(), parentR: pr, childR: cr, inset: d }
  }
  return rows
}

/* the skin's ladder, in px: the control heights and the glyphs that follow them */
const ladder = () => {
  const probe = document.body.appendChild(document.createElement('i'))
  const out = {}
  for (const fam of ['size', 'glyph-solo', 'glyph-adj', 'ctl-px']) for (const size of ['xs', 'sm', 'md', 'lg']) {
    probe.style.width = `var(--kol-${fam}-${size})`
    out[`${fam}-${size}`] = parseFloat(getComputedStyle(probe).width)
  }
  probe.remove()
  return out
}
const steps = {}
const raw = {}

/* the machine's own Chrome: no browser download */
const browser = await chromium.launch({ channel: 'chrome' })
const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, ...(touch ? { hasTouch: true, isMobile: true } : {}) })
/* --colour: hover is FORCED through the debugger on every pressable part at once, so no pointer has to travel */
const cdp = colour ? await page.context().newCDPSession(page) : null
if (cdp) { await cdp.send('DOM.enable'); await cdp.send('CSS.enable') }
/* --colour reads settled colours: no transition is mid-way, and the theme is the dark one unless `--light` */
const light = args.includes('--light') && args.splice(args.indexOf('--light'), 1)
const settle = () => page.evaluate((theme) => {
  document.documentElement.setAttribute('data-theme', theme)
  if (!document.getElementById('measure-still')) document.head.insertAdjacentHTML('beforeend', '<style id="measure-still">*, *::before, *::after { transition: none !important; animation: none !important; }</style>')
}, light ? 'light' : 'dark')
/* the ids die with the next getDocument, so a hover is lifted with the ids that set it */
let hovered = []
const forceHover = async (on) => {
  if (on) {
    const { root } = await cdp.send('DOM.getDocument', { depth: 0 })
    hovered = (await cdp.send('DOM.querySelectorAll', { nodeId: root.nodeId, selector: '#root :is(button, a, [role="button"], [role="tab"], [role="menuitem"], [role="option"], [tabindex], label, .kol-option-row, .kol-tree-row, .kol-nav-row)' })).nodeIds
  }
  for (const nodeId of hovered) await cdp.send('CSS.forcePseudoState', { nodeId, forcedPseudoClasses: on ? ['hover'] : [] }).catch(() => {})
}
/* named (the count script names the same): the tone's ground Kolbox overrides, a mark one skin draws, and Tag */
/* the shell's page and header paint the page's own surface: they are the ground, not a part on it */
const LOOK = /\bkol-(control--outline|slider-value|btn-primary|tag|shell-page|shell-header)\b/
/* a fill within this many levels (of 255) of its ground cannot be seen */
const FAINT = 4
/* a chip inside another filled part (a key mark in a field) needs more than the floor to be seen (plan 9.3) */
const CHIP = /\bkol-kbd\b/
const ICON_BTN = /\bkol-btn-icon\b/
const ICON_BTN_OWN = /\bkol-(btn-pressed|btn-accent|btn-danger|btn-primary|btn-secondary|btn-outline|tone-\w+|ink-step|play-disc|dd-trigger|own-hover)\b/
const FAINT_CHIP = 12
const SURFACES = ['--kol-surface-primary', '--kol-modal-bg']
const report = {}
let total = 0
let loaded = false
for (const family of want) {
  let count = 0
  report[family] = {}
  for (const name of FAMILIES[family] ?? [family]) {
    if (MOVING.includes(name)) continue
    for (const size of all ? [undefined] : SIZES) {
      process.stderr.write(`${name}${size ? `@${size}` : ''} `)
      /* one load, then the router moves: a full load of the showcase is seconds a page */
      /* `Name:variant` reads one of a preview's variants (the tabs track is `TabsRow:track`) */
      const [pv, pvVariant] = name.split(':')
      const url = `/components/preview/${pv}?${[pvVariant && `variant=${pvVariant}`, size && `size=${size}`].filter(Boolean).join('&')}`
      if (!loaded) { await page.goto(base + url, { waitUntil: 'load' }); loaded = true }
      else await page.evaluate((u) => { history.pushState({}, '', u); dispatchEvent(new PopStateEvent('popstate')) }, url)
      /* a preview that renders nothing is named and skipped, never a silent zero */
      const up = await page.waitForSelector('#root *', { state: 'attached', timeout: 15000 }).catch(() => null)
      if (!up) { console.log(`  no render: ${name}${size ? `@${size}` : ''}`); continue }
      await page.waitForTimeout(300)
      if (colour) {
        await settle()
        const got = {}
        for (const skin of ['default', 'kolbox']) {
          await page.evaluate((s) => (s === 'kolbox' ? document.documentElement.setAttribute('data-theme-variant', s) : document.documentElement.removeAttribute('data-theme-variant')), skin)
          await page.waitForTimeout(150)
          for (const surface of SURFACES) for (const state of ['rest', 'hover']) {
            if (state === 'hover') await forceHover(true)
            got[`${skin} ${surface.slice(6)} ${state}`] = await page.evaluate(paint, surface)
            if (state === 'hover') await forceHover(false)
          }
        }
        const diffs = []
        for (const [where, rows] of Object.entries(got)) {
          const [skin, surface, state] = where.split(' ')
          for (const [key, r] of Object.entries(rows)) {
            /* a fill that is there and cannot be told from its ground; on hover only if hover changed it (else it is the rest fault again) */
            if (r.fill && !r.image && CHIP.test(key) && r.nested && r.delta >= FAINT && r.delta < FAINT_CHIP && state === 'rest') diffs.push({ at: key, fault: 'faint chip', skin, surface, state, fill: r.fill, delta: r.delta })
            if (r.fill && !r.image && !LOOK.test(key) && r.delta < FAINT && (state === 'rest' || got[`${skin} ${surface} rest`][key]?.fill !== r.fill)) diffs.push({ at: key, fault: 'vanishes', skin, surface, state, fill: r.fill })
          }
        }
        /* ONE HOVER FOR AN ICON BUTTON (plan 11.3): per skin and surface, the bare icon buttons of a page take one hover
           step and the filled ones another; a button whose step is not its group's is listed. The step is how far the
           painted colour moves from rest. A pressed one, a toned one, one that steps its ink instead, a sunken group's cell (no hover, his ruling) and
           the playback bar's (the glyph's opacity) are not read */
        for (const skin of ['default', 'kolbox']) for (const surface of SURFACES.map((x) => x.slice(6))) {
          const rest = got[`${skin} ${surface} rest`], hover = got[`${skin} ${surface} hover`], groups = { bare: [], filled: [] }
          for (const [key, r] of Object.entries(rest)) {
            if (!ICON_BTN.test(key) || ICON_BTN_OWN.test(key) || !hover[key] || hover[key].image) continue /* a gradient fill is not read */
            const a = r.shown.split(','), b = hover[key].shown.split(',')
            groups[r.fill ? 'filled' : 'bare'].push({ key, step: Math.max(...a.map((v, i) => Math.abs(v - b[i]))) })
          }
          for (const [group, list] of Object.entries(groups)) {
            const tally = {}; for (const x of list) tally[x.step] = (tally[x.step] ?? 0) + 1
            const usual = Number(Object.entries(tally).sort((x, y) => y[1] - x[1])[0]?.[0])
            for (const x of list) if (Math.abs(x.step - usual) > 2) diffs.push({ at: x.key, fault: `odd hover (${group})`, skin, surface, state: 'hover', step: x.step, usual })
          }
        }
        for (const state of ['rest', 'hover']) {
          const d = got[`default surface-primary ${state}`], k = got[`kolbox surface-primary ${state}`]
          for (const key of Object.keys(d)) if (k[key] && !LOOK.test(key) && Boolean(d[key].fill) !== Boolean(k[key].fill)) diffs.push({ at: key, fault: 'one skin fills', state, default: d[key].fill || 'bare', kolbox: k[key].fill || 'bare' })
        }
        raw[`${name}${size ? `@${size}` : ''}`] = got
        if (diffs.length) report[family][`${name}${size ? `@${size}` : ''}`] = diffs
        count += diffs.length
        continue
      }
      if (nested) {
        const diffs = []
        for (const skin of ['default', 'kolbox']) {
          await page.evaluate((s) => (s === 'kolbox' ? document.documentElement.setAttribute('data-theme-variant', s) : document.documentElement.removeAttribute('data-theme-variant')), skin)
          await page.waitForTimeout(150)
          for (const [at, r] of Object.entries(await page.evaluate(nest))) diffs.push({ at, skin, ...r })
        }
        if (diffs.length) report[family][`${name}${size ? `@${size}` : ''}`] = diffs
        count += diffs.length
        continue
      }
      const skins = {}
      for (const skin of ['default', 'kolbox']) {
        await page.evaluate((s) => (s === 'kolbox' ? document.documentElement.setAttribute('data-theme-variant', s) : document.documentElement.removeAttribute('data-theme-variant')), skin)
        await page.waitForTimeout(150)
        skins[skin] = await page.evaluate(measure, type)
        steps[skin] ??= await page.evaluate(ladder)
      }
      /* density is the skin's (plan 2.3): a height or a glyph is the same when both skins draw the same step of the ladder */
      const sameStep = (d, k) => Object.keys(steps.default).some((t) => steps.default[t] === parseFloat(d) && steps.kolbox[t] === parseFloat(k))
      /* padding: above and below must match; the sides may be the same step of the ladder's inset */
      const same = (prop, d, k) => {
        if (prop === 'h' || prop === 'glyph') return sameStep(d, k)
        if (prop !== 'pad') return false
        const [dt, dr, db, dl] = d.split(' '), [kt, kr, kb, kl] = k.split(' ')
        return dt === kt && db === kb && (dr === kr || sameStep(dr, kr)) && (dl === kl || sameStep(dl, kl))
      }
      const diffs = []
      for (const [key, d] of Object.entries(skins.default)) {
        const k = skins.kolbox[key]
        if (!k) continue
        if (EXCEPT.test(key)) continue
        for (const prop of Object.keys(d)) if (prop !== 'type' && prop in k && !(prop === 'border' && LINE.test(key)) && d[prop] !== k[prop] && !same(prop, d[prop], k[prop])) diffs.push({ at: key, prop, default: d[prop], kolbox: k[prop] })
      }
      raw[`${name}${size ? `@${size}` : ''}`] = skins
      if (diffs.length) report[family][`${name}${size ? `@${size}` : ''}`] = diffs
      count += diffs.length
    }
  }
  console.log(`${family.padEnd(10)} ${count} ${colour ? 'colour fault(s)' : nested ? 'nested corner(s) off the rule' : 'geometry difference(s)'}`)
  total += count
}
await browser.close()
console.log(`total      ${total}`)
if (colour) {
  const kinds = {}
  for (const fam of Object.values(report)) for (const list of Object.values(fam)) for (const d of list) { const k = d.fault === 'one skin fills' ? `one skin fills, ${d.state}` : `${d.fault} on ${d.skin}, ${d.surface}, ${d.state}`; kinds[k] = (kinds[k] ?? 0) + 1 }
  for (const [k, n] of Object.entries(kinds).sort()) console.log(`  ${String(n).padStart(5)}  ${k}`)
}
/* the differences, and beside them every measurement (`.raw.json`), so a later run can prove a skin did not move */
if (out) { writeFileSync(out, JSON.stringify(report, null, 1)); writeFileSync(out.replace(/\.json$/, '.raw.json'), JSON.stringify(raw)) }
process.exit(total ? 1 : 0)
