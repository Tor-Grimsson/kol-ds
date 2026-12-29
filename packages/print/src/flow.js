import { marked } from 'marked'
import { editable, editableInline } from './edit.js'
marked.use({ renderer: { html: ({ text }) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;') } })

function frontmatter(src) {
  const m = src.match(/^---\n([\s\S]*?)\n---\n?/)
  const fm = {}
  if (!m) return { fm, body: src }
  let list = null
  for (const l of m[1].split('\n')) {
    const item = l.match(/^\s+-\s+(.*)$/)
    if (item && list) { fm[list].push(item[1].replace(/^["']|["']$/g, '')); continue }
    const kv = l.match(/^([\w-]+):\s*(.*)$/)
    if (!kv) continue
    if (kv[2] === '') { list = kv[1]; fm[list] = [] } else { list = null; fm[kv[1]] = kv[2].replace(/^["']|["']$/g, '') }
  }
  return { fm, body: src.slice(m[0].length) }
}

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;')
const some = (list, by) => list.filter(Boolean).join(by)

const HEADS = {
  document: (h, lead, { meta, studio, doc, field }) => `<div class="eyebrow">${field('project')} · ${esc(doc)}</div><h1>${h}</h1>` +
    '<div class="parties">' +
    `<div><span class="lbl">Client</span><br><b>${field('client')}</b>${meta.contact ? ', ' + esc(meta.contact) : ''}${meta.site ? `<br>${esc(meta.site)}` : ''}</div>` +
    `<div><span class="lbl">Dates</span><br><b>${field('dates')}</b></div>` +
    `<div><span class="lbl">Designer</span><br>${some([studio.studio && `<b>${esc(studio.studio)}</b>`, esc(studio.designer)], ', ')}<br>${esc(studio.address)}</div></div>${lead ? '<p class="lead">' : ''}`,
  letter: (h, lead, { meta, field }) => `<div class="parties"><div>${some([field('client'), meta.contact && field('contact')], '<br>')}</div><div class="at">${field('date')}</div></div><h1 class="subject">${h}</h1>${lead ? '<p>' : ''}`,
  invoice: (h, lead, { meta, studio, field }) => {
    const pairs = (...list) => some(list.map(([k, label]) => meta[k] && `<b>${label}</b><br>${field(k)}`), '<br><br>')
    return `<div class="parties"><div><b>Client</b><br>${some([field('client'), meta.contact && field('contact')], '<br>')}</div><div>${pairs(['number', 'Invoice nr.'], ['dates', 'Period'])}</div><div>${pairs(['date', 'Date'], ['due', 'Due date'])}</div>` +
      `<div><b>${some([esc(studio.designer), esc(studio.address)], '<br>')}</b></div></div><div class="eyebrow">Invoice</div><h1>${h}</h1>${lead ? '<p class="lead">' : ''}`
  },
}
const sign = (studio) => { const lines = some([studio.designer && `<b>${esc(studio.designer)}</b>`, esc(studio.studio)], '<br>'); return lines ? `<p class="sign">${lines}</p>` : '' }

function marks(html) {
  return html
    .replace(/✋\uFE0F?\s*([^<|.;,()✋🅿📍]*)/gu, (_, t) => `<span class="st"><i></i>${t.trim() || 'To confirm'}</span>`)
    .replace(/🅿\uFE0F?\s*([^<|.;,()✋🅿📍]*)/gu, (_, t) => `<span class="tag">${t.trim() || 'Optional'}</span>`)
    .replace(/📍\uFE0F?\s*/gu, '<span class="cp"></span>')
}

function footnotes(body, shift, spots) {
  const defs = [], order = {}
  body = body.replace(/^\[\^([^\]]+)\]:\s*(.+)$/gm, (all, k, t, i) => { defs.push([k, t, i + all.length - t.length]); return ' '.repeat(all.length) })
  body = body.replace(/\[\^([^\]]+)\]/g, (all, k) => `\uE000${order[k] ??= Object.keys(order).length + 1}`.padEnd(all.length - 1, '\uE002') + '\uE001')
  const items = defs.filter(([k]) => order[k]).sort((a, b) => order[a[0]] - order[b[0]])
    .map(([k, t, i]) => () => `<li><span class="fnn">${order[k]}</span>${spots ? editableInline(t, i + shift, spots) : marked.parseInline(t)}</li>`)
  return { body, keys: Object.keys(order).sort((a, b) => order[a] - order[b]), fns: () => (items.length ? `<ol class="fns">${items.map((f) => f()).join('')}</ol>` : '') }
}

const TEXT = '(?:<kol-t[^>]*>)?'
const INLINE = new Set(['strong', 'em', 'code', 'a', 'del', 'b', 'span', 'sup'])

/**
 * flow: kol-docs markdown to the sheet's HTML.
 *
 * @param {string}  src
 * @param {Object}  meta       `{ project, client, dates, contact?, site? }`; a letter reads `date`, an invoice `number`,
 *                             `date` and `due` too
 * @param {Object}  studio     `{ studio, designer, address, contacts }`
 * @param {Object}  [options]
 * @param {'document'|'letter'|'invoice'} [options.layout='document']
 * @param {boolean} [options.edit=false]  the lines carry `data-e`, the details `data-f`, and `spots` says where each line
 *                                        stands in `src` (PrintStudio's editing on the page)
 */
function flow(src, meta, studio, { layout = 'document', edit = false } = {}) {
  const { fm, body: raw } = frontmatter(src)
  const spots = edit ? [] : null
  const shift = src.length - raw.length
  const { body, fns, keys } = footnotes(raw, shift, spots)
  const headed = /^#\s+(.+)$/m.exec(body)
  const doc = fm.title || meta.title || headed?.[1].replace(/[*_`]|\uE000.*?\uE001/g, '').trim() || 'Untitled'
  const lead = headed ? '' : `# ${doc}\n\n`
  let html = (edit ? editable(lead + body, shift - lead.length, spots) : marked.parse(lead + body)) + fns()
  if (lead && spots?.[0]) spots[0] = { start: shift, end: shift, kind: 'title' }
  const field = (k) => (edit ? `<kol-t data-f="${k}">${esc(meta[k])}</kol-t>` : esc(meta[k]))
  html = html.replace(/<h1[^>]*>(.*?)<\/h1>\s*(<p>)?/, (_, h, p) => HEADS[layout](h, !!p, { meta, studio, doc, field }))
  html = html.replace(/<h3[^>]*>([A-Z0-9]{1,3})[.)] (.*?)<\/h3>/g, '<h3><span class="num">$1</span><span class="t">$2</span></h3>')
  html = html.replace(/<h3[^>]*>(?!<span)(.*?)<\/h3>/g, '<h3><span class="num"></span><span class="t">$1</span></h3>')
  html = html.replace(/<h2[^>]*>/g, '<h2>').replace(/<h4[^>]*>/g, '<h4>')
  html = html.replace(/<table>\s*<thead>\s*<tr>\s*(<th[^>]*>\s*<\/th>\s*)+<\/tr>\s*<\/thead>/g, '<table class="kv">')
  html = html.replace(/(<\/h3>)\s*<p>/g, '$1<p class="kn">')
  html = html.replace(/\uE000(\d+)\uE002*\uE001/g, '<sup class="fn">$1</sup>')
  if (layout !== 'document') {
    html = html.replace(/<(t[hd]) align="right">/g, '<$1 class="num">')
    html = html.replace(new RegExp(`<tr>(\\s*<td[^>]*>${TEXT}<strong>(?:(?!</?strong>).)*</strong>(?:</kol-t>)?</td>)`, 'g'), '<tr class="total">$1')
  }
  if (layout === 'letter') html += sign(studio)
  html = marks(html).replace(/(<\/?([\w-]+)[^>]*>)\s+(?=<(\/?)([\w-]+))/g, (all, tag, a, close, b) => (!close && INLINE.has(a) && INLINE.has(b) && !all.includes('\n') ? `${tag} ` : tag))
  return { fm, doc, html, spots, keys }
}

export { flow, frontmatter }
