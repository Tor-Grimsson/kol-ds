import { Children, cloneElement, isValidElement, useMemo, useRef } from 'react'
import Markdown, { defaultUrlTransform } from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { markdownSet } from './markdownVariants.js'
import { remarkForms } from './markdownForms.js'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { CodeBlock, Figure, Kbd, KindPreview, MediaPlayer, Table } from '@kolkrabbi/kol-component'

const AUDIO = /\.(mp3|wav|m4a|flac|aac|ogg)$/i
const VIDEO = /\.(mp4|mov|webm|m4v)$/i
const PDF = /\.pdf$/i
export const mediaKind = (href = '') => {
  const path = href.split(/[?#]/)[0]
  return AUDIO.test(path) ? 'audio' : VIDEO.test(path) ? 'video' : PDF.test(path) ? 'pdf' : null
}
export function figureOf({ src, alt, title }) {
  const width = /^w=(\d+)$/.exec(title ?? '')?.[1]
  return { src, alt, width, caption: alt || (width ? undefined : title) }
}
export const headingId = (s) => String(s).toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const textOf = (children) => (Array.isArray(children) ? children.map(textOf).join('') : typeof children === 'object' && children ? textOf(children.props?.children) : String(children ?? ''))

const kids = (el) => Children.toArray(el?.props?.children).filter(isValidElement)
const KEY_SEP = new Set(['\u00b7', '/', '\u2192', ','])
const KEY = /^(pfx|§|(?:[CMS]|alt|ctrl|cmd|opt|shift)-\S+|[⌘⌥⌃⇧]\S*|esc|tab|enter|ret|return|space|bs|del|ctrl|cmd|opt|alt|shift|up|down|left|right|f\d{1,2}|\S(?:\u2013\S)?)$/i
const keysOf = (text) => {
  const words = text.trim().split(/\s+/).filter(Boolean)
  return words.some((w) => !KEY_SEP.has(w)) && words.every((w) => KEY_SEP.has(w) || KEY.test(w)) ? words : null
}
const KeysCell = ({ children }) => {
  const words = keysOf(textOf(children))
  if (!words) return children
  return <span className="inline-flex flex-wrap items-center gap-1" data-keys>{words.map((w, i) => (KEY_SEP.has(w) ? <span key={i} className="text-oq-48">{w}</span> : <Kbd key={i} aria-hidden={false}>{w}</Kbd>))}</span>
}

export function MarkdownTable({ children }) {
  const [head, body] = kids({ props: { children } })
  const headCells = kids(kids(head)[0])
  const columns = headCells.map((c, j) => ({ accessor: `c${j}`, header: c.props.children, wrap: true, align: c.props.style?.textAlign ?? c.props.align }))
  const keys = /^keys$/i.test(textOf(headCells[0]?.props.children).trim())
  const rows = kids(body).map((tr, i) => Object.fromEntries([['id', i], ...kids(tr).map((td, j) => [`c${j}`, keys && j === 0 ? <KeysCell>{td.props.children}</KeysCell> : td.props.children])]))
  return <div data-wide className="w-full overflow-x-auto"><Table variant="simple" columns={columns} rows={rows} /></div>
}

function Player({ href, children }) {
  const kind = mediaKind(href)
  return (
    <span className="my-[0.5em] flex flex-col gap-1.5">
      <span className="text-[0.8em] text-[color:var(--kol-oq-64)]">{children}</span>
      {kind === 'pdf' ? <a href={href} target="_blank" rel="noreferrer" className="block aspect-[1/1.414] w-full max-w-60"><KindPreview o={{ key: href, url: href }} fit="tile" /></a>
        : <MediaPlayer variant={kind} docked src={href} ext={href.split(/[?#]/)[0].split('.').pop()} preload={kind === 'video' ? 'metadata' : 'none'} className={kind === 'video' ? 'w-full overflow-hidden rounded-[var(--kol-radius-8)]' : 'w-full'} />}
    </span>
  )
}

const markFences = () => (tree, file) => {
  const src = String(file)
  const walk = (n) => {
    if (n.type === 'code' && n.position && /^(`{3,}|~{3,})/.test(src.slice(n.position.start.offset, n.position.start.offset + 4))) ((n.data ??= {}).hProperties ??= {})['data-fence'] = ''
    n.children?.forEach(walk)
  }
  walk(tree)
}
const isMedia = (n) => n?.tagName === 'a' && mediaKind(n.properties?.href)
const solid = (n) => (n?.children ?? []).filter((c) => !(c.type === 'text' && !c.value.trim()))
const onlyPlayer = (li) => { const c = solid(li); return c.length === 1 && (isMedia(c[0]) || (c[0].tagName === 'p' && solid(c[0]).length === 1 && isMedia(solid(c[0])[0]))) }

const CALLOUT = { NOTE: ['info', 'Note'], TIP: ['sparkle', 'Tip'], WARNING: ['alert-triangle', 'Warning'] }
export function calloutOf(children) {
  const kids = Children.toArray(children)
  const i = kids.findIndex(isValidElement)
  if (i < 0) return null
  const inner = Children.toArray(kids[i].props.children)
  const m = typeof inner[0] === 'string' && /^\[!(NOTE|TIP|WARNING)\]\s*/i.exec(inner[0])
  if (!m) return null
  inner[0] = inner[0].slice(m[0].length)
  const first = inner[0] || inner.length > 1 ? [cloneElement(kids[i], {}, ...inner)] : []
  return { kind: m[1].toUpperCase(), body: [...first, ...kids.slice(i + 1)] }
}
function Quote({ children }) {
  const c = calloutOf(children)
  if (!c) return <blockquote className="flex flex-col gap-4 border-l-3 border-[color:var(--kol-md-quote-rule,var(--kol-accent-primary))] py-1 pl-6">{children}</blockquote>
  return (
    <aside data-callout={c.kind.toLowerCase()} className="my-5 flex gap-3 rounded-[var(--kol-radius-lg)] bg-[var(--kol-ui-field)] px-4 py-3 text-fg-emphasis [&_p:last-child]:mb-0">
      <IconLoader name={CALLOUT[c.kind][0]} size={18} className={`mt-[3px] shrink-0 ${c.kind === 'WARNING' ? 'text-fg-emphasis' : 'text-oq-48'}`} />
      <div className="min-w-0"><p className="font-semibold">{CALLOUT[c.kind][1]}</p>{c.body}</div>
    </aside>
  )
}
const LINK = 'text-[color:var(--kol-md-link-ink,var(--kol-accent-primary))] decoration-[color:var(--kol-md-link-rule,currentColor)] underline decoration-1 underline-offset-2 hover:decoration-2'
const HEAD = 'scroll-mt-6 [&_a]:text-inherit [&_a]:no-underline'
const WIDE = 'w-full max-w-panel justify-self-center'
const mapOf = (host) => ({
  h1: ({ children }) => <h2 id={headingId(textOf(children))} className={HEAD}>{children}</h2>,
  h2: ({ children }) => <h2 id={headingId(textOf(children))} className={HEAD}>{children}</h2>,
  h3: ({ children }) => <h3 id={headingId(textOf(children))} className={HEAD}>{children}</h3>,
  h4: ({ children }) => <h4 className="text-[color:var(--kol-oq-64)]">{children}</h4>,
  ul: ({ children, className }) => <ul className={`flex flex-col gap-[0.5em] pl-0 marker:text-[color:var(--kol-md-marker,var(--kol-accent-primary))] ${/contains-task-list/.test(className ?? '') ? 'list-none' : 'list-disc'}`}>{children}</ul>,
  ol: ({ children }) => <ol className="flex list-decimal flex-col gap-[0.5em] pl-0 marker:font-semibold marker:text-[color:var(--kol-md-marker,var(--kol-accent-primary))]">{children}</ol>,
  li: ({ node, children, className }) => <li className={onlyPlayer(node) ? 'list-none' : /task-list-item/.test(className ?? '') ? 'list-none [&>input]:mr-2' : 'ml-4.5'}>{children}</li>,
  blockquote: Quote,
  a: ({ href = '', children }) => {
    if (mediaKind(href)) return <Player href={href}>{children}</Player>
    const { renderLink, linkComponent: Link } = host.current
    const own = renderLink?.({ href, children })
    if (own != null) return own
    if (Link && /^\/(?!\/)/.test(href)) return <Link to={href} className={LINK}>{children}</Link>
    return /^[/#]/.test(href) ? <a href={href} className={LINK}>{children}</a>
      : <a href={href} target="_blank" rel="noreferrer" className={LINK}>{children}</a>
  },
  mark: ({ node, children, ...rest }) => <mark className="rounded-xs bg-accent-tint text-inherit" {...rest}>{children}</mark>,
  strong: ({ children }) => <b className="font-bold">{children}</b>,
  hr: () => <hr className="border-[color:var(--kol-ui-line)]" />,
  img: (props) => <Figure {...figureOf(props)} />,
  p: ({ node, children }) => (node?.children?.length === 1 && node.children[0].tagName === 'img' ? <>{children}</>
    : node?.children?.some(isMedia) ? <div className="flex flex-col">{children}</div> : <p>{children}</p>),
  table: MarkdownTable,
  pre: ({ children }) => {
    const { featureOf, blocks } = host.current
    const code = Array.isArray(children) ? children[0] : children
    if (blocks && code?.props?.['data-block'] !== undefined) return <Block name={code.props['data-block']} source={[].concat(code.props.children ?? '').join('').replace(/\n$/, '')} blocks={blocks} />
    if (featureOf && /language-feature\b/.test(code?.props?.className ?? '')) return <Feature f={featureOf([].concat(code.props.children ?? '').join('').trim())} />
    if (code?.props?.['data-fence'] === undefined) return <div data-wide className={`${WIDE} whitespace-pre-wrap break-words bg-[color:var(--kol-ui-field)] p-5`}>{children}</div>
    return <CodeBlock language={/language-([\w-]+)/.exec(code.props.className ?? '')?.[1] ?? 'text'} code={[].concat(code.props.children ?? '').join('').replace(/\n$/, '')} />
  },
})

function Feature({ f }) {
  if (!f) return null
  return (
    <p data-docs-feature={f.address} className="flex flex-wrap items-center gap-3">
      <IconLoader name={f.icon} size={18} /><b className="font-bold">{f.label}</b><code>{f.address}</code><code>{f.icon}</code>
    </p>
  )
}

function Block({ name, source, blocks }) {
  if (!Object.hasOwn(blocks, name)) return <p><mark data-unresolved={name} className="rounded-xs bg-accent-tint text-inherit">{`block ${name}`}</mark></p>
  const Part = blocks[name]
  return <Part source={source} />
}

const keepResolved = (url, key, node) => (node.properties['data-resolved'] === undefined ? defaultUrlTransform(url) : url)

/**
 * MarkdownBody: A markdown text drawn as its blocks. There is no page head or contents around it.
 *
 * @param {string}   [source='']          the markdown, without its frontmatter
 * @param {string}   [variant='article']  the reading style: `article`, `research`, `docs` or `workshop`
 * @param {Function} [renderLink]         `({ href, children }) => node`, for links that stay in the app; nothing leaves the link as it is
 * @param {ElementType} [linkComponent]   a router's Link, given `to`, for the links that start with `/`; `renderLink` comes first
 * @param {Function} [resolve]            `({ name, heading, embed }) => address`, for `[[page#heading|label]]` and `![[picture.png|caption]]`; an answer of nothing draws the form as marked text with `data-unresolved`. Without `resolve` both stay plain text
 * @param {Object}   [blocks]             `{ name: Component }`; a fence opened with `block name` draws that component in its place, with the fence's lines as `source`. A name that is not here draws as marked text with `data-unresolved`
 * @param {Function} [featureOf]          `(address) => ({ icon, label, address })`, for a `feature` fence
 * @param {string}   [className]          extra classes
 */
export default function MarkdownBody({ source = '', variant = 'article', renderLink, linkComponent, resolve, blocks, featureOf, codeDark = false, className = '', ...rest }) {
  const host = useRef(null)
  host.current = { renderLink, linkComponent, codeDark, featureOf, blocks }
  const components = useMemo(() => mapOf(host), [])
  return (
    <div data-markdown={markdownSet(variant)} className={`flex flex-col break-words ${className}`} {...rest}>
      <Markdown remarkPlugins={[remarkGfm, markFences, [remarkForms, { resolve, blocks }]]} urlTransform={keepResolved} components={components}>{source}</Markdown>
    </div>
  )
}
