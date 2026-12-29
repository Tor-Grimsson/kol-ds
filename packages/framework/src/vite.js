/**
 * Vite plugins for KOL apps: Node-side, no React (import from `@kolkrabbi/kol-framework/vite` in vite.config).
 *
 * devFavicon: THE DEV TAB IS TELLABLE AT A GLANCE (2026-10-17, user: "I need to be able to tell which tabs
 * are localhost dev and which are production"). On the dev server the favicon becomes a solid tile with the
 * app's letters; a build never sees it (`apply: 'serve'`). It REPLACES the page's icon link: fxr appended a
 * second one and browsers pick their own (Firefox kept prod's), mirror swapped it at runtime after load.
 * Each app picks its letters and ground once: the table lives in 16-app-anatomy.md § Dev favicon.
 *
 * @param {Object} [opts]
 * @param {string} [opts.label='K']   ONE letter (user 2026-10-18: *"dev favicon should only use letter like M for monitor"*),
 *                                     a longer label is cut to its first letter
 * @param {string} [opts.ground='#7C5CFF']  the tile's colour: unique per app
 * @param {string} [opts.ink='#FFFFFF']
 */
export function devFavicon({ label = 'K', ground = '#7C5CFF', ink = '#FFFFFF' } = {}) {
  const text = String(label).slice(0, 1).toUpperCase()
  const size = 28
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="6" fill="${ground}"/>`
    + `<text x="16" y="${(16 + size * 0.36).toFixed(1)}" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="${size}"`
    + ` fill="${ink}">${text}</text></svg>`
  const link = `<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,${encodeURIComponent(svg)}">`
  return {
    name: 'kol-dev-favicon',
    apply: 'serve',
    transformIndexHtml(html) {
      return /<link rel="icon"[^>]*>/.test(html) ? html.replace(/<link rel="icon"[^>]*>/, link) : html.replace('</head>', `${link}</head>`)
    },
  }
}

/**
 * loaderApp: THE APP LOADER, OWNED ONCE (AppLoader, kol-monitor 2026-10-17, user: *"shouldnt that loader just be
 * owned in DS and consumed by the fxr monitor and mirror? with custom graphic input as prop?"*). The app's mark
 * centred on the theme's ground, pulsing while the bundle downloads. It has to be static HTML in `index.html`,
 * a React component would only appear after the wait it covers, so this plugin writes it there: fxr's loader,
 * once, with the graphic as an option. Call `hideLoaderApp()` (kol-framework) after the first commit: it holds the loader 600 ms from navigation start (`minMs`).
 *
 * Ground and ink follow the stored `data-theme`, else the system (run `THEME_BOOT_SCRIPT` before it, as every
 * KOL app does). The ground is the page's own colour in every Style, from the kol-theme the app has installed; one
 * without those tokens keeps `#FAFAFA` and `#121215`. Reduced motion: no pulse, no fade.
 *
 * @param {Object} opts
 * @param {string} opts.graphic   an SVG: the markup itself, or a path (relative to the app root) to an .svg file;
 *                                draw it in `currentColor` so it takes the ground's ink
 * @param {number} [opts.size=64] the mark's edge in px
 * @param {boolean|string|string[]} [opts.intro] THE LOADER IS THE LINE (LoaderAppIntro, kol-fxr 2026-11-01): on these
 *                                paths (`true` = `/`) with motion allowed, a pre-paint script stamps `kol-intro` on <html>
 *                                and the loader shows its ground only: a stage that claims the intro (GrowthLineStage
 *                                `intro`) draws over it and hides it on its first frame; unclaimed, `hideLoaderApp()`
 *                                lets it go after 600 ms. Off (default), the HTML is byte-identical to the plain loader
 */
export function loaderApp({ graphic, size = 64, intro } = {}) {
  let root = process.cwd()
  const paths = intro === true ? ['/'] : intro ? [].concat(intro) : null
  const stamp = paths
    ? `<script>try{if(${JSON.stringify(paths)}.includes(location.pathname)&&!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('kol-intro')}catch(e){}</script>`
    : ''
  const css = (ground) => `#kol-loader-app{position:fixed;inset:0;z-index:2147483647;display:grid;place-items:center;background:${ground('#FAFAFA')};color:#0E0E11;transition:opacity 240ms ease}`
    + `@media (prefers-color-scheme: dark){:root:not([data-theme="light"]) #kol-loader-app{background:${ground('#121215')};color:#FFFFFF}}`
    + `:root[data-theme="dark"] #kol-loader-app{background:${ground('#121215')};color:#FFFFFF}`
    + `#kol-loader-app svg{width:${size}px;height:${size}px;animation:kol-loader-app-pulse 1.6s ease-in-out infinite}`
    + `#kol-loader-app.is-done{opacity:0;pointer-events:none}`
    + `@keyframes kol-loader-app-pulse{50%{opacity:.35}}`
    + `@media (prefers-reduced-motion: reduce){#kol-loader-app svg{animation:none}#kol-loader-app{transition:none}}`
    + (paths ? `.kol-intro #kol-loader-app svg{display:none}` : '')
  return {
    name: 'kol-loader-app',
    configResolved(config) { root = config.root },
    async transformIndexHtml(html) {
      let svg = String(graphic ?? '').trim()
      if (svg && !svg.startsWith('<')) {
        const { readFile } = await import('node:fs/promises')
        const { resolve } = await import('node:path')
        svg = (await readFile(resolve(root, svg), 'utf8')).trim()
      }
      svg = svg.replace(/<\?xml[^>]*>/, '').replace(/<!--[\s\S]*?-->/g, '')
      const colours = await pageColours(root).catch(() => null)
      const style = colours ? grounds(colours) + css((old) => `var(--kol-surface-primary,var(--kol-loader-ground,${old}))`) : css((old) => old)
      return html
        .replace('</head>', `${stamp}<style id="kol-loader-app-css">${style}</style></head>`)
        .replace(/<body([^>]*)>/, `<body$1><div id="kol-loader-app" aria-hidden="true">${svg}</div>`)
    },
  }
}

const THEME = '@kolkrabbi/kol-theme'
const COLOUR_FILES = ['kol-color-bases.css', 'kol-base-tokens.css', 'kol-color.css']

/** The page's colour out of kol-theme's own files, `{ classic: [light, dark], kolbox: […], folio: […] }`. */
export async function pageColours(root) {
  const { createRequire } = await import('node:module')
  const { readFile } = await import('node:fs/promises')
  const { join } = await import('node:path')
  const from = createRequire(join(root, 'package.json'))
  const css = (await Promise.all(COLOUR_FILES.map((f) => readFile(from.resolve(`${THEME}/${f}`), 'utf8')))).join('\n').replace(/\/\*[\s\S]*?\*\//g, '')
  const base = Object.fromEntries([...css.matchAll(/(--kol-base-[\w-]+):\s*(#[0-9a-f]{6})\b/gi)].map((m) => [m[1], m[2].toLowerCase()]))
  const colours = {}
  for (const [, selector, body] of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const token = body.match(/--kol-surface-primary:\s*var\((--kol-base-[\w-]+)\)/)?.[1]
    const mode = selector.includes('[data-theme="dark"]') ? 1 : selector.includes('[data-theme="light"]') ? 0 : -1
    if (!token || mode < 0) continue
    const set = selector.match(/data-theme-colors="(\w+)"/)?.[1] ?? 'classic'
    ;(colours[set] ??= [])[mode] = base[token]
  }
  for (const set of ['classic', 'kolbox']) {
    if (!colours[set]?.[0] || !colours[set]?.[1]) throw new Error(`headApp: ${THEME} gives no ${set} page colour in light and dark`)
  }
  return colours
}

/** `--kol-loader-ground`, the page's colour per Style and mode, for the loader before the app's stylesheet is in. */
const grounds = (colours) => Object.entries(colours).map(([set, [light, dark]]) => {
  const style = set === 'kolbox' ? ':is([data-theme-variant="kolbox"],:not([data-theme-variant]))' : `[data-theme-variant="${set}"]`
  const at = `:root:is([data-theme-colors="${set}"],:not([data-theme-colors])${style})`
  return `${at}{--kol-loader-ground:${light}}@media (prefers-color-scheme: dark){${at}:not([data-theme="light"]){--kol-loader-ground:${dark}}}${at}[data-theme="dark"]{--kol-loader-ground:${dark}}`
}).join('')

/**
 * headApp: THE APP'S HEAD, OWNED ONCE (his P97, 2026-12-29: every app typed its own lines and no page had their
 * colour). Writes the screen fit, the colour of the status bar in light and dark, the Apple lines, the touch icon and
 * the manifest with its colours. The colour is the page's, read from the kol-theme the app has installed, and a script
 * in the head keeps it the page's when the mode, the Style or the colours change.
 *
 * The status bar is `default`: solid, in the page's colour, so the safe area at the top is 0 in the installed app.
 * An icon added while the app had a see-through status bar keeps it, and iOS then gives the page a screen one status
 * bar short, so everything at the foot stands too high. `<html>` at `100vh` in the installed app gets the whole screen.
 * `<html>` is painted with the page's colour, and a page of another colour paints its own `body` or `html`. The app's
 * own `index.html` types none of these lines.
 *
 * @param {Object} opts
 * @param {string} opts.name             the app's name
 * @param {string} opts.icon             the folder its icons are served from, kol-identity's set by its own file names;
 *                                       the manifest lists those that are there
 * @param {string} [opts.shortName=name] the name under the icon
 * @param {string} [opts.viewport]       more for the viewport line, as fxr's `maximum-scale=1`
 * @param {boolean} [opts.credentials]   the manifest is behind a sign-in
 * @param {Object} [opts.manifest]       more for the manifest, as `description`
 */
export function headApp({ name, icon, shortName = name, viewport, credentials = false, manifest = {} } = {}) {
  if (!name || !icon) throw new Error('headApp: an app hands in its name and its icon')
  const at = icon.replace(/\/$/, '')
  const text = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
  let root = process.cwd()
  let base = '/'
  let folder = null
  let html = ''
  const first = (colours) => {
    const tag = html.match(/<html\b[^>]*>/)?.[0] ?? ''
    const word = (attr) => tag.match(new RegExp(`\\b${attr}="(\\w+)"`))?.[1]
    return { pair: colours[word('data-theme-colors') ?? word('data-theme-variant') ?? 'kolbox'] ?? colours.kolbox, light: (word('data-theme') ?? word('data-theme-default')) === 'light' }
  }
  const file = async () => {
    const { readFile } = await import('node:fs/promises')
    const { join } = await import('node:path')
    html ||= await readFile(join(root, 'index.html'), 'utf8')
    const { existsSync } = await import('node:fs')
    const { pair, light } = first(await pageColours(root))
    const there = (src) => !folder || !existsSync(folder) || existsSync(join(folder, src))
    const png = (src, size, purpose) => ({ src: `${at}/${src}`, sizes: `${size}x${size}`, type: 'image/png', purpose })
    return JSON.stringify({
      name, short_name: shortName, id: base, start_url: base, scope: base, display: 'standalone', ...manifest,
      background_color: pair[light ? 0 : 1], theme_color: pair[light ? 0 : 1],
      icons: [png('icon-192.png', 192, 'any'), png('icon-512.png', 512, 'any'), png('icon-512-maskable.png', 512, 'maskable'), png('apple-touch-icon-dark.png', 180, 'any')]
        .filter((i) => there(i.src.slice(at.length + 1))),
    }, null, 2)
  }
  return {
    name: 'kol-head-app',
    configResolved(config) { root = config.root; base = config.base; folder = config.publicDir ? `${config.publicDir}${at}` : null },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url?.split('?')[0] !== `${base}manifest.webmanifest`) return next()
        file().then((json) => { res.setHeader('content-type', 'application/manifest+json'); res.end(json) }, next)
      })
    },
    async generateBundle() { this.emitFile({ type: 'asset', fileName: 'manifest.webmanifest', source: await file() }) },
    async transformIndexHtml(page) {
      html = page
      const colours = await pageColours(root)
      const { pair } = first(colours)
      const follow = `(function(){var c=${JSON.stringify(colours)},h=document.documentElement,q=matchMedia('(prefers-color-scheme: dark)'),g;`
        + `function solid(e){var b=e&&getComputedStyle(e).backgroundColor;return b&&b!=='transparent'&&!/^rgba\\(.*, 0\\)$|\\/ 0\\)$/.test(b)?b:null}`
        + `function paint(){var t=h.dataset.theme,s=(c[h.dataset.themeColors||h.dataset.themeVariant||'kolbox']||c.kolbox)[(t?t==='dark':q.matches)?1:0],b=solid(document.body)||solid(h);`
        + `if(b){g=g||document.createElement('canvas').getContext('2d',{willReadFrequently:true});g.fillStyle=b;g.fillRect(0,0,1,1);s='#'+[].slice.call(g.getImageData(0,0,1,1).data,0,3).map(function(n){return n.toString(16).padStart(2,'0')}).join('')}`
        + `document.querySelectorAll('meta[name="theme-color"]').forEach(function(m){m.content=s});document.querySelector('meta[name="color-scheme"]').content=t||'light dark'}`
        + `paint();new MutationObserver(paint).observe(h,{attributes:true,attributeFilter:['class','style','data-theme','data-theme-variant','data-theme-colors']});q.addEventListener('change',paint);addEventListener('load',paint)})()`
      const lines = [
        `<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover${viewport ? `, ${text(viewport)}` : ''}" />`,
        `<meta name="color-scheme" content="light dark" />`,
        `<meta name="theme-color" media="(prefers-color-scheme: light)" content="${pair[0]}" />`,
        `<meta name="theme-color" media="(prefers-color-scheme: dark)" content="${pair[1]}" />`,
        `<meta name="mobile-web-app-capable" content="yes" />`,
        `<meta name="apple-mobile-web-app-capable" content="yes" />`,
        `<meta name="apple-mobile-web-app-title" content="${text(shortName)}" />`,
        `<meta name="apple-mobile-web-app-status-bar-style" content="default" />`,
        `<link rel="apple-touch-icon" href="${text(at)}/apple-touch-icon-dark.png" />`,
        `<link rel="manifest" href="${base}manifest.webmanifest"${credentials ? ' crossorigin="use-credentials"' : ''} />`,
        `<style>:where(html){background:var(--kol-surface-primary)}@media (display-mode:standalone){:root{height:100vh}}</style>`,
        `<script>${follow}</script>`,
      ]
      return page.replace('</head>', () => `  ${lines.join('\n    ')}\n  </head>`)
    },
  }
}
