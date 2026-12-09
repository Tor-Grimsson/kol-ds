/* MARKDOWN BODY — a GFM text drawn in one of kol-theme's markdown sets, the blocks alone: no head, no title, no contents
 * (plan-2026-12-09-folio-cards 5.2). `MarkdownPage` is the whole page on kol-markdown's parser, the research dialect;
 * a vault written in GFM (nested lists, task items, a fence inside an item, bare addresses, HTML) is read by this one.
 * It was folio's own map (apps/folio FolioDocument, retired to _local/retired/178-folio-markdown-map/).
 *
 *   source       the markdown, frontmatter already taken off
 *   variant      the `data-markdown` set: docs | article (folio, research and site are on their way out,
 *                plan-2026-12-08-ds-owns-the-ui 3.5 and 3.6)
 *   renderLink   ({ href, children }) => a node for a link the app keeps in its own routes; nothing returned draws the
 *                link: one into the app (`/…`, `#…`) in place, any other in a new tab
 *   featureOf    (id) => { label, icon, address } for a ```feature fence: the line drawn is the icon, the name, the
 *                address and the icon's name (kol-fxr's Names and icons, plan-2026-12-09-fxr-forks-home 3.9); null draws nothing
 *   codeDark     no longer read (the code block is one build since 2026-12-09, on the app's theme); accepted
 *   className, style and any `data-*` go on the root (folio's `data-family`, its `--kol-md-scale`)
 *
 * A link to an audio, video or PDF file draws its player (kol-component's MediaPlayer, KindPreview), the link's text above
 * it as its name. A fence is a CodeBlock with or without a language; only an indented passage (no fence) reads as text.
 * A list item that holds nothing but a player stands on the column, no marker. */
import { Children, cloneElement, isValidElement } from 'react'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { markdownSet } from './markdownVariants.js'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { CodeBlock, Figure, KindPreview, MediaPlayer, Table } from '@kolkrabbi/kol-component'

const AUDIO = /\.(mp3|wav|m4a|flac|aac|ogg)$/i
const VIDEO = /\.(mp4|mov|webm|m4v)$/i
const PDF = /\.pdf$/i
export const mediaKind = (href = '') => {
  const path = href.split(/[?#]/)[0]
  return AUDIO.test(path) ? 'audio' : VIDEO.test(path) ? 'video' : PDF.test(path) ? 'pdf' : null
}
/* the image as a Figure: the caption from the alt text, a width from the title `"w=300"` */
export function figureOf({ src, alt, title }) {
  const width = /^w=(\d+)$/.exec(title ?? '')?.[1]
  return { src, alt, width, caption: alt || (width ? undefined : title) }
}
export const headingId = (s) => String(s).toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const textOf = (children) => (Array.isArray(children) ? children.map(textOf).join('') : typeof children === 'object' && children ? textOf(children.props?.children) : String(children ?? ''))

/* ONE TABLE (plan-2026-12-09-folio-review-2 1.1): a GFM table drawn as kol-component's Table, `simple`, the part
 * MarkdownPage's tables and kol-workshop's DocTable already are. Its header and rows are read off the table's React
 * children (thead, tbody, their rows and cells), each cell's alignment from its style. The showcase's MDX map draws its
 * tables through this too. */
const kids = (el) => Children.toArray(el?.props?.children).filter(isValidElement)
export function MarkdownTable({ children }) {
  const [head, body] = kids({ props: { children } })
  const headCells = kids(kids(head)[0])
  const columns = headCells.map((c, j) => ({ accessor: `c${j}`, header: c.props.children, wrap: true, align: c.props.style?.textAlign ?? c.props.align }))
  const rows = kids(body).map((tr, i) => Object.fromEntries([['id', i], ...kids(tr).map((td, j) => [`c${j}`, td.props.children])]))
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

/* a code node written with a fence is marked, so the page can tell it from an indented passage */
const markFences = () => (tree, file) => {
  const src = String(file)
  const walk = (n) => {
    if (n.type === 'code' && n.position && /^(`{3,}|~{3,})/.test(src.slice(n.position.start.offset, n.position.start.offset + 4))) (n.data ??= {}).hProperties = { 'data-fence': '' }
    n.children?.forEach(walk)
  }
  walk(tree)
}
const isMedia = (n) => n?.tagName === 'a' && mediaKind(n.properties?.href)
const solid = (n) => (n?.children ?? []).filter((c) => !(c.type === 'text' && !c.value.trim()))
/* the item holds one player and nothing else (the link alone, or alone in its paragraph) */
const onlyPlayer = (li) => { const c = solid(li); return c.length === 1 && (isMedia(c[0]) || (c[0].tagName === 'p' && solid(c[0]).length === 1 && isMedia(solid(c[0])[0]))) }

/* A CALLOUT (plan-2026-12-08-ds-owns-the-ui 3.1, kol-fxr's docs): a quote that opens with `[!NOTE]`, `[!TIP]` or
 * `[!WARNING]` is a filled block with an icon and its name, the marker taken out of the text. Any other quote is a quote. */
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
/* a set may name its own link ink, link rule, list marker and quote rule (docs does: the text's ink, not the accent) */
const LINK = 'text-[color:var(--kol-md-link-ink,var(--kol-accent-primary))] decoration-[color:var(--kol-md-link-rule,currentColor)] underline decoration-1 underline-offset-2 hover:decoration-2'
const HEAD = 'scroll-mt-6 [&_a]:text-inherit [&_a]:no-underline'
const WIDE = 'w-full max-w-panel justify-self-center'
const mapOf = ({ renderLink, codeDark, featureOf }) => ({
  /* the page's own title is the app's; a `#` in the text is a section */
  h1: ({ children }) => <h2 id={headingId(textOf(children))} className={HEAD}>{children}</h2>,
  h2: ({ children }) => <h2 id={headingId(textOf(children))} className={HEAD}>{children}</h2>,
  h3: ({ children }) => <h3 id={headingId(textOf(children))} className={HEAD}>{children}</h3>,
  h4: ({ children }) => <h4 className="text-[color:var(--kol-oq-64)]">{children}</h4>,
  /* the indent is the item's (18, what 1.5em of the page's 12 gave the list), so an item without a marker starts on the column */
  ul: ({ children, className }) => <ul className={`flex flex-col gap-[0.5em] pl-0 marker:text-[color:var(--kol-md-marker,var(--kol-accent-primary))] ${/contains-task-list/.test(className ?? '') ? 'list-none' : 'list-disc'}`}>{children}</ul>,
  ol: ({ children }) => <ol className="flex list-decimal flex-col gap-[0.5em] pl-0 marker:font-semibold marker:text-[color:var(--kol-md-marker,var(--kol-accent-primary))]">{children}</ol>,
  li: ({ node, children, className }) => <li className={onlyPlayer(node) ? 'list-none' : /task-list-item/.test(className ?? '') ? 'list-none [&>input]:mr-2' : 'ml-4.5'}>{children}</li>,
  blockquote: Quote,
  a: ({ href = '', children }) => mediaKind(href) ? <Player href={href}>{children}</Player>
    : renderLink?.({ href, children }) ?? (/^[/#]/.test(href) ? <a href={href} className={LINK}>{children}</a>
      : <a href={href} target="_blank" rel="noreferrer" className={LINK}>{children}</a>),
  strong: ({ children }) => <b className="font-bold">{children}</b>,
  hr: () => <hr className="border-[color:var(--kol-ui-line)]" />,
  img: (props) => <Figure {...figureOf(props)} />,
  /* a paragraph that only holds an image is the figure itself; one holding a player is a block (its boxes are not
     allowed inside a <p>) */
  p: ({ node, children }) => (node?.children?.length === 1 && node.children[0].tagName === 'img' ? <>{children}</>
    : node?.children?.some(isMedia) ? <div className="flex flex-col">{children}</div> : <p>{children}</p>),
  table: MarkdownTable,
  pre: ({ children }) => {
    const code = Array.isArray(children) ? children[0] : children
    if (featureOf && /language-feature\b/.test(code?.props?.className ?? '')) return <Feature f={featureOf([].concat(code.props.children ?? '').join('').trim())} />
    if (code?.props?.['data-fence'] === undefined) return <div data-wide className={`${WIDE} whitespace-pre-wrap break-words bg-[color:var(--kol-ui-field)] p-5`}>{children}</div>
    return <CodeBlock language={/language-([\w-]+)/.exec(code.props.className ?? '')?.[1] ?? 'text'} code={[].concat(code.props.children ?? '').join('').replace(/\n$/, '')} />
  },
  /* inline code is the bare element: its chip is kol-theme's, the one rule `.kol-doc-code-inline` and `.kol-prose code`
     share, and its type the markdown set's */
})

/* a feature's identity line: the glyph, the name, the address and the icon's name */
function Feature({ f }) {
  if (!f) return null
  return (
    <p data-docs-feature={f.address} className="flex flex-wrap items-center gap-3">
      <IconLoader name={f.icon} size={18} /><b className="font-bold">{f.label}</b><code>{f.address}</code><code>{f.icon}</code>
    </p>
  )
}

export default function MarkdownBody({ source = '', variant = 'article', renderLink, featureOf, codeDark = false, className = '', ...rest }) {
  return (
    <div data-markdown={markdownSet(variant)} className={`flex flex-col break-words ${className}`} {...rest}>
      <Markdown remarkPlugins={[remarkGfm, markFences]} components={mapOf({ renderLink, codeDark, featureOf })}>{source}</Markdown>
    </div>
  )
}
