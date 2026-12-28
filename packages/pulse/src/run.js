import { run as runProgram } from '@kolkrabbi/kol-terminal/run'
import { loadSettings, saveSettings } from './feed.js'
import { bannerLines, openState, pulse, reader, show } from './program.js'

export { bannerLines }

/**
 * Runs the dashboard in the terminal. `once` prints the screen asked for and returns. `NO_COLOR` turns the colours off.
 * @param {object} o
 * @param {string} o.url
 * @param {string} [o.key]
 * @param {string} o.name  the banner text
 * @param {string} [o.view]
 * @param {string} [o.range]
 * @param {string} [o.app]
 * @param {boolean} [o.once]
 * @returns {Promise<number>} the exit code
 */
export async function run({ url, key, name, view, range, app, once = false }) {
  const colours = process.env.NO_COLOR ? 'none' : undefined
  const save = colours ? ({ colours: _, ...rest }) => saveSettings({ ...loadSettings(), ...rest }) : saveSettings
  if (!once) return runProgram(pulse({ url, key, name, view, range, app, colours, load: loadSettings, save }))
  const out = process.stdout
  const st = openState({ view, range, app, colours }, loadSettings()), feed = reader({ url, key })
  await feed.read(st)
  const W = out.columns || Number(process.env.COLUMNS) || 100
  const H = (out.isTTY && out.rows) || Number(!out.isTTY ? 40 : process.env.LINES) || 40
  out.write(show({ W, H, st, feed, banner: await bannerLines(name, W), host: new URL(url).host }).text + '\n')
  return feed.data(st) || feed.old ? 0 : 1
}
