import { useEffect, useMemo, useState } from 'react'
import { CommandOverlay } from '@kolkrabbi/kol-component'
import { formsText, headingId } from '@kolkrabbi/kol-framework'
import { createSearch, highlightRanges, norm } from '@kolkrabbi/kol-search'

/* taxonomy-ok: organism, a docs site's search window, on kol-component's CommandOverlay and kol-search's engine */

const plain = (md) => formsText(md.replace(/<[^>]+>/g, ' ')).replace(/!\[\[([^\]]+)\]\]/g, '$1').replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
  .replace(/^\s*(`{3,}.*|\|?[\s:|-]+\|?|>\s?\[!\w+\])$/gm, ' ').replace(/^\s*(#{1,6}|>|[-*+]|\d+\.)\s+/gm, '').replace(/\*\*|__|`/g, '').replace(/\|/g, ' ').replace(/\s+/g, ' ').trim()

/** A page's text cut at its second and third level headings: `[{ id, title, body }]`, the text before the first with no id. */
function partsIn(source = '') {
  const parts = [{ id: null, title: '', lines: [] }], seen = new Set()
  let fence = false
  for (const line of source.split('\n')) {
    if (/^\s*(```|~~~)/.test(line)) fence = !fence
    const h = !fence && /^#{2,3}\s+(.+?)\s*#*$/.exec(line)
    if (!h) { parts.at(-1).lines.push(line); continue }
    const title = plain(h[1]), id = headingId(title)
    if (seen.has(id)) parts.at(-1).lines.push(title)
    else { seen.add(id); parts.push({ id, title, lines: [] }) }
  }
  return parts.map(({ id, title, lines }) => ({ id, title, body: plain(lines.join('\n')) }))
}

const NONE = []

function modelOf(sections, unlisted) {
  const listed = sections.flatMap((s) => s.groups.flatMap((g) => g.pages.map((page) => ({ page, place: g.title }))))
  const pages = [], parts = []
  for (const { page, place } of [...listed, ...unlisted.map((page) => ({ page }))]) {
    const cut = partsIn(page.source)
    pages.push({ id: page.href, href: page.href, title: page.title, description: page.description, place, body: cut.map((p) => `${p.title} ${p.body}`).join(' ') })
    for (const p of cut) if (p.id) parts.push({ id: `${page.href}#${p.id}`, href: `${page.href}#${p.id}`, page: page.href, title: p.title, place: page.title, body: p.body })
  }
  return createSearch({ types: [{ id: 'pages', label: 'Pages', items: pages }, { id: 'parts', label: 'Headings', items: parts }] })
}

const around = (body, terms) => {
  const text = norm(body), said = text.indexOf(norm(terms.join(' ')))
  const at = said >= 0 ? said : Math.min(...terms.map((t) => text.indexOf(norm(t))).filter((n) => n >= 0))
  if (!Number.isFinite(at)) return body.slice(0, 140)
  const from = at > 24 ? body.indexOf(' ', at - 24) + 1 : 0
  return `${from ? '…' : ''}${body.slice(from, from + 140)}${body.length > from + 140 ? '…' : ''}`
}

/**
 * DocsSearch: A docs site's search. It reads every page's title, description, headings and text, and a hit goes to the
 * page or to the heading it stands under. Empty, it lists the first page of each group. `DocsSite` draws it.
 *
 * @param {boolean}  open
 * @param {Function} onClose
 * @param {Array}    sections    `DocsSite`'s
 * @param {Array}    [unlisted]  `DocsSite`'s
 * @param {Function} onGo        `(href)`
 */
export default function DocsSearch({ open, onClose, sections, unlisted = NONE, onGo }) {
  const [q, setQ] = useState('')
  const [active, setActive] = useState(0)
  const [read, setRead] = useState(open)
  useEffect(() => { if (open) { setRead(true); setQ(''); setActive(0) } }, [open])
  const model = useMemo(() => (read ? modelOf(sections, unlisted) : null), [read, sections, unlisted])
  const results = useMemo(() => {
    if (!model || !q.trim()) return []
    const terms = q.trim().split(/\s+/).filter((t) => !t.startsWith('-')).map((t) => t.replace(/"/g, '')).filter(Boolean)
    const hits = model.top({ q }, 60)
    const under = new Set(hits.filter((h) => h.type.id === 'parts').map((h) => h.item.page))
    const whole = norm(terms.join(' ')), says = (h) => terms.length > 1 && norm(`${h.item.title} ${h.item.description ?? ''} ${h.item.body}`).includes(whole)
    const named = (h) => terms.every((t) => h.reasons.some((r) => r.field !== 'body' && norm(r.term) === norm(t)))
    return hits.filter((h) => h.type.id === 'parts' || !under.has(h.item.id) || named(h)).sort((a, b) => says(b) - says(a)).slice(0, 30).map(({ item, type, reasons, highlights }) => {
      const body = reasons.some((r) => r.field === 'body') ? around(item.body, terms) : item.description
      return { id: `${type.id}/${item.id}`, label: item.title, highlights: highlights.title, hint: item.place && `in ${item.place}`, href: item.href, ...(body && { body, bodyHighlights: highlightRanges(body, terms) }) }
    })
  }, [model, q])
  const first = useMemo(() => sections.flatMap((s) => s.groups.map((g) => ({ id: g.pages[0].href, label: g.title, group: s.label, href: g.pages[0].href }))), [sections])
  return (
    <CommandOverlay open={open} onClose={onClose} aria-label="Search the docs" placeholder="Search the docs" query={q} onQueryChange={(v) => { setQ(v); setActive(0) }}
      results={results} suggestions={first} active={active} onActive={setActive} onSelect={(row) => { onClose(); onGo(row.href) }}
      empty={q.trim() && !results.length ? `Nothing in the docs matches “${q.trim()}”.` : null} />
  )
}
