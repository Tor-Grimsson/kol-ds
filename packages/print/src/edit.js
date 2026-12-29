import { Marked } from 'marked'

const TAG = 'kol-t'
const wrap = (id, html) => (id === undefined || !html ? html : `<${TAG} data-e="${id}">${html}</${TAG}>`)
const NUMBER = /^([A-Z0-9]{1,3}[.)] )/

const editor = new Marked({ renderer: {
  html: ({ text }) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;'),
  heading(t) {
    const html = this.parser.parseInline(t.tokens)
    const n = t.depth === 3 ? NUMBER.exec(html)?.[1] ?? '' : ''
    return `<h${t.depth}>${n}${wrap(t.e, html.slice(n.length))}</h${t.depth}>\n`
  },
  paragraph(t) { return `<p>${wrap(t.e, this.parser.parseInline(t.tokens))}</p>\n` },
  text(t) { return t.tokens ? wrap(t.e, this.parser.parseInline(t.tokens)) : false },
  tablecell(t) {
    const tag = t.header ? 'th' : 'td'
    return `<${tag}${t.align ? ` align="${t.align}"` : ''}>${wrap(t.e, this.parser.parseInline(t.tokens))}</${tag}>\n`
  },
  code(t) { return `<pre><code>${wrap(t.e, t.text.replace(/\n$/, '').replace(/&/g, '&amp;').replace(/</g, '&lt;'))}\n</code></pre>\n` },
} })

const quoted = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const at = (re, src, from) => { re.lastIndex = from; return re.exec(src) }

/**
 * mark: gives every line of text in the markdown an id, and says where it stands in the source.
 * `body` keeps the source's length, so a place in it is a place in the source, `shift` further on.
 */
function mark(body, tokens, shift, spots) {
  const spot = (t, start, end, kind) => { t.e = spots.length; spots.push({ start: start + shift, end: end + shift, kind }) }
  const leaf = (t, from, kind) => {
    const lines = t.text.split('\n').map((l) => quoted(l.trim())).join('[ \\t]*\\n[ \\t>]*')
    const m = lines && at(new RegExp(`(?:[\\s>]*(?:#{1,6}[ \\t]+)?)(${lines})`, 'y'), body, from)
    if (!m) return from
    const end = m.index + m[0].length
    const n = kind === 'heading' && t.depth === 3 ? NUMBER.exec(m[1])?.[1].length ?? 0 : 0
    spot(t, end - m[1].length + n, end, kind)
    return end
  }
  const table = (t, from) => {
    const start = at(/[\s>]*/y, body, from)
    const lines = []
    let pos = start.index + start[0].length
    for (let i = 0; i < t.rows.length + 2; i++) { const end = body.indexOf('\n', pos); const to = end < 0 ? body.length : end; lines.push([pos, to]); pos = to + 1 }
    ;[t.header, null, ...t.rows].forEach((cells, i) => {
      if (!cells) return
      let [p, end] = lines[i]
      const lead = at(/[ \t>]*\|?/y, body, p)
      p += lead[0].length
      for (const c of cells) {
        const m = p <= end && at(/((?:\\.|[^|\n\\])*)(\||$|(?=\n))/y, body, p)
        if (!m) return
        const inner = m[1].trim()
        const s = p + (inner ? m[1].indexOf(inner) : 0)
        if (inner) spot(c, s, s + inner.length, 'cell')
        p = m.index + m[0].length
      }
    })
    return Math.min(pos, body.length)
  }
  const walk = (list, from) => {
    let cur = from
    for (const t of list) {
      if (t.type === 'heading') cur = leaf(t, cur, 'heading')
      else if (t.type === 'paragraph' || (t.type === 'text' && t.tokens)) cur = leaf(t, cur, 'text')
      else if (t.type === 'blockquote') cur = walk(t.tokens, cur)
      else if (t.type === 'table') cur = table(t, cur)
      else if (t.type === 'code') {
        const s = t.codeBlockStyle === 'indented' ? -1 : body.indexOf(t.text, cur)
        if (s >= 0 && t.text) { spot(t, s, s + t.text.length, 'code'); cur = s + t.text.length }
      } else if (t.type === 'list') for (const item of t.items) {
        const m = at(/[\s>]*(?:[*+-]|\d{1,9}[.)])[ \t]*(?:\[[ xX]\][ \t]+)?/y, body, cur)
        if (m) cur = m.index + m[0].length
        cur = walk(item.tokens, cur)
      }
    }
    return cur
  }
  let base = 0
  for (const t of tokens) { walk([t], base); base += t.raw.length }
}

/** editable: a markdown body as HTML whose lines carry `data-e`, the place of each in the source in `spots`. */
export function editable(body, shift, spots) {
  const tokens = editor.lexer(body)
  mark(body, tokens, shift, spots)
  return editor.parser(tokens)
}
export const editableInline = (text, start, spots) => { spots.push({ start, end: start + text.length, kind: 'text' }); return wrap(spots.length - 1, editor.parseInline(text)) }

const SPACE = /[\s\u00a0]+/g
const inline = (node, keys) => [...node.childNodes].map((n) => {
  if (n.nodeType === 3) return n.data.replace(SPACE, ' ')
  if (n.nodeType !== 1) return ''
  const tag = n.localName, inner = () => inline(n, keys)
  const round = (m) => { const t = inner(); const w = t.trim(); return w ? t.replace(w, () => `${m}${w}${m}`) : t }
  if (tag === 'br') return '  \n'
  if (tag === 'strong' || tag === 'b') return round('**')
  if (tag === 'em' || tag === 'i') return round('*')
  if (tag === 'del') return round('~~')
  if (tag === 'code') return `\`${n.textContent}\``
  if (tag === 'a') return `[${inner()}](${n.getAttribute('href')})`
  if (tag === 'img') return `![${n.alt}](${n.getAttribute('src')})`
  if (tag === 'sup' && n.classList.contains('fn')) return `[^${keys[n.textContent.trim() - 1] ?? n.textContent.trim()}]`
  if (n.classList.contains('st')) return `✋ ${inner().trim()}`
  if (n.classList.contains('tag')) return `🅿️ ${inner().trim()}`
  if (n.classList.contains('cp')) return '📍 '
  return inner()
}).join('')

const reads = (md) => { const el = document.createElement('div'); el.innerHTML = editor.parseInline(md.replace(/\[\^[^\]]+\]/g, '')); return el.textContent.replace(SPACE, ' ').trim() }

/** sourceOf: one line of the page, as it now reads, back in markdown. */
export function sourceOf(el, kind, keys = []) {
  if (kind === 'code') return el.textContent.replace(/\n$/, '')
  let md = inline(el, keys).trim()
  const own = el.cloneNode(true)
  own.querySelectorAll('sup.fn').forEach((s) => s.remove())
  if (!own.querySelector('.st, .tag, .cp') && reads(md) !== own.textContent.replace(SPACE, ' ').trim()) {
    const copy = el.cloneNode(true), w = document.createTreeWalker(copy, 4)
    while (w.nextNode()) if (!w.currentNode.parentElement?.closest('code')) w.currentNode.data = w.currentNode.data.replace(/[\\`*_[\]<~&]/g, '\\$&')
    md = inline(copy, keys).trim()
  }
  if (kind === 'text') md = md.replace(/^(#{1,6}\s|[-+*]\s|>|~~~|```)/, '\\$1').replace(/^(\d{1,9})([.)]\s)/, '$1\\$2')
  if (kind === 'cell') md = md.replace(/ {2}\n/g, ' ').replace(/(?<!\\)\|/g, '\\|')
  if (kind === 'heading') md = md.replace(/ {2}\n/g, ' ')
  return md
}
