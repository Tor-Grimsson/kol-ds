#!/usr/bin/env node
/**
 * validate-app-head.mjs: an app's head comes from `headApp` (pnpm validate:app-head, plan-2026-12-29-vcap-and-interface-board 3.1).
 *
 * Every app typed its own status bar colour, `#121215`, and no page had it. `headApp` in kol-framework writes those
 * lines, so an `index.html` that types its own `theme-color` or `apple-mobile-web-app` line fails. An app on the
 * plugin fails on any other line the plugin writes too: the viewport, `color-scheme`, the touch icon, the manifest link,
 * and a `manifest.webmanifest` of its own in its `public/`.
 *
 * It reads every app under `apps/` and the apps of the other repos that are on this machine. An app that has not moved
 * yet stands in WAITING with its reason, and fails once it types none, so the list empties.
 *
 *   node scripts/validate-app-head.mjs               the gate: exit 1 on a line typed by hand
 *   node scripts/validate-app-head.mjs --self-check  proves a typed line is caught (no file is written)
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const REPOS = join(ROOT, '..')
const OTHERS = [
  'kol-mirror', 'kol-chess', 'kol-atlas/apps/workspace', 'kol-fxr', 'kol-monitor', 'kol-branding/apps/site', 'kol-branding/apps/brand',
  'kol-website/apps/media', 'kol-website/apps/web', 'kol-website/apps/metric', 'kol-website/apps/cli', 'kol-website/apps/record',
]
const WAITING = {
  'kol-mirror': 'on an older KOL: moves when it takes 0.97.0 of kol-framework',
  'kol-atlas/apps/workspace': 'on an older KOL: moves when it takes 0.97.0 of kol-framework',
  'kol-branding/apps/site': 'on an older KOL: moves when it takes 0.97.0 of kol-framework',
  'kol-branding/apps/brand': 'on an older KOL: moves when it takes 0.97.0 of kol-framework',
}

export function typed(html, plugin) {
  const page = html.replace(/<!--[\s\S]*?-->/g, '')
  return [...page.matchAll(/<(?:meta|link)\b[^>]*>/gi)].map(([tag]) => {
    const name = tag.match(/\b(?:name|rel)=["']?([\w-]+)/i)?.[1].toLowerCase() ?? ''
    const always = name === 'theme-color' || name.startsWith('apple-mobile-web-app')
    return always || (plugin && ['viewport', 'color-scheme', 'mobile-web-app-capable', 'apple-touch-icon', 'manifest'].includes(name)) ? name : null
  }).filter(Boolean)
}

if (process.argv.includes('--self-check')) {
  const ok = typed('<meta name="theme-color" content="#121215" />', false).length === 1
    && typed('<meta content="yes" name="apple-mobile-web-app-capable">', false).length === 1
    && typed('<meta name="viewport" content="x" />', false).length === 0 && typed('<meta name="viewport" content="x" />', true).length === 1
    && typed('<!-- <meta name="theme-color" /> --><link rel="icon" href="x" />', true).length === 0
  console.log(ok ? 'app-head self-check: a typed line is caught, a comment and the favicon are not' : 'app-head self-check FAILED')
  process.exit(ok ? 0 : 1)
}

const apps = [
  ...readdirSync(join(ROOT, 'apps')).map((a) => [`apps/${a}`, join(ROOT, 'apps', a)]),
  ...OTHERS.map((a) => [a, join(REPOS, a)]),
].filter(([, at]) => existsSync(join(at, 'index.html')))

const fails = []
let waiting = 0
for (const [app, at] of apps) {
  const config = readdirSync(at).find((f) => /^vite\.config\.\w+$/.test(f))
  const plugin = !!config && /\bheadApp\(/.test(readFileSync(join(at, config), 'utf8'))
  const lines = typed(readFileSync(join(at, 'index.html'), 'utf8'), plugin)
  const own = plugin && existsSync(join(at, 'public/manifest.webmanifest'))
  if (WAITING[app]) {
    if (lines.length || own) waiting += 1
    else fails.push(`${app}: it types none any more, so take it off WAITING in scripts/validate-app-head.mjs`)
    continue
  }
  for (const line of lines) fails.push(`${app}/index.html: types its own ${line}`)
  if (own) fails.push(`${app}/public/manifest.webmanifest: headApp writes the manifest`)
}

if (fails.length) {
  console.error(`app-head: ${fails.length} violation${fails.length === 1 ? '' : 's'}. headApp (@kolkrabbi/kol-framework/vite) writes an app's head; the app hands in its name and icon.`)
  for (const f of fails) console.error(`  ${f}`)
  process.exit(1)
}
console.log(`app-head: ${apps.length} apps read, none types its own head; ${waiting} wait to move`)
