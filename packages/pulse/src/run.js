import { figletLines } from '@kolkrabbi/kol-terminal/figlet'
import { shadowCells, cellsAnsi } from '@kolkrabbi/kol-terminal/cells'
import { fetchPulse, loadHistory, saveHistory, BadKey } from './feed.js'
import { frame } from './draw.js'

const EVERY = 30
const ALT_ON = '\x1b[?1049h\x1b[?25l'
const ALT_OFF = '\x1b[?25h\x1b[?1049l'

/**
 * The name in TG Gullhamrar 8 with the hatch shadow, as ANSI lines; empty when it is wider than `width`.
 * @param {string} name
 * @param {number} width
 * @returns {Promise<string[]>}
 */
export async function bannerLines(name, width) {
  try {
    const cells = shadowCells(await figletLines(name, 'TG Gullhamrar 8'), 'hatch')
    if (Math.max(...cells.map((r) => r.length)) > width) return []
    return cellsAnsi(cells).split('\n')
  } catch { return [] }
}

/**
 * Runs the dashboard: the alternate screen, a fetch every 30 s, q quits, r refreshes. `once` prints one frame and returns.
 * @param {object} o
 * @param {string} o.url
 * @param {string} [o.key]
 * @param {string} o.name  the banner text
 * @param {boolean} [o.once]
 * @returns {Promise<number>} the exit code
 */
export async function run({ url, key, name, once = false }) {
  const host = new URL(url).host
  const out = process.stdout
  const size = () => ({ W: out.columns || Number(process.env.COLUMNS) || 100, H: out.rows || Number(process.env.LINES) || 32 })
  const history = loadHistory(host)
  let data = null, err = ''

  const read = async () => {
    try {
      data = await fetchPulse(url, key)
      err = ''
      history.push({ at: Math.floor(Date.now() / 1000), today: data.today ?? 0, live: data.live ?? 0 })
      saveHistory(host, history)
    } catch (e) {
      if (e instanceof BadKey) throw e
      err = `offline: ${e.name === 'TimeoutError' ? 'timeout' : e.message}`
    }
  }

  if (once) {
    await read()
    const { W } = size()
    const H = out.isTTY ? size().H : 32
    const banner = await bannerLines(name, W)
    out.write(frame({ W, H, data, history, err, banner, host, every: EVERY }) + '\n')
    return data ? 0 : 1
  }

  let banner = []
  const draw = () => { const { W, H } = size(); out.write('\x1b[H\x1b[2J' + frame({ W, H, data, history, err, banner, host, every: EVERY })) }
  const restore = () => {
    out.write(ALT_OFF)
    if (process.stdin.isTTY) process.stdin.setRawMode(false)
    process.stdin.pause()
  }
  out.write(ALT_ON)
  process.on('exit', restore)

  return new Promise((resolve, reject) => {
    let timer = null
    const stop = (code, e) => {
      clearTimeout(timer)
      process.stdin.off('data', onKey)
      out.off('resize', onResize)
      restore()
      process.off('exit', restore)
      if (e) reject(e); else resolve(code)
    }
    const tick = async () => {
      clearTimeout(timer)
      try { await read() } catch (e) { stop(1, e); return }
      draw()
      timer = setTimeout(tick, EVERY * 1000)
    }
    const onKey = (b) => {
      const k = b.toString()
      if (k === 'q' || k === '\x03') stop(0)
      else if (k === 'r') tick()
    }
    const onResize = async () => { banner = await bannerLines(name, size().W); draw() }
    if (process.stdin.isTTY) process.stdin.setRawMode(true)
    process.stdin.resume()
    process.stdin.on('data', onKey)
    out.on('resize', onResize)
    process.once('SIGINT', () => stop(0))
    process.once('SIGTERM', () => stop(0))
    bannerLines(name, size().W).then((b) => { banner = b; draw(); tick() }, (e) => stop(1, e))
  })
}
