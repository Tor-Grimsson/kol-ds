#!/usr/bin/env node
/**
 * copy-identity: this repo's pages link their head files (favicon, touch icons, share card) from
 * `public/identity/<id>/`. They are copied here from the installed `@kolkrabbi/kol-identity`, never by hand and never
 * drawn here: kol-branding renders the set (`pnpm identity:render` there, since 2026-12-05) and publishes it.
 * `pnpm validate:public` fails when a copy differs from its source. `apps` is the tool apps' shared icon.
 *
 *   pnpm identity:copy     after bumping @kolkrabbi/kol-identity
 */
import { copyFileSync, existsSync, mkdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const SET = join(ROOT, 'node_modules', '@kolkrabbi', 'kol-identity', 'src', 'kol-icon-set-identity')
const PUBLIC = join(ROOT, 'public', 'identity')
const HEAD = (id) => [`${id}-favicon.svg`, `${id}-logomark.svg`, 'favicon.ico', 'apple-touch-icon-dark.png', 'apple-touch-icon-light.png', 'icon-192.png', 'icon-512.png', 'icon-512-maskable.png', 'og.png']

for (const id of ['kol-ds', 'kolkrabbi', 'apps']) {
  mkdirSync(join(PUBLIC, id), { recursive: true })
  const head = HEAD(id).filter((f) => existsSync(join(SET, id, f)))
  for (const f of head) copyFileSync(join(SET, id, f), join(PUBLIC, id, f))
  console.log(`${id}: ${head.length} head files copied to public/identity/${id}/`)
}
