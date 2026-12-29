const FORM = /(?<!\\|\\!)(!?)\[\[([^[\]|#\n]*?)(?:#([^[\]|\n]*?))?(?:\\?\|([^[\]\n]*))?\]\]/g
const FENCE = /^((?:[ \t]*(?:>|[-*+](?=[ \t])|\d+[.)](?=[ \t])))*[ \t]*)(`{3,}(?=[^`]*$)|~{3,})[ \t]*(.*)$/
const INLINE_CODE = /(?<![`\\])(`+)(?!`)(?:(?!\n[ \t]*\n)[\s\S])*?(?<!`)\1(?!`)/g
const LIST = /^[ \t]*(?:[-*+]|\d+[.)])[ \t]/
const blank = (text) => text.replace(/[^\n]/g, ' ')
const has = (map, name) => Boolean(map) && Object.hasOwn(map, name)

const wikiForms = (text) => [...text.matchAll(FORM)].filter((m) => m[2].trim() || m[3]?.trim()).map((m) => {
  const [raw, bang, name, heading, label] = m
  return { type: bang ? 'embed' : 'link', name: name.trim(), heading: heading?.trim() || undefined, label: label?.trim() || undefined, raw, at: m.index }
})
/** formsText: A line of markdown with each wikilink as the words it is drawn with: its label, or the name it holds. */
export const formsText = (text = '') => text.replace(FORM, (raw, bang, name, heading, label) => label?.trim() || raw.slice(bang.length + 2, -2))
/** formTargets: A text with each wikilink handed to `draw(target, label)`, `[[page\\|label]]` in a table too. */
export const formTargets = (text = '', draw) => text.replace(FORM, (raw, bang, name, heading, label) => (bang ? raw : draw(heading ? `${name.trim()}#${heading.trim()}` : name.trim(), label?.trim() || undefined)))
const blockName = (lang, meta) => (lang === 'block' ? (meta ?? '').trim() : null)
const addressOf = (form, resolve) => resolve({ name: form.name, heading: form.heading, embed: form.type === 'embed' }) || null

/**
 * markdownForms: The wikilinks, embeds and live blocks in a markdown text, in the order they stand. Code is left alone.
 *
 * @param {string} source  the text, without its frontmatter
 * @returns {Array} `{ type: 'link' | 'embed', name, heading, label, raw, at }` and `{ type: 'block', name, source, at }`
 */
export function markdownForms(source = '') {
  const blocks = []
  let fence = null, at = 0, list = false, gap = true, indented = false
  const prose = source.split('\n').map((line) => {
    const start = at
    at += line.length + 1
    if (fence) {
      const inner = line.replace(/^[ \t>]*/, '').trimEnd()
      if (inner.length >= fence.mark.length && inner === fence.mark[0].repeat(inner.length)) fence = null
      else fence.block?.lines.push(line.slice(Math.min(fence.lead, /^[ \t>]*/.exec(line)[0].length)))
      return blank(line)
    }
    const empty = !line.trim()
    indented = /^(?: {4}|\t)/.test(line) && !list && (gap || indented)
    if (!empty && !indented) list = LIST.test(line) || (list && (!gap || /^[ \t]/.test(line)))
    gap = empty
    if (indented) return blank(line)
    const open = FENCE.exec(line)
    if (!open) return line
    const [lang, ...meta] = open[3].trim().split(/\s+/)
    const name = blockName(lang, meta.join(' '))
    const block = name === null ? null : { name, at: start, lines: [] }
    if (block) blocks.push(block)
    fence = { mark: open[2], lead: open[1].length, block }
    return blank(line)
  }).join('\n').replace(INLINE_CODE, blank)
  return [...wikiForms(prose), ...blocks.map((b) => ({ type: 'block', name: b.name, source: b.lines.join('\n'), at: b.at }))].sort((a, b) => a.at - b.at)
}

/** unresolvedForms: The forms of a text that `resolve` has no address for, or `blocks` no part for. A page in order gives an empty list. */
export const unresolvedForms = (source, { resolve = () => null, blocks } = {}) => markdownForms(source).filter((f) => (f.type === 'block' ? !has(blocks, f.name) : !addressOf(f, resolve)))

const lost = (name, value) => ({ type: 'unresolved', data: { hName: 'mark', hProperties: { 'data-unresolved': name } }, children: [{ type: 'text', value }] })
const drawn = (form, resolve) => {
  const url = addressOf(form, resolve)
  if (!url) return lost(form.name || `#${form.heading}`, form.raw)
  const data = { hProperties: { 'data-resolved': '' } }
  return form.type === 'embed' ? { type: 'image', url, alt: form.label ?? '', data }
    : { type: 'link', url, data, children: [{ type: 'text', value: form.label ?? form.raw.slice(2, -2) }] }
}

/** remarkForms: The remark plugin that draws them. Without `resolve` the wikilinks and embeds stay text; without `blocks` a `block` fence stays code. */
export const remarkForms = ({ resolve, blocks } = {}) => (tree, file) => {
  const src = String(file)
  const split = (node) => {
    const written = node.position ? src.slice(node.position.start.offset, node.position.end.offset) : ''
    const out = []
    let from = 0
    for (const form of wikiForms(node.value)) {
      if (written.includes(`\\${form.raw}`) || written.includes(`\\!${form.raw}`)) continue
      if (form.at > from) out.push({ type: 'text', value: node.value.slice(from, form.at) })
      out.push(drawn(form, resolve))
      from = form.at + form.raw.length
    }
    if (!from) return [node]
    if (from < node.value.length) out.push({ type: 'text', value: node.value.slice(from) })
    return out
  }
  const walk = (node) => {
    if (node.type === 'link' || node.type === 'linkReference') return
    if (blocks && node.type === 'code') {
      const name = blockName(node.lang, node.meta)
      if (name !== null) ((node.data ??= {}).hProperties ??= {})['data-block'] = name
    }
    if (!node.children) return
    if (resolve) node.children = node.children.flatMap((c) => (c.type === 'text' ? split(c) : [c]))
    node.children.forEach((c) => c.type !== 'unresolved' && walk(c))
  }
  walk(tree)
}
