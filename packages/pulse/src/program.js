import { figletLines } from '@kolkrabbi/kol-terminal/figlet'
import { shadowCells, cellsAnsi } from '@kolkrabbi/kol-terminal/cells'
import { BadKey, DEFAULT_URL, fetchPulse } from './read.js'
import { frame } from './draw.js'

export { DEFAULT_URL }
export const EVERY = 30

/** The dashboard's keys, as the README and the showcase list them. */
export const KEYS = [
  { key: 'r', label: 'r', about: 'Refresh now', touch: 'Refresh' },
  { key: 'q', label: 'q', about: 'Quit', touch: 'Quit' },
]

/** The command's flags. */
export const FLAGS = [
  { flag: '--url', env: 'KOL_PULSE_URL', about: `The feed. ${DEFAULT_URL} without it` },
  { flag: '--key', env: 'KOL_PULSE_KEY', about: 'Your key. It shows your sites alone' },
  { flag: '--name', about: 'The word in the banner. The feed\'s host without it' },
  { flag: '--once', about: 'Print one frame and exit' },
]

/**
 * The name in TG Gullhamrar 8 with the hatch shadow, as ANSI lines; empty when it is wider than `width`.
 * @param {string} name
 * @param {number} width
 * @returns {Promise<string[]>}
 */
export async function bannerLines(name, width) {
  if (!name) return []
  try {
    const cells = shadowCells(await figletLines(name, 'TG Gullhamrar 8'), 'hatch')
    if (Math.max(...cells.map((r) => r.length)) > width) return []
    return cellsAnsi(cells).split('\n')
  } catch { return [] }
}

/**
 * The dashboard's readings: the last one, the ones kept before it, and what went wrong.
 * @param {object} o
 * @param {string} o.url
 * @param {string} [o.key]
 * @param {function} o.load  `() => readings`, the kept ones
 * @param {function} o.save  `(readings) => void`
 */
export function reader({ url, key, load, save }) {
  const history = load()
  const state = { data: null, err: '', history }
  return {
    state,
    async read() {
      try {
        state.data = await fetchPulse(url, key)
        state.err = ''
        history.push({ at: Math.floor(Date.now() / 1000), today: state.data.today ?? 0, live: state.data.live ?? 0 })
        history.splice(0, history.length - 500)
        save(history)
      } catch (e) {
        if (e instanceof BadKey) throw e
        state.err = `offline: ${e.name === 'TimeoutError' ? 'timeout' : e.message}`
      }
    },
  }
}

/**
 * The dashboard as a program, for a terminal (`@kolkrabbi/kol-terminal/run`) or a page (`TerminalWindow`): a reading every
 * 30 s, r reads now, q quits.
 * @param {object}   [o]
 * @param {string}   [o.url]
 * @param {string}   [o.key]
 * @param {string}   [o.name]  the banner's word; the feed's host without it, '' for no banner
 * @param {function} [o.load]  `() => readings`, the kept ones
 * @param {function} [o.save]  `(readings) => void`
 */
export function pulse({ url = DEFAULT_URL, key, name, load = () => [], save = () => {} } = {}) {
  const host = new URL(url).host
  return {
    title: 'pulse',
    about: 'A site\'s visitors and deploys, live.',
    keys: KEYS,
    start({ cols, rows, draw, exit }) {
      let W = cols, H = rows, banner = [], timer = null, over = false, paused = false
      const feed = reader({ url, key, load, save })
      const show = () => { if (!over) draw(frame({ W, H, ...feed.state, banner, host, every: EVERY })) }
      const tick = async () => {
        clearTimeout(timer)
        try { await feed.read() } catch (e) { if (!over) exit(1, e); return }
        if (over) return
        show()
        clearTimeout(timer)
        if (!paused) timer = setTimeout(tick, EVERY * 1000)
      }
      const letter = async () => {
        const width = W
        const lines = await bannerLines(name ?? host, width)
        if (width !== W) return
        banner = lines
        show()
      }
      show()
      letter()
      tick()
      return {
        key(k) { if (k === 'q') exit(0); else if (k === 'r') tick() },
        resize(c, r) { W = c; H = r; show(); letter() },
        pause() { paused = true; clearTimeout(timer) },
        resume() { if (paused) { paused = false; tick() } },
        stop() { over = true; clearTimeout(timer) },
      }
    },
  }
}
