import { Fragment, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { CodeBlock } from '@kolkrabbi/kol-component'
import { IconLoader } from '@kolkrabbi/kol-icons'
import PreviewCard from './PreviewCard.jsx'
import { setsOf, usedIn } from './set-membership.js'
import { getComponentBySlug, COMPONENTS_AZ, slugify } from '../nav/registry.js'
import SOURCES from '../usage/component-sources.json'
import ORIGINS from '../usage/component-origins.json'
import STYLING from '../usage/styling.json'
import COMPOSITION from '../usage/composition-index.json'

const stemOf = (file) => file.split('/').pop().replace(/\.\w+$/, '')
const USES = {}
const USED_BY = {}
for (const [file, list] of Object.entries(COMPOSITION)) {
  if (!/(^|\/)packages\/[^/]+\/src\//.test(file)) continue
  const from = stemOf(file)
  for (const { target } of list) {
    if (target === from) continue
    ;(USES[from] ||= new Set()).add(target)
    ;(USED_BY[target] ||= new Set()).add(from)
  }
}
const pagesOf = (names) => [...(names ?? [])]
  .map((n) => getComponentBySlug(slugify(n)))
  .filter(Boolean)
  .sort((a, b) => a.displayName.localeCompare(b.displayName))

export function relatedOf(c, max = 8) {
  const seen = new Set([c.slug])
  const take = (list) => list.filter((x) => x && !seen.has(x.slug) && seen.add(x.slug))
  const family = COMPONENTS_AZ.filter((x) => x.family && x.family === c.family)
  return [...take(pagesOf(USES[c.name])), ...take(pagesOf(USED_BY[c.name])), ...take(family)].slice(0, max)
}

const RAW = {
  ...import.meta.glob('../../../packages/*/src/**/*.{js,jsx}', { query: '?raw', import: 'default' }),
  ...Object.fromEntries(Object.entries(import.meta.glob('../specimen/*.{js,jsx}', { query: '?raw', import: 'default' }))
    .map(([k, v]) => [k.replace('../specimen/', '../../../showcase/src/specimen/'), v])),
}
const rawKey = (file) => `../../../${file}`
const join = (from, rel) => {
  const parts = from.split('/').slice(0, -1)
  for (const seg of rel.split('/')) { if (seg === '..') parts.pop(); else if (seg !== '.') parts.push(seg) }
  const f = parts.join('/')
  return [f, `${f}.jsx`, `${f}.js`].find((x) => RAW[rawKey(x)]) ?? null
}
const target = (from, spec) => {
  if (spec.startsWith('.')) return join(from, spec)
  const m = /^@kolkrabbi\/kol-([a-z-]+)\/src\/(.+)$/.exec(spec)
  return m ? join(`packages/${m[1]}/src/x`, `./${m[2]}`) : null
}
async function readParts(file, seen = new Set(), depth = 0) {
  const out = { components: new Set(), icons: new Set(), type: new Set() }
  if (!file || seen.has(file) || !RAW[rawKey(file)]) return out
  seen.add(file)
  const src = await RAW[rawKey(file)]()
  for (const m of src.matchAll(/\b(kol-(?:sans|mono|helper|doc|prose|display|serif)-[a-z0-9-]+)/g)) out.type.add(m[1])
  for (const m of src.matchAll(/<Icon(?:Loader)?\b[^>]*?\bname="([a-z0-9-]+)"|\bicon[=:]\s*["']([a-z0-9-]+)["']/g)) out.icons.add(m[1] ?? m[2])
  const imports = []
  for (const m of src.matchAll(/import\s+([^'"]+?)\s+from\s+['"]([^'"]+)['"]/g)) {
    const [clause, spec] = [m[1], m[2]]
    const def = /^([A-Z]\w*)/.exec(clause)?.[1]
    if (def) imports.push({ local: def, name: def, spec })
    for (const n of /\{([^}]*)\}/.exec(clause)?.[1].split(',') ?? []) {
      const [name, local = name] = n.trim().split(/\s+as\s+/)
      if (/^[A-Z]/.test(local)) imports.push({ local, name, spec })
    }
  }
  const rendered = (n) => new RegExp(`<${n}[\\s/>]`).test(src)
  const walk = []
  for (const { local, name, spec } of imports) {
    if (!rendered(local) || local === 'Icon' || local === 'IconLoader') continue
    const page = getComponentBySlug(slugify(name))
    const at = target(file, spec) ?? SOURCES[name]
    /* an alias on the retirement ledger (its file opens `@deprecated`, as PageHeader → SectionText) lists what it renders */
    const alias = page && at && RAW[rawKey(at)] && /@deprecated/.test((await RAW[rawKey(at)]()).match(/\/\*\*[\s\S]*?\*\//)?.[0] ?? '')
    if (page && !alias) { out.components.add(page.slug); continue }
    if (depth < 2) walk.push(at)
  }
  for (const f of walk) {
    const sub = await readParts(f, seen, depth + 1)
    sub.components.forEach((c) => out.components.add(c)); sub.icons.forEach((c) => out.icons.add(c)); sub.type.forEach((c) => out.type.add(c))
  }
  return out
}

function useSourceParts(name) {
  const [parts, setParts] = useState(null)
  useEffect(() => {
    let live = true
    setParts(null)
    readParts(name ? SOURCES[name] : null).then((p) => { if (live) setParts(p) })
    return () => { live = false }
  }, [name])
  return parts
}

const chipRow = (list) => (
  <ul className="flex flex-wrap gap-2">{list.map((x) => <li key={x}><code className="kol-table-token">{x}</code></li>)}</ul>
)

/** The lists on a component page — what it renders (its components, icons and text styles) and what renders it — the
 *  components each a link. */
export function Nested({ component, Heading }) {
  const parts = useSourceParts(component.name)
  const nested = pagesOf(new Set([...(USES[component.name] ?? []), ...[...(parts?.components ?? [])].map((slug) => getComponentBySlug(slug)?.name)].filter((n) => n && n !== component.name)))
  const rows = [
    ['Nested components', nested],
    ['Used by', pagesOf(USED_BY[component.name])],
  ].filter(([, list]) => list.length)
  return (
    <>
      {rows.map(([title, list]) => (
        <Fragment key={title}>
          <Heading>{title}</Heading>
          <ul className="flex flex-wrap gap-x-4 gap-y-2">
            {list.map((c) => (
              <li key={c.slug} className="kol-doc-body">
                <Link className="underline decoration-fg-16 underline-offset-4 hover:decoration-fg-64" to={`/components/${c.slug}`}>{c.displayName}</Link>
              </li>
            ))}
          </ul>
        </Fragment>
      ))}
      {parts?.icons.size > 0 && <><Heading>Nested icons</Heading>{chipRow([...parts.icons].sort())}</>}
      {parts?.type.size > 0 && <><Heading>Nested text styles</Heading>{chipRow([...parts.type].sort().map((c) => `.${c}`))}</>}
    </>
  )
}

/**
 * The furniture a component doc carries regardless of how its body is authored.
 *
 * Extracted from ComponentPage.jsx (2026-07-30) because the MDX path rendered
 * header + body only: every converted component silently lost its source-mined
 * meta rows, its props-table merge and its prev/next pager. A conversion must
 * never be a regression, so both paths now render from ONE definition.
 */

export function mergeApi(authored = [], generated = []) {
  if (!generated.length) return authored
  const gen = new Map(generated.map((r) => [r.prop, r]))
  const rows = authored.map((a) => {
    const g = gen.get(a.prop)
    /* GENERATED WINS on the machine-derived fields (2026-07-30 drift ruling).
     * `type` and `def` are facts react-docgen reads off the source; `desc` is
     * prose a human writes. This used to prefer the authored value for all
     * three, so a default that changed in the source kept rendering its old
     * value forever — ThemeToggle shipped `fill: subtle` for a day after the
     * source said `none`, in the same file whose prose table announced the
     * flip. Author prose still wins; author FACTS no longer outrank the file. */
    return g ? {
      prop: a.prop,
      type: g.type && g.type !== '—' ? g.type : a.type,
      def: g.def && g.def !== '—' ? g.def : a.def,
      desc: a.desc || g.desc,
    } : a
  })
  const have = new Set(authored.map((a) => a.prop))
  for (const g of generated) if (!have.has(g.prop)) rows.push(g)
  return rows
}

function StylingRows({ name }) {
  const s = name ? STYLING[name] : null
  if (!s) return null
  const chips = [...(s.classes ?? []), ...(s.dynamic ?? [])]
  if (!chips.length && !s.tokens?.length) return null
  const chip = 'kol-table-token'
  return (
    <>
      {chips.length > 0 && (
        <div className="flex flex-wrap items-baseline gap-2">
          <span className="kol-doc-eyebrow shrink-0">Classes</span>
          {chips.map((c) => <code key={c} className={chip}>.{c}</code>)}
        </div>
      )}
      {s.tokens?.length > 0 && (
        <div className="flex flex-wrap items-baseline gap-2">
          <span className="kol-doc-eyebrow shrink-0">Tokens</span>
          {s.tokens.map((t) => <code key={t} className={chip}>{t}</code>)}
        </div>
      )}
    </>
  )
}

/**
 * buildProvenance — a component's SOURCE / IMPORTED FROM / TYPE STYLES /
 * CLASSES / TOKENS / COMPOSES as ordinary frontmatter fields.
 *
 * This was `MetaRows`, a second metadata panel rendered directly beneath the
 * frontmatter panel in its own grammar — two blocks of the same class of
 * information (user ruling 2026-08-01). It returns DATA now; DocsFrontmatter
 * owns the rendering, so these fields inherit the icon column, the label
 * column and the chip treatment instead of re-implementing them.
 */
export function buildProvenance(component) {
  const { meta, name } = component || {}
  const out = {}
  const source = name ? SOURCES[name] : null
  const origin = name ? ORIGINS[name] : null
  const styling = name ? STYLING[name] : null

  if (source) out.source = source
  if (origin) out.imported_from = origin.date ? `${origin.source} · ${origin.date}` : origin.source
  if (meta?.typeClasses?.length) out.type_styles = meta.typeClasses.map((t) => `.${t}`)
  const classes = [...(styling?.classes ?? []), ...(styling?.dynamic ?? [])]
  if (classes.length) out.classes = classes.map((c) => `.${c}`)
  if (styling?.tokens?.length) out.tokens = styling.tokens
  const composes = [...new Set([...(meta?.composes ?? []), ...pagesOf(USES[name]).map((c) => c.name)])]
  if (composes.length) out.composes = composes
  const sets = name ? setsOf(name) : []
  if (sets.length) out.in_sets = sets.map((s) => s.title)
  const used = name ? usedIn(name) : []
  if (used.length) out.used_in = used
  return out
}

export function CodeLine({ text, language = 'jsx' }) {
  return (
    <div className="max-w-[var(--kol-content-panel)]">
      <CodeBlock code={text} language={language} />
    </div>
  )
}

const PMS = { pnpm: 'pnpm add', npm: 'npm install', yarn: 'yarn add', bun: 'bun add' }

const PM_TABS = Object.keys(PMS).map((k) => ({ key: k, label: k }))

export function InstallBlock({ pkg }) {
  return (
    <PreviewCard
      chrome="flush"
      tabsLabel="Package manager"
      tabs={PM_TABS}
      renderTab={(pm) => <div className="pt-6"><CodeBlock code={`${PMS[pm]} ${pkg}`} language="bash" /></div>}
    />
  )
}

export function Pager({ slug }) {
  const i = COMPONENTS_AZ.findIndex((x) => x.slug === slug)
  const prev = i > 0 ? COMPONENTS_AZ[i - 1] : null
  const next = i >= 0 && i < COMPONENTS_AZ.length - 1 ? COMPONENTS_AZ[i + 1] : null
  return (
    <nav className="mt-6 flex max-w-[var(--kol-content-panel)] items-center justify-between gap-3 border-t border-fg-08 pt-6">
      {prev ? (
        <Link to={`/components/${prev.slug}`} className="group flex flex-col gap-0.5 text-left">
          <span className="kol-mono-12 text-meta inline-flex items-center gap-1.5"><IconLoader name="arrow-left" size={12} />Prev</span>
          <span className="kol-mono-14 text-body group-hover:text-emphasis">{prev.displayName}</span>
        </Link>
      ) : <span />}
      {next ? (
        <Link to={`/components/${next.slug}`} className="group flex flex-col gap-0.5 text-right">
          <span className="kol-mono-12 text-meta inline-flex items-center justify-end gap-1.5">Next<IconLoader name="arrow-right" size={12} /></span>
          <span className="kol-mono-14 text-body group-hover:text-emphasis">{next.displayName}</span>
        </Link>
      ) : <span />}
    </nav>
  )
}
