import { parseFrontmatter } from '@kolkrabbi/kol-markdown'
import props, { links } from 'virtual:props'
import sources from 'virtual:sources'
import { SECTIONS, hrefOf, hrefOfName, pagesIn, slugOf } from './catalog.js'

const PAGES = import.meta.glob('./content/*.md', { query: '?raw', import: 'default', eager: true })
const DEMOS = import.meta.glob('./examples/*/*.jsx', { eager: true })
const CHOICES = import.meta.glob('./examples/*/choices.js', { import: 'default', eager: true })
const CODE = import.meta.glob('./examples/*/*.jsx', { query: '?raw', import: 'default', eager: true })

/** Everything a component page shows, by the component's name. */
export function pageOf(name) {
  const slug = slugOf(name)
  const raw = PAGES[`./content/${slug}.md`] ?? ''
  const meta = parseFrontmatter(raw)
  const parts = [].concat(meta.parts || name)
  const demo = (id) => {
    const path = `./examples/${slug}/${id}.jsx`
    if (!DEMOS[path]) return null
    return { id, title: DEMOS[path].title, text: DEMOS[path].text, fill: DEMOS[path].fill, height: DEMOS[path].height, choices: CHOICES[`./examples/${slug}/choices.js`]?.[id] ?? [], Demo: DEMOS[path].default, source: sources[`${slug}/${id}`], code: CODE[path].replace(/^export const (title|text|fill|height) = .*\n+/gm, '').trim() }
  }
  return {
    name,
    slug,
    meta,
    parts,
    title: meta.title ?? name,
    description: meta.description ?? '',
    pkg: meta.source ? `@kolkrabbi/kol-${meta.source.split('/')[1]}` : '@kolkrabbi/kol-component',
    yaml: raw.match(/^---\n[\s\S]*?\n---/)?.[0] ?? '',
    usage: raw.replace(/^---[\s\S]*?\n---\n?/, '').trim(),
    examples: [].concat(meta.examples || []).map(demo).filter(Boolean),
    props: parts.map((part) => ({ part, rows: props[part] ?? [] })).filter((p) => p.rows.length),
  }
}

/** The parts a file draws that have a page here, without the page it is shown on. */
export const drawnIn = (code, title) => [...new Set([...code.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/<([A-Z]\w*)/g)].map((m) => m[1]))].filter((n) => n !== title && hrefOfName(n)).sort()

/** A frontmatter list, written as `[a, b]` or as lines. */
const listOf = (v) => (typeof v === 'string' && /^\[.*\]$/.test(v.trim()) ? v.trim().slice(1, -1).split(',').map((x) => x.trim()).filter(Boolean) : [].concat(v || []))

const LEVEL = { Atoms: 'atom', Molecules: 'molecule', Organisms: 'organism' }

const tagOf = (text) => slugOf(String(text)).replaceAll('&', 'and')

/** What a page is tied to: the rows F shows, and the words search finds it by. */
export function tiesOf(name, group) {
  const { meta, title } = pageOf(name)
  const link = links[title] ?? {}
  return [
    ['Is', LEVEL[group] ? [LEVEL[group]] : link.level ? [link.level] : []],
    ['Group', group ? [group] : []],
    ['Drawn with', link.drawnWith ?? []],
    ['Draws it', link.drawnBy ?? []],
    ['Apps', link.apps ?? []],
    ['Related', listOf(meta.related)],
    ['Was', listOf(meta.was)],
  ].filter(([, names]) => names.length)
}

const listed = new Set()
const FOUND = SECTIONS.flatMap((s) => [
  { id: s.id, title: s.label, space: s.id, category: 'Section', href: s.path },
  ...pagesIn(s).filter(({ name }) => !s.components || (!listed.has(name) && listed.add(name))).flatMap(({ name, group }) => {
    const href = hrefOf(s, name)
    const base = { id: `${s.id}-${slugOf(name)}`, title: name, space: s.id, category: group, href }
    if (!s.components) return [base]
    const page = pageOf(name)
    const ties = Object.fromEntries(tiesOf(name, group))
    return [
      { ...base, title: page.title, description: page.description, tags: ['Is', 'Group', 'Drawn with', 'Apps'].flatMap((k) => ties[k] ?? []).map(tagOf), keywords: [...listOf(page.meta?.aka), ...(ties.Was ?? []), ...(ties.Related ?? []), ...(page.parts ?? []), ...page.props.flatMap((p) => p.rows.map((r) => r.prop))] },
      ...page.examples.filter((e) => e.title).map((e) => ({ id: `${base.id}-${e.id}`, title: e.title, hint: page.title, description: e.text, space: s.id, category: 'Examples', href: `${href}#${slugOf(e.title)}` })),
    ]
  }),
])

/** Everything the site's search finds: the sections and the pages, then every example, so of two equal titles the page comes first. */
export const SEARCH = [...FOUND.filter((r) => r.category !== 'Examples'), ...FOUND.filter((r) => r.category === 'Examples')]

const cell = (text) => String(text ?? '').replace(/\|/g, '\\|')
const fence = (lang, code) => `\`\`\`${lang}\n${code}\n\`\`\``

export const installOf = ({ pkg }) => `pnpm add ${pkg} @kolkrabbi/kol-theme`

/** The whole page as markdown: what Copy Page puts on the clipboard. */
export function markdownOf(page) {
  return [
    `# ${page.title}`,
    page.description,
    `## Installation\n\n${fence('bash', installOf(page))}`,
    page.usage && `## Usage\n\n${page.usage}`,
    ...page.examples.map((e, i) => [`## ${e.title ?? (i ? e.id : 'Example')}`, e.text, fence('jsx', e.code)].filter(Boolean).join('\n\n')),
    page.props.length && `## Props\n\n${page.props.map(({ part, rows }) => `### ${part}\n\n| Prop | Type | Default | What it does |\n|---|---|---|---|\n${rows.map((r) => `| ${[r.prop, r.type, r.def, r.desc].map(cell).join(' | ')} |`).join('\n')}`).join('\n\n')}`,
  ].filter(Boolean).join('\n\n')
}
