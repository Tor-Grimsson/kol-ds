#!/usr/bin/env node
/**
 * Rebuilds docs/documentation/00-overview/07-unused-components.md from the usage index and the
 * families (plan-2026-12-13-component-families W3). Run after `pnpm extract:usage`.
 *
 * Unused = no app writes it and no app reaches it through a component that draws it
 * (`apps` and `appsVia` both empty). Every component he ruled on stays listed with his decision,
 * used or not; his words are carried over from the page as they stand.
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const REPO = join(dirname(fileURLToPath(import.meta.url)), '..')
const PAGE = join(REPO, 'docs/documentation/00-overview/07-unused-components.md')
const ASSETS = join(dirname(PAGE), '_assets/unused-components')
const { FAMILIES, FAMILY_BY_NAME } = await import(join(REPO, 'showcase/src/nav/families.js'))
const idx = JSON.parse(readFileSync(join(REPO, 'showcase/src/usage/usage-index.json'), 'utf8'))

const KEEP = 'Candlestick DashSlotCard Histogram Legend LiveCard LiveDot ProportionBar ScatterPlot WeeklyBars ChessHero KanbanColumn TaskCard ProjectCard TaskRow SizeChip ValueField PeriodNav TopControlsBar FooterStrip RailFlyout CalendarDay CalendarWeek CalendarMonth CalendarTimeline ChessBoardWithSidebar VariationTree CurveOverlay FunctionPlot SelectionMeasure MediaLibraryProvider DocsSearchField WebsiteNavbar Toast TimeStrip WebsiteFooter PortalFooter SectionFooter PasswordInput CollectionTable ProsePreview SpecimenDisplay SpecimenFontCard SpecimenFontSheet SpecimenFooterGroup SpecimenHeader SpecimenRamp SpecimenRampRow SpecimenRampSection SpecimenSample SpecimenSheet'
const RETIRE = ''
const ruling = {}
for (const n of KEEP.split(' ').filter(Boolean)) ruling[n] = 'Keep'
for (const n of RETIRE.split(' ').filter(Boolean)) ruling[n] = 'Retire'

const slug = (n) => n.replace(/([a-z0-9])([A-Z])/g, '$1-$2').replace(/([A-Z])([A-Z][a-z])/g, '$1-$2').toLowerCase()
const pic = (n, style) => existsSync(join(ASSETS, `${slug(n)}--${style}.png`)) ? `![[_assets/unused-components/${slug(n)}--${style}.png\\|320]]` : ''
const unused = (r) => !r.apps.length && !(r.appsVia || []).length
const rows = idx.filter((r) => ruling[r.name] || unused(r))

const old = readFileSync(PAGE, 'utf8')
const words = old.slice(old.indexOf('## Your words'))
const head = old.slice(0, old.indexOf('# Unused components'))

const out = [head.replace(/updated: .*/, 'updated: 2026-12-13').replace(/description: .*/, 'description: Components no app uses, by family'), '# Unused components', '']
const nUnused = idx.filter(unused).length
out.push(`Built by \`node scripts/build-unused-page.mjs\` from \`showcase/src/usage/usage-index.json\` and \`showcase/src/nav/families.js\`. Unused means no app writes it and no app reaches it through a component that draws it: **${nUnused} of ${idx.length}** components. Every component you ruled on is listed with your decision, used or not; the rest are unused and not yet ruled. Pictures are the local showcase, Default and Kolbox, where one was taken.`)
out.push('')
out.push('| Family | Keep | Retire | Not ruled |')
out.push('|---|---|---|---|')
const fams = FAMILIES.filter((f) => rows.some((r) => FAMILY_BY_NAME[r.name]?.[0] === f))
for (const f of fams) {
  const fr = rows.filter((r) => FAMILY_BY_NAME[r.name]?.[0] === f)
  const c = (d) => fr.filter((r) => (ruling[r.name] || 'Not ruled') === d).length
  out.push(`| ${f} | ${c('Keep')} | ${c('Retire')} | ${c('Not ruled')} |`)
}
out.push('')
for (const f of fams) {
  const fr = rows.filter((r) => FAMILY_BY_NAME[r.name]?.[0] === f).sort((a, b) => (ruling[a.name] || 'Z').localeCompare(ruling[b.name] || 'Z') || a.name.localeCompare(b.name))
  out.push(`## ${f}`, '')
  const shown = fr.filter((r) => ruling[r.name])
  const rest = fr.filter((r) => !ruling[r.name])
  if (shown.length) {
    out.push('| Component | Package | Decision | Use | Default | Kolbox |', '|---|---|---|---|---|---|')
    for (const r of shown) {
      const use = r.apps.length ? r.apps.join(', ') : (r.appsVia || []).length ? `through ${r.via.slice(0, 2).join(', ')}` : 'none'
      out.push(`| ${r.name} | ${r.pkg.replace('@kolkrabbi/', '')} | ${ruling[r.name]} | ${use} | ${pic(r.name, 'default')} | ${pic(r.name, 'kolbox')} |`)
    }
    out.push('')
  }
  if (rest.length) out.push(`Unused, not ruled (${rest.length}): ${rest.map((r) => r.name).join(', ')}.`, '')
}
out.push(words.trimEnd(), '')
writeFileSync(PAGE, out.join('\n'))
console.log(`unused ${nUnused} of ${idx.length}; listed ${rows.length} (${Object.keys(ruling).length} ruled)`)
