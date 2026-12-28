import { run as runProgram } from '@kolkrabbi/kol-terminal/run'
import { loadHistory, saveHistory } from './feed.js'
import { frame } from './draw.js'
import { EVERY, bannerLines, pulse, reader } from './program.js'

export { bannerLines }

/**
 * Runs the dashboard in the terminal: a reading every 30 s, q quits, r refreshes. `once` prints one frame and returns.
 * @param {object} o
 * @param {string} o.url
 * @param {string} [o.key]
 * @param {string} o.name  the banner text
 * @param {boolean} [o.once]
 * @returns {Promise<number>} the exit code
 */
export async function run({ url, key, name, once = false }) {
  const host = new URL(url).host
  const kept = { load: () => loadHistory(host), save: (history) => saveHistory(host, history) }
  if (!once) return runProgram(pulse({ url, key, name, ...kept }))
  const out = process.stdout
  const feed = reader({ url, key, ...kept })
  await feed.read()
  const W = out.columns || Number(process.env.COLUMNS) || 100
  const H = (out.isTTY && out.rows) || Number(!out.isTTY ? 32 : process.env.LINES) || 32
  out.write(frame({ W, H, ...feed.state, banner: await bannerLines(name, W), host, every: EVERY }) + '\n')
  return feed.state.data ? 0 : 1
}
