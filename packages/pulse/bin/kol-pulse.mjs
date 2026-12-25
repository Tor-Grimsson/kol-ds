#!/usr/bin/env node
import { parseArgs } from 'node:util'
import { run, DEFAULT_URL, BadKey } from '../src/index.js'

const HELP = `kol-pulse: a site's live visitors and deploys in the terminal

  kol-pulse [--url URL] [--key KEY] [--name NAME] [--once]

  --url   the feed (KOL_PULSE_URL), default ${DEFAULT_URL}
  --key   sent as a Bearer token (KOL_PULSE_KEY); a client's key shows only their sites
  --name  the banner text, default the feed's host
  --once  print one frame and exit

  Keys: q quits, r refreshes now. It refreshes every 30 s.`

let args
try {
  args = parseArgs({ options: { url: { type: 'string' }, key: { type: 'string' }, name: { type: 'string' }, once: { type: 'boolean' }, help: { type: 'boolean', short: 'h' } } }).values
} catch (e) { console.error(e.message); process.exit(2) }
if (args.help) { console.log(HELP); process.exit(0) }

const url = args.url || process.env.KOL_PULSE_URL || DEFAULT_URL
const key = args.key || process.env.KOL_PULSE_KEY || undefined
let name
try { name = args.name || new URL(url).host } catch { console.error(`not a URL: ${url}`); process.exit(2) }

try {
  process.exitCode = await run({ url, key, name, once: !!args.once })
} catch (e) {
  process.stdout.write('\x1b[?25h')
  console.error(e instanceof BadKey ? e.message : `kol-pulse: ${e.message}`)
  process.exitCode = 1
}
