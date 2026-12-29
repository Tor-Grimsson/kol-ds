import { SHEET_CSS } from './sheetCss.js'

export const PAGE_LIMIT = 1318
export const PAGINATE_SCRIPT = `
const LIMIT = 1318, src = document.getElementById('src'), out = document.getElementById('out'), pages = []
let page
const newPage = () => { page = document.createElement('div'); page.className = 'c page'; out.appendChild(page); pages.push(page) }
const over = () => page.scrollHeight > LIMIT + 1
const isHead = (el) => /^H[1-4]$/.test(el.tagName) || el.classList.contains('eyebrow') || el.classList.contains('kn')
const rows = (t) => t.tBodies[0] ? t.tBodies[0].rows : []
function place(el, fresh) {
  page.appendChild(el)
  if (!over()) return
  if (el.tagName === 'TABLE' && rows(el).length > 1) {
    const rest = el.cloneNode(true); rest.classList.add('cont'); rest.tBodies[0].innerHTML = ''
    while (over() && rows(el).length > 1) rest.tBodies[0].prepend(rows(el)[rows(el).length - 1])
    if (!over() && rows(el).length >= 2 && rows(rest).length >= 2) { newPage(); place(rest, true); return }
    while (rows(rest).length) el.tBodies[0].appendChild(rows(rest)[0])
  }
  if (fresh) return // already at the top of a page: taller than a page, leave it whole
  el.remove()
  const carry = []
  while (page.lastElementChild && isHead(page.lastElementChild)) carry.unshift(page.removeChild(page.lastElementChild))
  if (!page.children.length) { carry.forEach((c) => page.appendChild(c)); page.appendChild(el); return }
  newPage(); carry.forEach((c) => page.appendChild(c)); place(el, true)
}
newPage()
for (const el of [...src.children]) place(el, false)
const json = JSON.stringify(pages.map((p) => p.innerHTML))
document.body.setAttribute('data-pages', btoa(unescape(encodeURIComponent(json))))
`

export function paginateHtml(html, css = SHEET_CSS) {
  return `<!doctype html><meta charset="utf-8"><style>body{margin:0}${css}
.page{width:1062px;height:1318px;overflow:hidden;position:relative}</style>
<body><div id="src" class="c" style="width:1062px">${html}</div><div id="out"></div><script>${PAGINATE_SCRIPT}</script></body>`
}

/**
 * paginateInDocument: the pages of one sheet body, measured in the document you are in, in a shadow root so the page's own
 * styles stay out of it. `width` and `limit` are pageOf's.
 */
export function paginateInDocument(html, doc = document, css = SHEET_CSS, { width = 1062, limit = PAGE_LIMIT } = {}) {
  const host = doc.createElement('div')
  host.setAttribute('aria-hidden', 'true')
  host.style.cssText = 'all:initial;position:absolute;left:-10000px;top:0;visibility:hidden'
  const root = host.attachShadow({ mode: 'open' })
  const style = doc.createElement('style')
  style.textContent = `${css}\n.page{width:${width}px;height:${limit}px;overflow:hidden;position:relative}`
  root.appendChild(style)
  const src = doc.createElement('div'); src.id = 'src'; src.className = 'c'; src.style.width = `${width}px`; src.innerHTML = html
  const out = doc.createElement('div'); out.id = 'out'
  root.append(src, out)
  doc.body.appendChild(host)
  try {
    const run = new Function('document', `${PAGINATE_SCRIPT.replace("document.body.setAttribute('data-pages', btoa(unescape(encodeURIComponent(json))))", 'return json').replace('LIMIT = 1318', `LIMIT = ${limit}`)}`)
    const shim = { getElementById: (id) => root.querySelector('#' + id), createElement: (t) => doc.createElement(t) }
    return JSON.parse(run(shim))
  } finally {
    host.remove()
  }
}
