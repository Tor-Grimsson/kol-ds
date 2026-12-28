#!/usr/bin/env node
import { parseArgs } from 'node:util'
import { run, DEFAULT_URL, BadKey, FLAGS, RANGES, VIEWS } from '../src/index.js'

const pad = Math.max(...FLAGS.map((f) => f.flag.length)) + 2
const HELP = `kol-pulse: a site's visitors and deploys, live in the terminal

  kol-pulse [flags]

${FLAGS.map((f) => `  ${f.flag.padEnd(pad)}${f.about}${f.env ? ` (${f.env})` : ''}`).join('\n')}

  Keys: ? lists them, q quits. It reads again every 30 s. NO_COLOR turns the colours off.`

let args
try {
  args = parseArgs({ options: { url: { type: 'string' }, key: { type: 'string' }, name: { type: 'string' }, view: { type: 'string' }, range: { type: 'string' }, app: { type: 'string' }, once: { type: 'boolean' }, help: { type: 'boolean', short: 'h' } } }).values
} catch (e) { console.error(e.message); process.exit(2) }
if (args.help) { console.log(HELP); process.exit(0) }

for (const [flag, list] of [['view', VIEWS], ['range', RANGES]]) {
  if (args[flag] && !list.some((x) => x.id === args[flag])) { console.error(`--${flag} is one of ${list.map((x) => x.id).join(', ')}`); process.exit(2) }
}

const url = args.url || process.env.KOL_PULSE_URL || DEFAULT_URL
const key = args.key || process.env.KOL_PULSE_KEY || undefined
let name
try { name = args.name || new URL(url).host } catch { console.error(`not a URL: ${url}`); process.exit(2) }

try {
  process.exitCode = await run({ url, key, name, view: args.view, range: args.range, app: args.app, once: !!args.once })
} catch (e) {
  process.stdout.write('\x1b[?25h')
  console.error(e instanceof BadKey ? e.message : `kol-pulse: ${e.message}`)
  process.exitCode = 1
}
