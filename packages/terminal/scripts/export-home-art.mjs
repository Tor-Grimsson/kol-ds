import { mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { figletLines } from '../src/figlet.js'
import { shadowCells, composeUnder, cellsText, cellsAnsi } from '../src/cells.js'
import { OCTOPUS } from '../src/art/octopus.js'

const out = resolve(process.argv[2] ?? 'home-art')
mkdirSync(out, { recursive: true })
const lines = await figletLines('Kolkrabbi', 'TG Gullhamrar 16')
const banner = shadowCells(lines, 'hatch')
const plain = shadowCells(lines, 'none')
const home = composeUnder(banner, OCTOPUS)
const files = {
  'kolkrabbi-banner.txt': cellsText(banner),
  'kolkrabbi-banner.ans': cellsAnsi(banner),
  'kolkrabbi-banner-no-shadow.txt': cellsText(plain),
  'octopus.txt': OCTOPUS,
  'octopus.ans': cellsAnsi(OCTOPUS.split('\n').map((l) => [...l].map((ch) => ({ ch, k: 'art' })))),
  'home.txt': cellsText(home),
  'home.ans': cellsAnsi(home),
}
for (const [name, text] of Object.entries(files)) writeFileSync(join(out, name), text + '\n')
console.log(`${Object.keys(files).length} files in ${out}`)
