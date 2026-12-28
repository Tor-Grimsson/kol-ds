/**
 * validate-mirrors.mjs: a system-follow dark block says what its stamped dark block says.
 *
 *   node scripts/validate-mirrors.mjs
 *
 * kol-theme writes dark twice: once on `[data-theme="dark"]` and once under
 * `@media (prefers-color-scheme: dark)` on `:not([data-theme])`, for a page that stamps no mode.
 * Each media rule is paired with the stamped dark rule of the same Style or colour set
 * (the same `data-theme-variant` or `data-theme-colors`, or none) that comes before it in the file, and every property the
 * stamped rule sets must be set to the same value in the media rule.
 */
import { readFileSync, readdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import postcss from 'postcss'

const THEME = join(dirname(fileURLToPath(import.meta.url)), '..', 'packages/theme')
const variantOf = (sel) => sel.match(/data-theme-colors="[a-z]+"/)?.[0] ?? sel.match(/data-theme-variant="[a-z]+"/)?.[0] ?? ''
const decls = (rule) => { const m = new Map(); rule.walkDecls((d) => { if (d.parent === rule) m.set(d.prop, d.value.replace(/\s+/g, ' ').trim()) }); return m }

const errors = []
let pairs = 0
for (const f of readdirSync(THEME).filter((x) => x.endsWith('.css'))) {
  const root = postcss.parse(readFileSync(join(THEME, f), 'utf8'))
  const stamped = []
  root.walkRules((rule) => {
    const inDarkMedia = rule.parent?.type === 'atrule' && /prefers-color-scheme:\s*dark/.test(rule.parent.params)
    if (!inDarkMedia && /\[data-theme="dark"\]/.test(rule.selector)) stamped.push(rule)
    if (inDarkMedia && /:not\(\[data-theme\]\)/.test(rule.selector)) {
      const v = variantOf(rule.selector)
      const twin = [...stamped].reverse().find((r) => variantOf(r.selector) === v)
      if (!twin) return
      pairs++
      const a = decls(twin)
      const b = decls(rule)
      for (const [p, val] of a) {
        if (!b.has(p)) errors.push(`${f}:${rule.source.start.line}  ${p} is set on the stamped dark rule (line ${twin.source.start.line}) and missing here`)
        else if (b.get(p) !== val) errors.push(`${f}:${rule.source.start.line}  ${p} is ${b.get(p)} here and ${val} on the stamped dark rule (line ${twin.source.start.line})`)
      }
      for (const p of b.keys()) if (!a.has(p)) errors.push(`${f}:${rule.source.start.line}  ${p} is set here and not on the stamped dark rule (line ${twin.source.start.line})`)
    }
  })
}

for (const e of errors) console.log(`  ${e}`)
console.log(errors.length
  ? `\nmirrors: ${errors.length} difference(s), a system-follow dark block sets what its stamped dark block sets, value for value`
  : `mirrors: ${pairs} system-follow blocks match their stamped dark blocks`)
process.exit(errors.length ? 1 : 0)
