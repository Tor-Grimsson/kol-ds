import { SHEET_CSS } from './sheetCss.js'
import { pageOf } from './page.js'

const headerLogo = (logoSvg) => (logoSvg ? logoSvg.replace('<svg ', '<svg style="height:71.4px;width:auto;display:block" ') : '')

export function sheetHtml(body, i, n, { studio = {}, logoSvg = '', logo = headerLogo(logoSvg), foot = '', page = pageOf() } = {}) {
  const m = page.margin
  const contacts = (studio.contacts ?? []).join('<br>')
  const header = `<div style="position:absolute;left:${m}px;right:${m}px;top:${m}px;display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:22.7px;align-items:start;font-size:20px;line-height:30px">${page.side === 'right'
    ? `<div style="grid-column:1/7">${contacts}</div><div style="grid-column:7/13;height:71.4px;display:flex;justify-content:flex-end">${logo}</div>`
    : `<div style="grid-column:1/4;height:71.4px">${logo}</div><div style="grid-column:10/13">${contacts}</div>`}</div>`
  return `<section class="sheet"><div style="width:1190px;height:1684px;position:relative;box-sizing:border-box;background:#fff;color:#111;font-family:${page.family.replace(/, /g, ',')};font-size:18px;line-height:27px;font-variant-numeric:tabular-nums">${header}<div class="c" style="position:absolute;left:${m}px;right:${m}px;top:${page.top}px;height:${page.limit}px;overflow:hidden">${body}</div><div style="position:absolute;left:${m}px;right:${m}px;bottom:${m}px;display:flex;justify-content:space-between;font-size:15px;line-height:22px;color:#888;border-top:1.5px solid #E2E2E2;padding-top:17px"><span>${foot}</span><span>${i + 1} / ${n}</span></div></div></section>`
}

export const footLine = (studio, meta, doc, layout) => (layout === 'letter' ? [studio?.studio, studio?.address].filter(Boolean).join(', ')
  : layout === 'invoice' ? [studio?.studio, meta.number ? `Invoice ${meta.number}` : 'Invoice'].filter(Boolean).join(', ')
    : `${studio?.studio ?? ''}${studio?.studio ? ', ' : ''}${meta.project} · ${doc}`)

/** sheetsDocument: finished sheets as one printable document, A4 with no margin. */
export const sheetsDocument = (sheets, { title = '', css = SHEET_CSS } = {}) =>
  `<!doctype html><meta charset="utf-8"><title>${title}</title><style>@page{size:A4;margin:0}html{zoom:0.6665}body{margin:0}.sheet{width:1190px;height:1684px;overflow:hidden;break-after:page}${css}</style>${sheets.join('')}`

export function printHtml(pages, { title = '', ...opts } = {}) {
  const n = pages.length
  return sheetsDocument(pages.map((p, i) => sheetHtml(p, i, n, opts)), { title, css: (opts.page ?? pageOf()).css })
}
