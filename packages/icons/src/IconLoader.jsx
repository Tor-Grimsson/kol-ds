/**
 * IconLoader: Draws a KOL icon by its name.
 *
 * @param {string}            name                 the icon
 * @param {number|string}     [size=16]            its width and height
 * @param {'outline'|'solid'} [variant='outline']  lined, or filled when the icon has a filled one
 * @param {'large'}           [scale]              a larger drawing in the same size, when the icon has one: play and pause
 * @param {ReactNode}         [children]           your own SVG paths in place of a KOL icon
 * @param {string}            [className]          extra classes
 */
import { useEffect, useMemo, useState } from 'react'
import { setOf } from './iconNames.js'
import ALIASES from './aliases.json'

const SETS = {
  interface: () => import('./sets/interface.js'),
  editor: () => import('./sets/editor.js'),
  signal: () => import('./sets/signal.js'),
  external: () => import('./sets/external.js'),
}
const LOADED = {}
const PENDING = {}
const subscribers = new Set()

const loadSet = (set) => {
  if (!set || !SETS[set]) return Promise.resolve(null)
  if (LOADED[set]) return Promise.resolve(LOADED[set])
  if (!PENDING[set]) {
    PENDING[set] = SETS[set]().then((mod) => {
      LOADED[set] = mod.default
      subscribers.forEach((fn) => fn())
      return mod.default
    }, (err) => {
      delete PENDING[set]
      console.error(`kol-icons: the "${set}" icon set did not load`, err)
      return null
    })
  }
  return PENDING[set]
}

const useIconsReady = (name) => {
  const set = setOf(name)
  const [ready, setReady] = useState(() => !set || !!LOADED[set])
  useEffect(() => {
    if (!set || LOADED[set]) { setReady(true); return undefined }
    setReady(false)
    const cb = () => { if (LOADED[set]) setReady(true) }
    subscribers.add(cb)
    let tries = 0, timer
    const go = () => loadSet(set).then((m) => { if (!m && ++tries < 3) timer = setTimeout(go, 1000) })
    go()
    return () => { subscribers.delete(cb); clearTimeout(timer) }
  }, [set])
  return ready
}

const CUSTOM = Object.create(null)

/**
 * Register a consumer's own SVGs with <IconLoader>. Call once at app boot with a Vite
 * glob of your icon folder: `import.meta.glob` is a compile-time, path-relative
 * macro, so it must run in YOUR source, not in this package:
 *
 *   import { registerIcons } from '@kolkrabbi/kol-icons'
 *   registerIcons(import.meta.glob('./icons/**\/*.svg',
 *     { eager: true, query: '?raw', import: 'default' }))
 *
 * Keys are the filename (basename, no extension). SVGs should use `currentColor`.
 */
export const registerIcons = (globMap) => {
  for (const [path, svg] of Object.entries(globMap || {})) {
    const name = (path.split('/').pop() || '').replace('.svg', '')
    if (name && typeof svg === 'string') CUSTOM[name] = svg
  }
}

export const RENAMED_ICONS = { 'home-nav': 'home', 'home-nav-solid': 'home-solid', 'file-nav': 'file', 'file-nav-solid': 'file-solid', 'folder-nav': 'folder', 'folder-nav-solid': 'folder-solid', preview: 'play-large', 'preview-solid': 'play-large-solid', 'preview-pause': 'pause-large', 'preview-pause-solid': 'pause-large-solid', overlap: 'transparency', customize: 'settings-sliders', rack: 'columns', 'flask-round': 'lab-flask', 'flask-conical': 'lab-conical', beaker: 'lab-beaker', 'cube-dashed-02': 'cube-dashed', 'select-frame-02': 'select-frame', 'kanban-02': 'kanban', 'calendar-02': 'calendar', 'direction-opposite': 'swap', 'nav-rack': 'columns', 'lines-three': 'hamburger', 'tr-right': 'play', 'tr-pause': 'pause', 'tr-inf': 'loop', 'tr-carets': 'reverse', 'tr-skip': 'skip-start', 'tr-rew': 'rewind', 'tr-fwd': 'fast-forward', 'skip-back-bold': 'step-back', 'skip-forward-bold': 'step-forward' }

export { ALIASES }
const nameOf = (name) => RENAMED_ICONS[name] ?? ALIASES[name] ?? name

const overridden = new Set()
const resolveIcon = (name) => {
  const n = nameOf(name)
  const set = setOf(n)
  if (set) {
    if (CUSTOM[name] && import.meta.env?.DEV && !overridden.has(name)) {
      overridden.add(name)
      console.warn(`kol-icons: "${name}" is a DS glyph, so the registered one is ignored (a registration never overrides a shipped name, 2026-10-24). Register it under another name if it is a different drawing.`)
    }
    return LOADED[set]?.[n]
  }
  return CUSTOM[name]
}

const normalizeSize = (value) => {
  if (typeof value === 'number') {
    return `${value}px`
  }
  if (typeof value === 'string') {
    return value
  }
  return '16px'
}

const applySizeToMarkup = (markup, sizeValue) => {
  return markup.replace(/<svg\b[^>]*>/i, (tag) => {
    let t = tag
    t = /(?<![-\w])width="/i.test(t)
      ? t.replace(/(?<![-\w])width="[^"]*"/i, `width="${sizeValue}"`)
      : t.replace('<svg', `<svg width="${sizeValue}"`)
    t = /(?<![-\w])height="/i.test(t)
      ? t.replace(/(?<![-\w])height="[^"]*"/i, `height="${sizeValue}"`)
      : t.replace('<svg', `<svg height="${sizeValue}"`)
    return t
  })
}

const withScale = (name, scale) => {
  if (scale !== 'large' || !name) return name
  const base = nameOf(name)
  const large = base.endsWith('-solid') ? `${base.slice(0, -6)}-large-solid` : `${base}-large`
  return setOf(large) ? large : name
}

const withVariant = (name, variant) => {
  if (variant !== 'solid' || !name || name.endsWith('-solid')) return name
  const solid = `${nameOf(name)}-solid`
  return setOf(nameOf(solid)) || CUSTOM[solid] ? solid : name
}

const IconLoader = ({
  name: baseName,
  variant = 'outline',
  scale,
  size = 16,
  className = '',
  style = {},
  children
}) => {
  const name = withVariant(withScale(baseName, scale), variant)
  const ready = useIconsReady(nameOf(name))
  const dimension = normalizeSize(size)
  const svgMarkup = children ? null : resolveIcon(name)
  const html = useMemo(() => svgMarkup && { __html: applySizeToMarkup(svgMarkup, /^\d+(\.\d+)?(px)?$/.test(dimension) ? dimension : '100%') }, [svgMarkup, dimension])

  if (children) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
        className={`inline-block ${className}`}
        style={{
          verticalAlign: 'middle',
          ...style
        }}
      >
        {children}
      </svg>
    )
  }

  if (!svgMarkup) {
    if (!ready) {
      return (
        <span
          aria-hidden="true"
          className={`inline-flex items-center justify-center ${className}`}
          style={{ width: dimension, height: dimension, lineHeight: 0, ...style }}
        />
      )
    }
    console.warn(`IconLoader "${name}" not found in icon set`)
    return null
  }

  return (
    <span
      className={`inline-flex items-center justify-center ${className}`}
      style={{
        width: dimension,
        height: dimension,
        lineHeight: 0,
        pointerEvents: 'none',
        ...style
      }}
      dangerouslySetInnerHTML={html}
    />
  )
}

export default IconLoader
