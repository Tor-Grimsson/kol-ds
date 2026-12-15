#!/usr/bin/env node
/**
 * Places every roster component in one family, by the order in
 * docs/documentation/03-components/00-taxonomy.md § Family, and writes
 * showcase/src/nav/families.js (plan-2026-12-13-component-families 1.2).
 *
 * Run once to seed; afterwards families.js is hand-edited like the rest of
 * classification, and `--check` lists components it has no entry for.
 * Every entry carries the rule that placed it: 1 his ruling, 2 package,
 * 3 the name says it, 4 origin repo, 5 SHOWN_IN parent, 6 two families use
 * it (Core), 7 the only consumer's family, 8 nothing renders it (Core), 9 a basic part (Core).
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const REPO = join(dirname(fileURLToPath(import.meta.url)), '..')
const { SHOWN_IN } = await import(join(REPO, 'showcase/src/nav/classification.js'))
const idx = JSON.parse(readFileSync(join(REPO, 'showcase/src/usage/usage-index.json'), 'utf8'))
const origins = JSON.parse(readFileSync(join(REPO, 'showcase/src/usage/component-origins.json'), 'utf8'))

const RULED = {
  Dashboard: 'Candlestick DashSlotCard Histogram Legend LiveCard LiveDot ProportionBar ScatterPlot WeeklyBars ChessHero',
  Workbox: 'KanbanColumn TaskCard ProjectCard TaskRow SizeChip ValueField PeriodNav TopControlsBar FooterStrip RailFlyout CalendarDay CalendarWeek CalendarMonth CalendarTimeline',
  Chess: 'ChessBoardWithSidebar VariationTree',
  Timeline: 'CurveOverlay FunctionPlot SelectionMeasure TimeStrip',
  Media: 'MediaLibraryProvider',
  Docs: 'DocsSearchField ProsePreview',
  Website: 'WebsiteNavbar WebsiteFooter PortalFooter SectionFooter',
  Core: 'Toast PasswordInput CollectionTable RecordManager',
  Showcase: 'SpecimenDisplay SpecimenFontCard SpecimenFontSheet SpecimenFooterGroup SpecimenHeader SpecimenRamp SpecimenRampRow SpecimenRampSection SpecimenSample SpecimenSheet',
}
const BY_HAND = {
  Core: 'SettingsColophon SettingsLinks SettingsScaffold SettingsSwitch TabStrip NavRail SectionSplit RailTabs CanvasFrame ShellSearchOverlay Layout PageShell ResizeHandle RouteLoader ScrollToTop SettingsChoice ShortcutsOverlay SortableGrid',
  Editor: 'CanvasEditor CanvasStudio BezierPathEditor LayerStack InspectorRail EditorRightRail SceneBreadcrumb ZoomReadout EffectScreen EyedropPick AlignmentGrid',
  Website: 'FeaturesCardSection BentoCard CardFeatureItem CtaGlobal FullBleedHero FeatureSplit',
}
const byHand = {}
for (const [f, names] of Object.entries(BY_HAND)) for (const n of names.split(' ')) byHand[n] = f
const ruled = {}
for (const [f, names] of Object.entries(RULED)) for (const n of names.split(' ')) ruled[n] = f

const BY_PKG = {
  '@kolkrabbi/kol-chess': 'Chess', '@kolkrabbi/kol-dashboards': 'Dashboard', '@kolkrabbi/kol-store': 'Store',
  '@kolkrabbi/kol-hardware': 'Hardware', '@kolkrabbi/kol-workshop': 'Docs', '@kolkrabbi/kol-folio': 'Reader',
  '@kolkrabbi/kol-notes': 'Reader', '@kolkrabbi/kol-content': 'Website', '@kolkrabbi/kol-growth': 'Website',
  '@kolkrabbi/kol-icons': 'Core', showcase: 'Showcase',
}
const BY_REPO = {
  'kol-fxr': 'Editor', 'kol-ds-fxr': 'Editor', 'kol-website': 'Website', 'kol-branding': 'Website',
  'kol-mirror': 'Hardware', 'kol-monitor': 'Dashboard', 'kol-chess': 'Chess', 'kol-atlas': 'Workbox',
  'kol-foundry': 'Type lab', 'kol-r2b2': 'Media',
}
const BY_NAME = [
  [/^(Media|Image|Video|Audio|Gallery|Carousel|AppCarousel|FeaturedCarousel|Lightbox|Photo)/, 'Media'],
  [/^(Doc|Docs|Document|Markdown|Toc|ShellToc|Prose)/, 'Docs'],
  [/^(Glyph|Font|Type(Info|Tester|Screen|Settings)|PopoverTypeSettings|Kern|OverlayLetter)/, 'Type lab'],
  [/^(Curve|Keyframe|Timeline|Timecode|TimeStrip|Playhead)/, 'Timeline'],
  [/^(Calendar|Kanban|Task)/, 'Workbox'],
  [/^Chess/, 'Chess'],
]
const named = (n) => BY_NAME.find(([re]) => re.test(n))?.[1]
const repoOf = (s) => (s || '').replace(/[,@].*$/, '')

const byName = Object.fromEntries(idx.map((r) => [r.name, r]))
const placed = {}
const place = (n, depth = 0) => {
  if (placed[n]) return placed[n]
  const r = byName[n]
  if (ruled[n]) return (placed[n] = [ruled[n], 1])
  if (byHand[n]) return (placed[n] = [byHand[n], 0])
  if (r && BY_PKG[r.pkg]) return (placed[n] = [BY_PKG[r.pkg], 2])
  if (named(n)) return (placed[n] = [named(n), 3])
  const o = BY_REPO[repoOf(origins[n]?.repo)]
  if (o) return (placed[n] = [o, 4])
  if (SHOWN_IN[n] && byName[SHOWN_IN[n]] && depth < 4) return (placed[n] = [place(SHOWN_IN[n], depth + 1)[0], 5])
  const fams = new Set([...(r?.apps || []).map((a) => BY_REPO[a]), ...(r?.via || []).filter((v) => v !== n && depth < 4 && byName[v]).map((v) => place(v, depth + 1)[0])].filter((x) => x && x !== 'Showcase'))
  if (fams.size >= 2) return (placed[n] = ['Core', 6])
  const basic = r?.pkg === '@kolkrabbi/kol-component' && ['atoms', 'molecules', 'utilities', 'hooks'].includes(r.category)
  if (basic && fams.size) return (placed[n] = ['Core', 9])
  if (fams.size === 1) return (placed[n] = [[...fams][0], 7])
  return (placed[n] = ['Core', 8])
}
for (const r of idx) place(r.name)

const out = join(REPO, 'showcase/src/nav/families.js')
if (process.argv.includes('--check')) {
  const { FAMILY_BY_NAME } = await import(out)
  const miss = idx.map((r) => r.name).filter((n) => !FAMILY_BY_NAME[n])
  console.log(miss.length ? miss.map((n) => `${n}: ${place(n).join(' rule ')}`).join('\n') : 'every component has a family')
  process.exit(0)
}
if (existsSync(out) && !process.argv.includes('--seed')) { console.log('families.js exists; use --check, or --seed to overwrite'); process.exit(1) }

const FAMILIES = ['Core', 'Editor', 'Type lab', 'Media', 'Timeline', 'Dashboard', 'Workbox', 'Reader', 'Website', 'Docs', 'Chess', 'Store', 'Hardware', 'Showcase']
const lines = []
for (const f of FAMILIES) {
  const names = Object.keys(placed).filter((n) => placed[n][0] === f).sort()
  if (!names.length) continue
  lines.push(`  /* ${f} (${names.length}) */`)
  for (const n of names) lines.push(`  ${n}: ['${f}', ${placed[n][1]}],`)
}
writeFileSync(out, `/* The family axis (docs/documentation/03-components/00-taxonomy.md § Family,
 * plan-2026-12-13-component-families 1.2). One family per roster component, gated by
 * scripts/validate-roster.mjs. Seeded by scripts/place-families.mjs on 2026-12-13; edit by hand.
 * Each entry is [family, rule]: 1 his ruling, 2 package, 3 the name says it, 4 origin repo,
 * 5 SHOWN_IN parent, 6 two families use it (Core), 7 the only consumer's family,
 * 8 nothing renders it (Core, until the unused audit rules), 9 a basic part of kol-component (Core by
 * decision), 0 moved by hand. Rules 6 and 7 read the apps and, since plan-2026-12-13-system-tracker 4.1,
 * the KOL parts that render it (the usage index's via). */

export const FAMILIES = ${JSON.stringify(FAMILIES)}

/* an alias finds its family in search and tags (family/workbox is the tag) */
export const FAMILY_ALIASES = { fxr: 'Editor', fontlab: 'Type lab', metrics: 'Dashboard', planner: 'Workbox', folio: 'Reader', site: 'Website', workshop: 'Docs', prints: 'Store', mirror: 'Hardware' }

export const familyOf = (name) => FAMILY_BY_NAME[name]?.[0]

export const FAMILY_BY_NAME = {
${lines.join('\n')}
}
`)
const tally = {}; for (const [f, rule] of Object.values(placed)) { tally[f] ??= {}; tally[f][rule] = (tally[f][rule] || 0) + 1 }
console.log(Object.keys(placed).length, 'placed'); for (const f of FAMILIES) console.log(f.padEnd(10), JSON.stringify(tally[f] || {}))
