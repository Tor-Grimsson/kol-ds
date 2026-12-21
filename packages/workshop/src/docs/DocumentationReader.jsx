import { Fragment, useContext, useEffect, useMemo, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { CodeBlock, Divider, IconLoader, Table, useScrollSpy } from '@kolkrabbi/kol-component'
import { ShellTocContext, RightRail, SHELL_SCROLL_ROOT } from '@kolkrabbi/kol-shell'
import { useTagMode } from '../tags/index.js'
import TagPath from '../tags/TagPath.jsx'
import { parseDocsMarkdown, isIndexFile } from '@kolkrabbi/kol-markdown'
import { buildTagCounts } from '@kolkrabbi/kol-markdown'
import { fileLabel } from '@kolkrabbi/kol-markdown'
import DocsHeader from './DocsHeader.jsx'
import DocsArticle from './DocsArticle.jsx'
import DocsFrontmatter from './DocsFrontmatter.jsx'
import { DocSection } from './DocKit.jsx'
import { renderInlineTokens } from './render-tokens.jsx'

const DocReaderSidebar = ({ toc, allTags, related, docId, docsIndexHref, componentsHref, docFilePath, topTags = [] }) => {
  const navigate = useNavigate()
  const { openTagMode } = useTagMode()
  const activeId = useScrollSpy((toc ?? []).map((h) => h.id), { root: SHELL_SCROLL_ROOT })

  const actions = [
    { id: 'back', label: 'Back', icon: <IconLoader name="arrow-left" size={14} />, onClick: () => navigate(-1) },
    { id: 'docs', label: 'All documentation', icon: <IconLoader name="book-open" size={14} />, to: docsIndexHref },
    { id: 'components', label: 'View components', icon: <IconLoader name="grid" size={14} />, to: componentsHref },
    { id: 'copy', label: 'Copy path', icon: <IconLoader name="copy" size={14} />, onClick: () => navigator.clipboard.writeText(docFilePath(docId)) },
    { id: 'graph', label: 'Graph view', icon: <IconLoader name="polygon" size={14} />, onClick: () => openTagMode(null, { view: 'graph' }) },
  ]

  return (
    <RightRail
      toc={toc}
      activeId={activeId}
      related={related}
      actions={actions}
      topTags={topTags}
      tags={allTags}
      renderTag={(tag) => <TagPath tag={tag} />}
      onTagClick={(tag) => openTagMode(tag)}
      icon={IconLoader}
    />
  )
}

/**
 * DocumentationReader — the docs render surface, decoupled from Vite.
 *
 * The monorepo original re-declared its own `import.meta.glob('@docs/…')` and
 * hardcoded `/workshop/*` routes. Both are lifted OUT here: the raw markdown
 * modules + the inventory arrive as props, and every route is derived from
 * `docHref` / `routes`, so this package stays bundler- and route-agnostic.
 *
 * @param {Object}   props
 * @param {Array}    props.inventory  Doc inventory (was `documentationInventory`).
 * @param {Object}   props.modules    Map of `path -> raw markdown string` (was the
 *                                    `import.meta.glob` result). The consuming app
 *                                    supplies its own glob.
 * @param {Function} props.docHref    (id) => route for a single doc. Default
 *                                    `(id) => \`/docs/${id}\``.
 * @param {Object}   props.routes     Config for the remaining routes/paths:
 *   @param {string}   routes.docsIndex   "all documentation" link (default `/docs`).
 *   @param {string}   routes.components  "view components" link (default `/components`).
 *   @param {Function} routes.tagHref     (tag) => href for hashtag pills
 *                                        (default `/docs?tag=…`).
 *   @param {Function} routes.docFilePath (id) => on-disk path copied to clipboard
 *                                        (default `docs/documentation/${id}.md`).
 * @param {string}   [props.docId]        render this doc instead of the route's `:docId` — a
 *                                        HOME renders its markdown at the space's own URL
 *                                        (2026-09-30, the names audit: every level has a home).
 * @param {boolean}  [props.showFrontmatter=true]  the frontmatter panel; a home hides it by
 *                                        default and the consumer toggles it.
 * @param {Object}   [props.fields]       per-key frontmatter config, handed to DocsFrontmatter:
 *                                        `{ [key]: { label, icon, order, hidden, render } }`
 * @param {node}     [props.actions]      the page's own actions (a button to the live app),
 *                                        rendered under the title and before the intro; absent,
 *                                        nothing (2026-10-05, kol-website /workshop)
 * @param {Object}   [props.blocks]       a consumer's own drawing for a block type — `{ [type]: (block, ctx) => node | null }`,
 *                                        `ctx` `{ docId, file, metadata, key }`. Asked first; a missing entry or `null` falls
 *                                        through to the reader's own (ReaderBlockRenderers, kol-hq 2026-10-29 — a ref card's
 *                                        keys table drawn as keycaps). The views are the consumer's; the reader adds none
 */
const DocumentationReader = ({
  inventory = [],
  modules = {},
  docHref = (id) => `/docs/${id}`,
  routes = {},
  docId: docIdProp,
  showFrontmatter = true,
  fields,
  actions,
  blocks: blockRenderers,
  rail = true,
}) => {
  const {
    docsIndex = '/docs',
    components = '/components',
    tagHref = (tag) => `/docs?tag=${encodeURIComponent(tag)}`,
    docFilePath = (id) => `docs/documentation/${id}.md`
  } = routes

  const { docId: routeDocId } = useParams()
  const docId = docIdProp ?? routeDocId
  const setTocContent = useContext(ShellTocContext)
  const { openTagMode } = useTagMode()

  const knownDocIds = useMemo(
    () => new Set(inventory.map((d) => d.id)),
    [inventory]
  )

  const resolveDocLink = (url) => {
    if (!url || !url.includes('.md')) return null
    const [pathPart, anchor] = url.split('#')
    const segs = pathPart.split('/')
    const basename = segs.pop().replace(/\.md$/, '')
    const parentDir = segs.filter((s) => s && s !== '.' && s !== '..').pop()
    const id = knownDocIds.has(basename)
      ? basename
      : parentDir && knownDocIds.has(`${parentDir}-${basename}`)
        ? `${parentDir}-${basename}`
        : null
    if (!id) return null
    const route = docHref(id)
    return anchor ? `${route}#${anchor}` : route
  }

  const renderTokens = (tokens, tokenKey) =>
    renderInlineTokens(tokens, tokenKey, resolveDocLink, tagHref, openTagMode)

  const renderBlock = (block, blockKey) => {
    const own = blockRenderers?.[block.type]?.(block, { docId, file: doc?.file, metadata: doc?.metadata, key: blockKey })
    return own != null ? <Fragment key={blockKey}>{own}</Fragment> : renderOwnBlock(block, blockKey)
  }
  const renderOwnBlock = (block, blockKey) => {
    switch (block.type) {
      case 'paragraph':
        return (
          <p key={blockKey} className="kol-doc-body">
            {block.tokens ? renderTokens(block.tokens, blockKey) : block.content}
          </p>
        )
      case 'heading3':
        return (
          <h3 key={blockKey} id={block.id} className="kol-sans-heading-05 text-emphasis scroll-mt-20 mt-2">
            {block.content}
          </h3>
        )
      case 'heading4':
        return (
          <h4 key={blockKey} id={block.id} className="kol-sans-heading-05 font-normal text-emphasis scroll-mt-20">
            {block.content}
          </h4>
        )
      case 'list': {
        const ListComponent = block.ordered ? 'ol' : 'ul'
        const listClass = `flex ${block.ordered ? 'list-decimal' : 'list-disc'} flex-col gap-2 pl-5 kol-doc-body`
        return block.items ? (
          <ListComponent key={blockKey} className={listClass}>
            {block.items.map((item, itemIndex) => (
              <li key={itemIndex}>
                {item.tokens ? renderTokens(item.tokens, `${blockKey}-item-${itemIndex}`) : item.content || item}
              </li>
            ))}
          </ListComponent>
        ) : null
      }
      case 'blockquote':
        return (
          <blockquote key={blockKey} className="docs-callout kol-doc-body">
            {block.tokens ? renderTokens(block.tokens, blockKey) : block.content}
          </blockquote>
        )
      case 'divider':
        return <Divider key={blockKey} className="docs-divider" opacity="12" />
      case 'code':
        return (
          <div key={blockKey} className="max-w-[var(--kol-content-panel)]">
            <CodeBlock code={block.lines.join('\n')} language={block.lang} />
          </div>
        )
      case 'table':
        return (
          <div key={blockKey} className="max-w-[var(--kol-content-panel)]">
            <Table
              variant="simple"
              columns={block.headers.map((header, i) => ({
                accessor: `c${i}`,
                header,
                className: block.rows.some((row) => {
                  const text = String(row[i]?.content ?? '')
                  return text.split(/\s+/).filter(Boolean).length > 3 || text.length > 24
                })
                  ? 'kol-doc-table-copy'
                  : 'kol-doc-table-token',
              }))}
              rows={block.rows.map((row, rowIndex) => ({
                id: rowIndex,
                ...Object.fromEntries(row.map((cell, cellIndex) => [
                  `c${cellIndex}`,
                  cell.tokens ? renderTokens(cell.tokens, `${blockKey}-row-${rowIndex}-cell-${cellIndex}`) : cell.content,
                ])),
              }))}
              className="kol-doc-table"
            />
          </div>
        )
      default:
        return null
    }
  }

  const doc = useMemo(() => {
    return inventory.find((d) => d.id === docId)
  }, [inventory, docId])

  const rawMarkdown = useMemo(() => {
    if (!doc) return null
    const byFile = doc.file && Object.keys(modules).find((p) => p.endsWith(doc.file))
    if (byFile) return modules[byFile]
    const path = Object.keys(modules).find((p) => {
      if (isIndexFile(docId)) {
        const folderMatch = docId.match(/^(\d+-[a-z-]+)-index$/)
        const nestedMatch = docId.match(/^([a-z]+)-index$/)
        if (folderMatch) {
          return p.includes(`/${folderMatch[1]}/index.md`)
        } else if (nestedMatch) {
          return p.includes(`/${nestedMatch[1]}/index.md`)
        }
      }
      return p.endsWith(`${docId}.md`)
    })
    return path ? modules[path] : null
  }, [doc, docId, modules])

  const { sections, toc, introBlocks, inlineTags } = useMemo(() => {
    if (!rawMarkdown) return { sections: [], toc: [], introBlocks: [], inlineTags: [] }
    const parsed = parseDocsMarkdown(rawMarkdown)
    return { sections: parsed.sections, toc: parsed.toc, introBlocks: parsed.introBlocks, inlineTags: parsed.inlineTags }
  }, [rawMarkdown])

  const topTags = useMemo(() => buildTagCounts(inventory).slice(0, 12), [inventory])

  const allTags = useMemo(() => {
    const frontmatterTags = doc?.metadata?.tags || []
    return [...new Set([...frontmatterTags, ...inlineTags])]
  }, [doc, inlineTags])

  const docTitle = useMemo(() => {
    const h1Block = introBlocks.find((block) => block.type === 'heading1')
    return h1Block?.content || null
  }, [introBlocks])

  const related = useMemo(() => {
    const entries = doc?.metadata?.related
    if (!Array.isArray(entries) || !doc?.file) return []
    return entries
      .map((entry) => {
        const m = /\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/.exec(String(entry))
        const target = (m ? m[1] : String(entry)).trim()
        const display = (m?.[2] || target.split('/').pop().replace(/\.md$/, '')).trim()
        const segs = doc.file.split('/').slice(0, -1)
        for (const seg of target.replace(/\.md$/, '').split('/')) {
          if (seg === '..') segs.pop()
          else if (seg && seg !== '.') segs.push(seg)
        }
        const full = segs.join('/')
        const basename = target.split('/').pop().replace(/\.md$/, '')
        const hit =
          inventory.find((d) => d.file.replace(/\.md$/, '') === full) ??
          inventory.find((d) => d.file.replace(/\.md$/, '').toLowerCase() === `${full}/index`.toLowerCase()) ??
          inventory.find((d) => d.id === basename)
        return hit ? { id: hit.id, href: docHref(hit.id), label: fileLabel(hit.file) || display } : null
      })
      .filter(Boolean)
  }, [doc, inventory, docHref])

  useEffect(() => {
    if (!setTocContent || !rail) return undefined
    setTocContent(
      <DocReaderSidebar
        key={docId}
        toc={docTitle ? [{ id: 'page-top', label: docTitle }, ...toc] : toc}
        allTags={allTags}
        topTags={topTags}
        related={related}
        docId={docId}
        docsIndexHref={docsIndex}
        componentsHref={components}
        docFilePath={docFilePath}
      />
    )
    return () => setTocContent(null)
  }, [rail, setTocContent, docId, docTitle, toc, allTags, topTags, related, docsIndex, components, docFilePath])

  if (!doc) {
    return (
      <div className="max-w-[var(--kol-content-panel)] py-16">
        <DocsHeader title="Document Not Found" subtitle={`Could not find document: ${docId}`} />
        <p className="kol-mono-12 mt-6">
          <Link to={docsIndex} className="text-accent-primary">
            ← Back to documentation
          </Link>
        </p>
      </div>
    )
  }

  return (
    <DocsArticle>
        {showFrontmatter && <DocsFrontmatter metadata={doc.metadata} docId={docId} fields={fields} />}
        {docTitle && (
          <h1 id="page-top" className="kol-doc-heading scroll-mt-20">{docTitle}</h1>
        )}
        {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
        {introBlocks.filter(b => b.type !== 'heading1').map((block, index) =>
          renderBlock(block, `intro-${block.type}-${index}`)
        )}

        {sections.map(({ heading, id, blocks }) => (
          <DocSection key={id} id={id} title={heading}>
            {blocks.map((block, index) => renderBlock(block, `${id}-${block.type}-${index}`))}
          </DocSection>
        ))}
      </DocsArticle>
  )
}

export default DocumentationReader
