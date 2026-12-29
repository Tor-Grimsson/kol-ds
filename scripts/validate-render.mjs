#!/usr/bin/env node
/**
 * validate-render.mjs: what the apps actually RENDER, measured (pnpm validate:render).
 *
 * The static gates read source; these read the page. Each app under apps/ is served on its own free port from 5291 up
 * (started here, killed here, two apps at a time), every route in ROUTES is opened in Kolbox dark, at desktop (1440) and
 * phone (390). `--every-look` opens Classic and light too. Each view first proves its Style (scripts/lib/style.mjs): an
 * app that ignores the setting fails as STYLE and is not measured. Run once per job, on the user's yes
 * (plan-2026-09-29-apps-review D1; Styles, faces and paint added by plan-2026-12-13-checks-that-see W2, after 50 green
 * source gates and this check passed a chess page that drew off-system in Kolbox).
 *
 * Why (the user, 2026-09-29): *"its stressful not being able to trust your own site … why do buttons
 * and dropdown or other similar controls use different sizes … is there no thought when implementing
 * f.e. media and shell to make sure buttons dont overlap each other"*, and a settings dropdown one
 * tone lighter than the rest of its section.
 *
 * A file saved during the run does not reload a page being measured; the next page opened has it.
 * An app is measured at most once a day after a clean run, and not at all while its own files and the packages it uses
 * read the same: a changelog, a version number or a package it does not use is no change. `--force` measures it anyway.
 * One app failing or crashing does not stop the others; after a fix only the failed ones run (the user, 2026-12-29:
 * "whatever to limit this", "just kolbox in dark is enough").
 *
 *   R0  a page that throws: a crash must not read as "no violations".
 *   R1  ROW HEIGHT: controls (`.kol-btn` · `.kol-control` · `.kol-seg` · `.kol-menu-btn`) on one row of one flex parent
 *       render the same height (±1px). One row, one size (01-foundations/09-sizes.md).
 *   R2  OVERLAP: a visible interactive element whose centre is covered by ANOTHER interactive
 *       element. The hamburger over the masthead, buttons on buttons. What a full-screen layer hides is not measured, nor
 *       a bottom bar over a row that scrolls clear of it.
 *   R3  TONE SIBLINGS: dropdown triggers in one settings section (the block under one
 *       `.kol-eyebrow`) paint the same fill and ink.
 *   R4  FACES (desktop): every painted text node's face (the first family of its computed font-family) is one the
 *       active Style's type set names, read on :root in that Style: the families (`--kol-font-family-*`) and every
 *       UI role font (`--kol-ctl-font`, `--kol-ui-*-font`, `--kol-type-*-font`: Classic sets them to the mono, Kolbox to the sans). The mono
 *       (`--kol-font-family-mono`) is allowed in both Styles where MONO says, with why; FACE_SKIP is out of scope, with why.
 *   R5  PAINT (desktop): every painted background, border and text colour equals a value the active Style's tokens give
 *       (every `--kol-*` and `--ui-*` kol-theme declares, read on :root in the element's mode), or a token's colour at
 *       another alpha.
 *       Transparent is skipped. Out of scope, with why: PAINT_SKIP.
 *   R6  SCREEN (desktop): a route that declares its fxr screen (`screen` in ROUTES; kol-fxr is the origin of every Kolbox
 *       screen, ARCHITECTURE §12) draws that screen's regions by their shell markers: `home` is fxr's Home (CatalogHome:
 *       the browser, its left Rail, the top bar, the listing), `editor` is fxr's Editor (EditorShell: left Rail, canvas,
 *       right Rail with its rail top, the floating dock), `article` is a written page (left Rail, top bar, the page, On this page
 *       at the right), `page` draws no Rail of its own. `without` names the regions the app's page in 09-apps rules out: they
 *       must not be there. A route marked `switcher` (a frame fxr draws with its RailSwitcher: every screen but Home) carries it. In every Rail, text sits in
 *       a window (LabeledControlSection) or a list part, and no text block runs over two lines
 *       (plan-2026-12-14-database-on-fxr W4).
 *
 * Usage: node scripts/validate-render.mjs [app …]   (no args = every app that changed)
 *        node scripts/validate-render.mjs --url <url> --screen <home|editor|article|page> [--switcher]   R6 alone on any page (fxr served locally)
 *        RENDER_SHOW_ALLOWED=1 lists the allowed findings.
 */
import { spawn } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:net'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'
import { STYLES, MODES, setStyle, proveStyle } from './lib/style.mjs'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const FIRST_PORT = 5291
const VIEWPORTS = [
  { name: 'desktop', width: 1440, height: 900, paint: true },
  { name: 'phone', width: 390, height: 844, isMobile: true, hasTouch: true },
]
const ROUTES = {
  hub: ['#/', '#/settings', '#/tool'],
  shell: ['#/one', '#/settings'],
  media: [''],
  note: ['', '#list'],
  presentation: ['', '#list'],
  labs: ['', '?preset=scan-spaced-drift'],
  layouts: [
    'site/hub', 'site/hub/slide-deck', 'site/hub/research', 'site/hub/research/compare', 'site/hub/research/sheet', 'site/hub/research/boards',
    'app/studio', 'app/studio/library', 'app/studio/library/patch/mesh', 'app/studio/library/part/lfo', 'app/studio/create', 'app/studio/studio', 'app/studio/chrome', 'app/studio/chrome/labs', 'app/studio/settings',
    'app/media', 'app/media/settings', 'app/notes', 'app/notes/notes',
    'rails/stage', 'rails/rack', { path: 'rails/stage', press: 'Bottom rail E' }, { path: 'rails/stage', press: 'Patch table P' }, { path: 'rails/stage', press: 'Page settings H' },
    'tools/markdown', 'tools/search', 'tools/growth/orb', 'tools/catalog',
  ],
  folio: ['', 'docs/corpus', 'docs/reader'],
  docs: ['guide/getting-started/install', 'guide/getting-started/your-first-page', 'guide/writing/text-and-blocks', 'guide/writing/text-styles', 'reference/parts/reader-page', 'reference/parts/docs-rail'],
  studio: [''],
  panels: ['#gen:Scanline', '#fx:halftone', '#fx:fx-rack', '#kin:Type', '#misc:Para Type'],
  fixtures: ['#media/buckets', '#media/files', '#workshop/docs', '#workshop/components', '#voyager/files', '#voyager/brand', '#voyager/business'],
  showcase: [
    '', 'docs', 'docs/installation', 'docs/dark-mode', 'docs/states', 'docs/skills', 'docs/figma', 'components', 'components/button', 'components/table', 'components/rail',
    'components/tabs-document', 'components/phone-screen', 'blocks', 'products', 'products/database', 'view/database', 'charts', 'charts/chart', 'cli', 'cli/pulse', 'cli/database', 'theme', 'type',
  ],
}

const PAINT_SKIP = [
  ['img, picture, video, canvas, iframe, svg, svg *', 'pictures, canvas drawing and svg art are content, not chrome'],
  ['[data-jacket], [data-jacket] *', "Folio's book covers are drawn pictures in his six colourways (packages/folio shelf.js, 09-apps/01-folio/10-design-reference.md)"],
]

const MONO = [
  ['code, pre, kbd, samp, .cm-editor, .cm-editor *', 'code'],
  ['.kol-codeblock *', "a code block's header, with the file's name, is part of the block and in its face (kol-components-molecules.css .kol-codeblock)"],
  ['.kol-terminal *', 'the terminal is mono in both Styles, its head and buttons too (kol-terminal.css .kol-terminal, 10-products/06-terminal/03-look.md)'],
  ['[data-markdown] th', "a written page's table head is mono in both Styles (kol-markdown.css --kol-md-th-font, 04-compositions/27-docs-set.md Text style)"],
]

const FACE_SKIP = [
  ['[data-part="front-watercooler"] *, [data-part="front-watercooler"], [data-part="front-line"]', "the two lines of Folio's front head are Fraunces, his design (09-apps/01-folio/10-design-reference.md, The front, 1 and 3)"],
]

const ALLOWED = [
  { match: /R5 paint: <span\.kol-badge\.kol-badge-(error|info|success|warning)>.* text /, why: "a status badge's ink is its status colour mixed 70% with the page's ink, written so in the theme (kol-components-molecules.css .kol-badge-*, 03-components/01-inventory.md Badge); R5 knows a token, not a mix of two" },
  { match: /R5 paint: <span\.token/, why: "CodeBlock (kol-component) colours its syntax with react-syntax-highlighter's oneDark, a third-party theme. KOL has no syntax colours yet; that set is a design ruling (plan-2026-12-13-checks-that-see W2.3)" },
  { app: 'pulse', match: /R4 face: .* is set in "TG Rot Mono"$/, why: 'pulse.kolkrabbi.io is a page in the terminal\'s mono, with the style word classic in its index.html, moved here unchanged from kol-website (09-apps/08-pulse/01-pulse.md)' },
  { app: 'metric', match: /R4 face: <span> "[↗↘] /, why: "DeltaBadge variant=\"canvas\" (kol-dashboards) has no face of its own and falls to the browser's sans. Fix owed: a kol-theme rule for it (ARCHITECTURE 5: type in its own rule, not a utility on the element), with the face and size ruled (plan-2026-12-13-checks-that-see W2.2)" },
  { app: 'metric', match: /R5 paint: <span\.w-2\.5\.h-2\.5> background /, why: "the chart's series swatches: a data palette mixed per series, not chrome. Whether chart series take tokens is a ruling (plan-2026-12-13-checks-that-see W2.3)" },
  { app: 'showcase', vp: 'desktop', match: /components\/button .*R1 row height: 24=24 · 28=28 · 32=32 · 40=40$/, why: "Button's sizes example shows the four sizes side by side, each labelled with its height (apps/showcase examples/button)" },
  { app: 'layouts', match: /tools\/markdown .*R5 paint: <span> "#[\w-]+" text /, why: "Tag ink from getTagColor, the hashed tag palette mixed per tag; a palette for tags is a ruling (plan-2026-12-13-checks-that-see W2.3)" },
  { app: 'layouts', match: /tools\/markdown .*R4 face: <textarea\.block\.w-full>/, why: 'the markdown source editor is code; mono there is the code allowance, but a textarea is not one of its elements. Ruling: add the source editor to R4 code, or set it in the sans (plan-2026-12-13-checks-that-see W2.2)' },
  { app: 'layouts', match: /site\/hub\/research .*R5 paint: <span\.flex-1> background /, why: 'the research page draws grey ramp swatches as content (a palette shown, not chrome) (plan-2026-12-13-checks-that-see W2.3)' },
  { app: 'layouts', match: /site\/hub\/research\/sheet .*R4 face: /, why: "the research sheet is kol-theme's print document (.kol-sheet in kol-typography.css) with its own display, body and mono faces, Public Sans among them, in both Styles. Whether the sheet follows the Style is a ruling (plan-2026-12-13-checks-that-see W2.2)" },
  { vp: 'phone', match: /R1 row height: .*=44/, why: 'on a coarse pointer the touch controls are 44 high beside 24 and 32 fields and buttons; found 2026-12-13 when this check first ran again (the browser it launched was missing). The touch size beside the ladder is a ruling (plan-2026-12-13-checks-that-see W2.1)' },
  { vp: 'phone', match: /R1 row height: =24 · =32/, why: 'two unlabelled controls 24 and 32 high on one phone row, in media and the layouts media frame; found 2026-12-13 when this check first ran again. Not traced yet (plan-2026-12-13-checks-that-see W2.1)' },
  { app: 'layouts', vp: 'phone', match: /R2 overlap: "Write" and "Document text"/, why: "the notes frame's Write tab sits 6px over the document field on phone; found 2026-12-13 when this check first ran again. A layout fix in the notes frame, not traced yet (plan-2026-12-13-checks-that-see W2.1)" },
]

const TOKENS = [...new Set(readdirSync(join(ROOT, 'packages/theme')).filter((f) => f.endsWith('.css'))
  .flatMap((f) => [...readFileSync(join(ROOT, 'packages/theme', f), 'utf8').matchAll(/(--(?:kol|ui)-[\w-]+)\s*:/g)].map((m) => m[1])))]

const apps = readdirSync(join(ROOT, 'apps')).filter((a) => {
  const pkg = join(ROOT, 'apps', a, 'package.json')
  return existsSync(pkg) && JSON.parse(readFileSync(pkg, 'utf8')).scripts?.dev && existsSync(join(ROOT, 'apps', a, 'index.html'))
})
const only = process.argv.slice(2).filter((a) => !a.startsWith('--'))
const STAMP = join(ROOT, 'node_modules/.cache/kol-validate-render.json')
const SKIP = new Set(['node_modules', 'dist', '_local', '.git', '.vercel', '.turbo'])
const readJson = (f) => JSON.parse(readFileSync(f, 'utf8'))
const PACKAGES = Object.fromEntries(readdirSync(join(ROOT, 'packages')).filter((d) => existsSync(join(ROOT, 'packages', d, 'package.json'))).map((d) => [readJson(join(ROOT, 'packages', d, 'package.json')).name, d]))
const contentOf = (full, inPackage) => {
  if (inPackage && full.endsWith('package.json')) {
    const { version, dependencies, peerDependencies, devDependencies, ...rest } = readJson(full)
    return JSON.stringify(rest)
  }
  return readFileSync(full)
}
const trees = {}
function treeOf(top) {
  if (trees[top]) return trees[top]
  const inPackage = top.startsWith('packages')
  const hash = createHash('sha1')
  const sources = []
  const walk = (dir) => {
    for (const e of readdirSync(dir, { withFileTypes: true }).sort((x, y) => (x.name < y.name ? -1 : 1))) {
      if (SKIP.has(e.name) || (inPackage && e.name.endsWith('.md'))) continue
      const full = join(dir, e.name)
      if (e.isDirectory()) walk(full)
      else if (e.isFile()) { hash.update(full).update(contentOf(full, inPackage)); if (/\.(jsx?|mjs|css)$/.test(e.name)) sources.push(full) }
    }
  }
  walk(join(ROOT, top))
  return (trees[top] = { sha: hash.digest('hex'), sources })
}
const usedBy = (app) => {
  const tops = new Set([join('apps', app)])
  for (const top of tops) {
    const { dependencies, peerDependencies, devDependencies } = readJson(join(ROOT, top, 'package.json'))
    for (const name of Object.keys({ ...dependencies, ...peerDependencies, ...devDependencies })) if (PACKAGES[name]) tops.add(join('packages', PACKAGES[name]))
    if (!top.startsWith('apps')) continue
    for (const f of treeOf(top).sources) for (const m of readFileSync(f, 'utf8').matchAll(/\.\.\/(?:apps\/)?([\w-]+)\/(?:src|public)\//g)) if (existsSync(join(ROOT, 'apps', m[1], 'package.json'))) tops.add(join('apps', m[1]))
  }
  return [...tops].sort()
}
const stateOf = (app) => { Object.keys(trees).forEach((k) => delete trees[k]); return usedBy(app).map((top) => treeOf(top).sha).join(':') }
const today = new Date().toLocaleDateString('sv')
const everyLook = process.argv.includes('--every-look')
const LOOKS = everyLook ? STYLES.flatMap((style) => MODES.map((mode) => ({ style, mode }))) : [{ style: 'kolbox', mode: 'dark' }]
const passed = !process.argv.includes('--force') && !everyLook && existsSync(STAMP) ? readJson(STAMP) : {}
const asked = only.length ? apps.filter((a) => only.includes(a)) : apps
const states = Object.fromEntries(asked.map((a) => [a, stateOf(a)]))
const unchanged = process.argv.includes('--url') ? [] : asked.filter((a) => passed[a] && (passed[a].state === states[a] || passed[a].day === today))
const targets = asked.filter((a) => !unchanged.includes(a))
if (unchanged.length) console.log(`render: ${unchanged.join(', ')} unchanged, or already clean today: not measured again (--force measures them)`)
if (!targets.length && !process.argv.includes('--url')) { console.log('render: clean (nothing to measure)'); process.exit(0) }

function measure() {
  const vis = (e) => {
    const r = e.getBoundingClientRect()
    if (r.width < 2 || r.height < 2) return false
    const s = getComputedStyle(e)
    return s.visibility !== 'hidden' && s.display !== 'none' && Number(s.opacity) > 0.05 && !e.closest('[aria-hidden="true"],[inert]')
  }
  const shown = (e) => {
    let r = e.getBoundingClientRect()
    let box = { left: r.left, top: r.top, right: r.right, bottom: r.bottom }
    for (let p = e.parentElement; p && p !== document.documentElement; p = p.parentElement) {
      const s = getComputedStyle(p)
      if (s.overflowX === 'visible' && s.overflowY === 'visible') continue
      const c = p.getBoundingClientRect()
      box = { left: Math.max(box.left, c.left), top: Math.max(box.top, c.top), right: Math.min(box.right, c.right), bottom: Math.min(box.bottom, c.bottom) }
      if (box.right <= box.left || box.bottom <= box.top) return null
    }
    return box
  }
  const label = (e) => (e.getAttribute('aria-label') || e.textContent || e.getAttribute('placeholder') || e.className).trim().replace(/\s+/g, ' ').slice(0, 32)

  const CONTROL = '.kol-btn, .kol-control, .kol-seg, .kol-menu-btn'
  const controls = [...document.querySelectorAll(CONTROL)].filter((e) => vis(e) && !e.parentElement.closest(CONTROL))
  const boxes = controls.map((c) => ({ c, r: c.getBoundingClientRect() })).filter((x) => x.r.width > 2).sort((p, q) => p.r.left - q.r.left)
  const r1 = []
  let compared = 0
  const used = new Set()
  for (const start of boxes) {
    if (used.has(start)) continue
    const cy = start.r.top + start.r.height / 2
    const row = [start]
    let right = start.r.right
    for (const x of boxes) {
      if (x === start || used.has(x) || row.includes(x)) continue
      if (x.c.closest('[data-rail]') !== start.c.closest('[data-rail]')) continue
      if (Math.abs(x.r.top + x.r.height / 2 - cy) > 4) continue
      if (x.r.left - right > 32 || x.r.left < start.r.left) continue
      row.push(x); right = Math.max(right, x.r.right)
    }
    if (row.length < 2) continue
    row.forEach((x) => used.add(x))
    compared++
    const hs = row.map((x) => Math.round(x.r.height * 10) / 10)
    if (Math.max(...hs) - Math.min(...hs) > 1) r1.push(row.map((x, i) => `${label(x.c)}=${hs[i]}`).join(' · '))
  }

  const INTERACTIVE = 'button, a[href], input:not([type=hidden]), select, textarea, [role=button], [role=tab]'
  const r2 = []
  const seen = new Set()
  const modal = [...document.querySelectorAll('[role=dialog][aria-modal=true]')].pop()
  const cover = [...document.querySelectorAll('body *')].filter((e) => {
    const s = getComputedStyle(e)
    if (s.position !== 'fixed' || s.pointerEvents === 'none' || /^(transparent|rgba\(.*, 0\))$/.test(s.backgroundColor) || !vis(e)) return false
    const r = e.getBoundingClientRect()
    return r.left <= 0 && r.top <= 0 && r.right >= innerWidth && r.bottom >= innerHeight
  }).pop()
  const onTop = (e, r) => !cover || cover.contains(e) || e.contains(document.elementFromPoint((Math.max(r.left, 0) + Math.min(r.right, innerWidth)) / 2, (Math.max(r.top, 0) + Math.min(r.bottom, innerHeight)) / 2))
  const hits = [...(modal ?? document).querySelectorAll(INTERACTIVE)].filter((e) => {
    if (!vis(e)) return false
    const r = shown(e)
    return r && r.bottom > 0 && r.right > 0 && r.top < innerHeight && r.left < innerWidth && onTop(e, r)
  })
  for (let i = 0; i < hits.length; i++) {
    for (let j = i + 1; j < hits.length; j++) {
      const a = hits[i], b = hits[j]
      if (a.contains(b) || b.contains(a)) continue
      const ra = shown(a), rb = shown(b)
      const w = Math.min(ra.right, rb.right) - Math.max(ra.left, rb.left)
      const h = Math.min(ra.bottom, rb.bottom) - Math.max(ra.top, rb.top)
      if (w <= 0 || h <= 0 || w * h <= 16 || Math.min(w, h) < 1.5) continue
      const inside = (x, y) => x.left >= y.left - 0.5 && x.top >= y.top - 0.5 && x.right <= y.right + 0.5 && x.bottom <= y.bottom + 0.5
      if (inside(ra, rb) || inside(rb, ra)) continue
      const bar = (e) => e.closest('.kol-mobile-tabbar, .kol-phone-tabs, .kol-phone-nav-more')
      const under = bar(a) ? b : bar(b) ? a : null
      if (under) {
        let sc = under.parentElement
        while (sc && sc !== document.documentElement && !(/(auto|scroll)/.test(getComputedStyle(sc).overflowY) && sc.scrollHeight > sc.clientHeight)) sc = sc.parentElement
        const room = !sc || sc === document.documentElement
          ? document.documentElement.scrollHeight - innerHeight - scrollY
          : sc.scrollHeight - sc.clientHeight - sc.scrollTop
        if (room >= h) continue
      }
      const top = document.elementFromPoint(Math.max(ra.left, rb.left) + w / 2, Math.max(ra.top, rb.top) + h / 2)
      if (!top || !(a.contains(top) || b.contains(top) || top === a || top === b)) continue
      const key = [label(a), label(b)].sort().join('|')
      if (seen.has(key)) continue
      seen.add(key)
      r2.push(`"${label(a)}" and "${label(b)}" overlap by ${Math.round(w)}×${Math.round(h)}px`)
    }
  }

  const r3 = []
  for (const eyebrow of document.querySelectorAll('.kol-eyebrow')) {
    const section = eyebrow.parentElement
    const triggers = [...section.querySelectorAll('.kol-dd-trigger')].filter(vis)
    if (triggers.length < 2) continue
    const paints = triggers.map((t) => { const s = getComputedStyle(t); return `${s.backgroundColor}/${s.color}` })
    if (new Set(paints).size > 1) {
      const odd = triggers.filter((_, i) => paints.filter((p) => p === paints[i]).length === 1)
      r3.push(`${eyebrow.textContent.trim()}: ${odd.map(label).join(', ')} paints differently from its siblings`)
    }
  }
  return { r1, r2, r3, compared }
}


function paint({ tokens, skip, monoIn, faceSkip }) {
  const html = document.documentElement
  const rootMode = html.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'
  const cv = document.createElement('canvas').getContext('2d', { willReadFrequently: true })
  const rgba = (str) => {
    let m = str.match(/^rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\)$/)
    if (m) return [+m[1], +m[2], +m[3], m[4] == null ? 1 : +m[4]]
    m = str.match(/^color\(srgb ([\d.e-]+) ([\d.e-]+) ([\d.e-]+)(?: \/ ([\d.e-]+))?\)$/)
    if (m) return [m[1] * 255, m[2] * 255, m[3] * 255, m[4] == null ? 1 : +m[4]]
    const a = Number(str.match(/\/\s*([\d.]+%?)\)$/)?.[1]?.replace(/%$/, 'e-2') ?? 1)
    cv.clearRect(0, 0, 1, 1)
    cv.fillStyle = '#000'
    cv.fillStyle = str.replace(/\s*\/\s*[\d.]+%?\)$/, ')')
    cv.fillRect(0, 0, 1, 1)
    const d = cv.getImageData(0, 0, 1, 1).data
    return [d[0], d[1], d[2], a]
  }
  const SENTINEL = 'rgb(1, 2, 3)'
  const sets = {}
  for (const mode of ['light', 'dark']) {
    const box = document.createElement('div')
    box.setAttribute('data-theme', mode)
    box.className = mode
    box.style.cssText = `position:absolute;left:-9999px;top:0;color:${SENTINEL}`
    const probes = tokens.map((t) => {
      const p = document.createElement('i')
      p.style.color = `var(${t})`
      box.appendChild(p)
      return p
    })
    html.appendChild(box)
    const values = []
    for (const p of probes) {
      const c = getComputedStyle(p).color
      if (c !== SENTINEL) values.push(rgba(c))
    }
    box.remove()
    sets[mode] = values
  }
  const near = (a, b) => Math.abs(a[0] - b[0]) <= 2 && Math.abs(a[1] - b[1]) <= 2 && Math.abs(a[2] - b[2]) <= 2
  const onSystem = (c, mode) => sets[mode].some((t) => near(c, t))
  const modeOf = (e) => {
    for (let p = e; p && p !== html; p = p.parentElement) {
      const a = p.getAttribute('data-theme')
      if (a === 'light' || a === 'dark') return a
      if (p.classList.contains('dark')) return 'dark'
      if (p.classList.contains('light')) return 'light'
    }
    return rootMode
  }
  const vis = (e) => {
    const r = e.getBoundingClientRect()
    if (r.width < 1 || r.height < 1 || r.bottom < 0 || r.top > innerHeight * 3) return false
    const s = getComputedStyle(e)
    return s.visibility !== 'hidden' && s.display !== 'none' && Number(s.opacity) > 0.05 && !e.closest('[aria-hidden="true"],[inert]')
  }
  const name = (e) => {
    const cls = typeof e.className === 'string' ? e.className.trim().split(/\s+/).filter((c) => c && !/[:[\]/]/.test(c)).slice(0, 2).map((c) => '.' + c).join('') : ''
    const text = [...e.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join('').trim().replace(/\s+/g, ' ').slice(0, 24)
    return `<${e.tagName.toLowerCase()}${cls}>${text ? ` "${text}"` : ''}`
  }
  const SKIP = skip.join(', ')
  const first = (fam) => fam.split(',')[0].trim().replace(/^['"]|['"]$/g, '')
  const rootStyle = getComputedStyle(html)
  const mono = first(rootStyle.getPropertyValue('--kol-font-family-mono'))
  const allowedFaces = new Set(tokens
    .filter((t) => (t.startsWith('--kol-font-family-') && t !== '--kol-font-family-mono') || /^--kol-(ctl|ui-[a-z]+|type-[a-z]+)-font$/.test(t))
    .map((t) => first(rootStyle.getPropertyValue(t)).toLowerCase())
    .filter((f) => f && !f.startsWith('var(')))

  const r4 = new Map()
  const r5 = new Map()
  for (const e of document.body.querySelectorAll('*')) {
    if (e.closest(SKIP) || !vis(e)) continue
    const s = getComputedStyle(e)
    const hasText = [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())
    if (hasText && !e.matches(faceSkip)) {
      const face = first(s.fontFamily)
      const ok = allowedFaces.has(face.toLowerCase()) || (face === mono && e.closest(monoIn))
      if (!ok) { const k = `${face}|${name(e)}`; if (!r4.has(k)) r4.set(k, `${name(e)} is set in "${face}"`) }
    }
    const mode = modeOf(e)
    const check = (prop, value) => {
      const c = rgba(value)
      if (c[3] < 0.01 || onSystem(c, mode)) return
      const k = `${prop}|${value}|${name(e)}`
      if (!r5.has(k)) r5.set(k, `${name(e)} ${prop} ${value} is no ${mode} token`)
    }
    check('background', s.backgroundColor)
    if (hasText) check('text', s.color)
    for (const side of ['Top', 'Right', 'Bottom', 'Left']) {
      if (parseFloat(s[`border${side}Width`]) > 0 && !/none|hidden/.test(s[`border${side}Style`])) check('border', s[`border${side}Color`])
    }
  }
  return { r4: [...r4.values()], r5: [...r5.values()] }
}

function screen({ kind, switcher, without = [] }) {
  const out = []
  const one = (sel, what, within = document) => { if (!within.querySelector(sel)) out.push(`no ${what} (${sel})`) }
  const none = (sel, what) => { if (document.querySelector(sel)) out.push(`${what} (${sel}) on a ${kind} screen`) }
  const region = (key, sel, what, within = document) => (without.includes(key) ? none(sel, what) : one(sel, what, within))
  const outsideModal = (e) => !e.closest('[role=dialog]')
  if (switcher) one('nav[data-rail-switcher]', "the frame's switcher")
  if (kind === 'home' || kind === 'article') {
    one('[data-browser]', "fxr Home's browser")
    const b = document.querySelector('[data-browser]')
    if (b) {
      one('aside[data-rail=left]', "the browser's left Rail", b)
      one('[data-browser-top-bar]', "the browser's top bar", b)
      if (kind === 'home') region('listing', '[data-file-box]', "Home's listing", b)
      else one('aside[data-rail=right]', "the article's right Rail")
    }
    none('[data-shell]', "an editor's shell")
  } else if (kind === 'editor') {
    one('[data-shell]', "fxr Editor's shell")
    one('main[data-canvas]', "the Editor's canvas")
    region('left', 'aside[data-rail=left]', "the Editor's left Rail")
    region('right', 'aside[data-rail=right]', "the Editor's right Rail")
    const right = document.querySelector('aside[data-rail=right]')
    if (right) one('[data-rail-top]', 'the rail top', right)
    region('dock', '[data-kol-dock]', 'the floating dock')
  } else if (kind === 'page') {
    if ([...document.querySelectorAll('aside[data-rail]')].some(outsideModal)) out.push('a Rail on a page (fxr pages are content, no Rail)')
    none('[data-browser]', "a Home's browser")
  }
  const lines = (e) => {
    const s = getComputedStyle(e)
    const lh = s.lineHeight === 'normal' ? parseFloat(s.fontSize) * 1.2 : parseFloat(s.lineHeight)
    return Math.round(e.getBoundingClientRect().height / lh)
  }
  const said = (e) => [...e.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join('').trim()
  for (const body of document.querySelectorAll('aside[data-rail] [data-rail-body]')) {
    const side = body.closest('aside').getAttribute('data-rail')
    for (const e of body.querySelectorAll('*')) {
      const text = said(e)
      if (!text || e.closest('button, a, input, textarea, [role=button], [role=tab], .cm-editor, [data-rail-head]')) continue
      const r = e.getBoundingClientRect()
      if (r.width < 2 || r.height < 2) continue
      const n = lines(e)
      if (n > 2) out.push(`${side} Rail: a text block of ${n} lines ("${text.slice(0, 32)}")`)
      if (kind === 'editor' && side === 'right' && !e.closest('[data-rail-section]')) out.push(`right Rail: text outside a window ("${text.slice(0, 32)}")`)
    }
  }
  return [...new Set(out)]
}

async function waitFor(url, ms = 30000) {
  const end = Date.now() + ms
  while (Date.now() < end) {
    try { if ((await fetch(url)).ok) return true } catch {   }
    await new Promise((r) => setTimeout(r, 300))
  }
  return false
}

const taken = new Set()
const freePort = async () => {
  for (let port = FIRST_PORT; ; port++) {
    if (taken.has(port)) continue
    const free = await new Promise((done) => {
      const s = createServer().once('error', () => done(false)).once('listening', () => s.close(() => done(true)))
      s.listen(port, '127.0.0.1')
    })
    if (free) { taken.add(port); return port }
  }
}

const browser = await chromium.launch().catch(() => chromium.launch({ channel: 'chrome' }))

const arg = (name) => { const i = process.argv.indexOf(name); return i > 0 ? process.argv[i + 1] : null }
if (arg('--url')) {
  const kind = arg('--screen') ?? 'page'
  let bad = 0
  for (const mode of MODES) {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: mode })
    await setStyle(ctx, { style: 'kolbox', mode })
    const page = await ctx.newPage()
    await page.goto(arg('--url'), { waitUntil: 'networkidle' })
    await page.waitForTimeout(1500)
    const found = await page.evaluate(screen, { kind, switcher: process.argv.includes('--switcher') })
    bad += found.length
    console.log(`R6 ${kind} ${mode}: ${found.length ? found.join('; ') : 'clean'}`)
    await ctx.close()
  }
  await browser.close()
  process.exit(bad ? 1 : 0)
}

const failures = []
const allowed = []
const failed = new Set()
const push = (app, view, line) => {
  const a = ALLOWED.find((x) => (!x.app || x.app === app) && (!x.vp || x.vp === view.vp) && (!x.style || x.style === view.style) && x.match.test(line))
  if (!a) failed.add(app)
  ;(a ? allowed : failures).push(a ? `${line}, ${a.why}` : line)
}
let checked = 0
let rowsCompared = 0
const perView = {}

const servers = new Set()
const stop = (server) => { if (servers.delete(server)) try { process.kill(-server.pid, 'SIGTERM') } catch {   } }
for (const signal of ['SIGINT', 'SIGTERM', 'SIGHUP']) process.once(signal, () => { servers.forEach(stop); process.exit(1) })

const holdStill = (ws) => {
  const server = ws.connectToServer()
  server.onMessage((m) => { if (!/"type":"update"|"triggeredBy"/.test(m)) ws.send(m) })
}

async function runApp(app) {
  const port = await freePort()
  const { name } = JSON.parse(readFileSync(join(ROOT, 'apps', app, 'package.json'), 'utf8'))
  const server = spawn('pnpm', ['--filter', name, 'exec', 'vite', '--port', String(port), '--strictPort', '--host', '127.0.0.1'], { cwd: ROOT, detached: true, stdio: 'ignore' })
  servers.add(server)
  try {
    const base = `http://127.0.0.1:${port}/`
    if (!(await waitFor(base))) { failed.add(app); failures.push(`${app}: server did not start`); return }
    for (const { style, mode } of LOOKS) for (const vp of VIEWPORTS) {
      const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, isMobile: vp.isMobile, hasTouch: vp.hasTouch, colorScheme: mode })
      await setStyle(ctx, { style, mode })
      await ctx.routeWebSocket(/./, holdStill)
      const page = await ctx.newPage()
      let errs = []
      page.on('pageerror', (e) => errs.push(e.message.split('\n')[0]))
      for (const entry of ROUTES[app] ?? ['']) {
        const { path: route, press, styles, screen: kind, switcher, without } = typeof entry === 'string' ? { path: entry } : entry
        if (styles && !styles.includes(style)) continue
        errs = []
        await page.goto(base + route, { waitUntil: 'networkidle' })
        await page.waitForTimeout(400)
        if (press) {
          const roles = ['button', 'tab'].map((role) => page.getByRole(role, { name: press, exact: true }))
          const counts = await Promise.all(roles.map((r) => r.count()))
          const target = counts[0] ? roles[0].first() : counts[1] ? roles[1].first() : page.getByText(press, { exact: true }).first()
          await target.click({ timeout: 10000 }).catch((e) => errs.push(`press "${press}": ${e.message.split('\n')[0]}`))
          await page.waitForTimeout(700)
        }
        const where = `${app}${route ? ` ${route}` : ''}${press ? ` › ${press}` : ''} @${vp.name} ${style} ${mode}`
        const view = { vp: vp.name, style, mode }
        const key = `${style} ${mode}`
        perView[key] ??= { views: 0, r0: 0, r1: 0, r2: 0, r3: 0, r4: 0, r5: 0, r6: 0, style: 0 }
        perView[key].views++
        checked++
        try { await proveStyle(page, { style, mode }, where) } catch (e) {
          perView[key].style++
          push(app, view, `${where}  STYLE: ${e.message.slice(where.length + 2)}`)
          continue
        }
        const { r1, r2, r3, compared } = await page.evaluate(measure)
        const { r4, r5 } = vp.paint ? await page.evaluate(paint, { tokens: TOKENS, skip: PAINT_SKIP.map(([sel]) => sel), monoIn: MONO.map(([sel]) => sel).join(', '), faceSkip: FACE_SKIP.map(([sel]) => sel).join(', ') }) : { r4: [], r5: [] }
        rowsCompared += compared
        const tally = (rule, list, label) => { perView[key][rule] += list.length; for (const m of list) push(app, view, `${where}  ${label}: ${m}`) }
        tally('r1', r1, 'R1 row height')
        tally('r2', r2, 'R2 overlap')
        tally('r3', r3, 'R3 tone')
        tally('r4', r4, 'R4 face')
        tally('r5', r5, 'R5 paint')
        if (kind && vp.paint) tally('r6', await page.evaluate(screen, { kind, switcher, without }), `R6 ${kind}`)
        tally('r0', errs, 'R0 page error')
      }
      await ctx.close()
    }
  } finally {
    stop(server)
  }
}

try {
  let next = 0
  await Promise.all(Array.from({ length: Math.min(2, targets.length) }, async () => {
    while (next < targets.length) {
      const app = targets[next++]
      try { await runApp(app) } catch (e) { failed.add(app); failures.push(`${app}: ${e.message.split('\n')[0]}`) }
    }
  }))
} finally {
  servers.forEach(stop)
  await browser.close()
}
for (const [key, t] of Object.entries(perView).sort()) {
  console.log(`render ${key}: ${t.views} views  STYLE ${t.style}  R0 ${t.r0}  R1 ${t.r1}  R2 ${t.r2}  R3 ${t.r3}  R4 ${t.r4}  R5 ${t.r5}  R6 ${t.r6}`)
}
if (allowed.length) console.log(`render: ${allowed.length} allowed (see ALLOWED in this script)${process.env.RENDER_SHOW_ALLOWED ? "\n  " + allowed.join("\n  ") : ""}`)

const kept = existsSync(STAMP) ? JSON.parse(readFileSync(STAMP, 'utf8')) : {}
for (const app of targets) if (!failed.has(app) && stateOf(app) === states[app]) kept[app] = { state: states[app], day: today }
mkdirSync(dirname(STAMP), { recursive: true })
writeFileSync(STAMP, JSON.stringify(kept))

if (failures.length) {
  console.error(`render: ${failures.length} violation(s) over ${checked} page views, ${rowsCompared} control rows\n`)
  for (const f of failures.sort()) console.error('  ' + f)
  process.exit(1)
}
console.log(`render: clean (${checked} page views, ${targets.length} apps, ${rowsCompared} control rows measured)`)
