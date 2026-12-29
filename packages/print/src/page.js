import { SHEET_CSS } from './sheetCss.js'

const ACCENT = '#AD5038'
export const FONTS = [
  { value: 'helvetica', label: 'Helvetica Neue', css: "'Helvetica Neue', Helvetica, Arial, sans-serif" },
  { value: 'arial', label: 'Arial', css: 'Arial, Helvetica, sans-serif' },
  { value: 'inter', label: 'Inter', css: "Inter, 'Helvetica Neue', Arial, sans-serif" },
  { value: 'georgia', label: 'Georgia', css: "Georgia, 'Times New Roman', serif" },
  { value: 'times', label: 'Times New Roman', css: "'Times New Roman', Times, serif" },
]
export const MARGINS = { narrow: 40, normal: 64, wide: 112 }
export const LAYOUTS = [{ value: 'document', label: 'Document' }, { value: 'letter', label: 'Letter' }, { value: 'invoice', label: 'Invoice' }]

const LAYOUT_CSS = {
  document: '',
  letter: `
.c{font-size:22px;line-height:32px}
.c p{margin:16px 0;max-width:none}
.c ul,.c ol{margin:16px 0;max-width:none}
.c .parties{margin:0;grid-template-columns:1fr 1fr}
.c .parties .at{text-align:right}
.c h1.subject{display:block;font-size:22px;line-height:32px;margin:68px 0 28px;letter-spacing:0}
.c p.sign{margin:72px 0 0}`,
  invoice: `
.c .parties{margin:0;grid-template-columns:repeat(4, minmax(0, 1fr))}
.c .parties+.eyebrow{margin-top:64px}
.c h1{font-size:30px;line-height:38px}
.c h2{font-size:15px;line-height:22px;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;color:#888888;margin:56px 0 14px}
.c .parties+p.lead,.c h1+p.lead{margin-top:16px}
.c p.lead{font-size:18px;line-height:27px}
.c tr.total td{font-size:24px;line-height:32px}`,
}
const TEXT = {
  document: { size: 18, line: 27, gap: 12, h1: [44, 52] },
  letter: { size: 22, line: 32, gap: 16, h1: [22, 32] },
  invoice: { size: 18, line: 27, gap: 12, h1: [30, 38] },
}

/**
 * pageOf: one page's measures from the options a document is made with. The sheets, the pagination and the DOCX all read
 * it, so the three agree. With no options it is the page kol-print always made: 64 round, Helvetica Neue, the accent.
 *
 * @param {'document'|'letter'|'invoice'} [layout='document']
 * @param {string}  [font='helvetica']                    a FONTS value
 * @param {'narrow'|'normal'|'wide'} [margins='normal']   40, 64 or 112 on a sheet 1190 wide
 * @param {string|null} [color]                           `#rrggbb`: the accents, the eyebrow, a subject and a total
 * @param {'left'|'right'} [side='left']                  the logo's side
 */
export function pageOf({ layout = 'document', font = 'helvetica', margins = 'normal', color = null, side = 'left' } = {}) {
  const margin = MARGINS[margins] ?? MARGINS.normal
  const face = FONTS.find((f) => f.value === font) ?? FONTS[0]
  const plain = layout === 'document' && face === FONTS[0] && !color
  const css = plain ? SHEET_CSS : `${SHEET_CSS.replaceAll("'Helvetica Neue', Helvetica, Arial, sans-serif", face.css).replaceAll(ACCENT, color ?? ACCENT)}${LAYOUT_CSS[layout] ?? ''}${color ? `
.c .eyebrow,.c h1.subject,.c tr.total td{color:${color}}` : ''}`
  return { layout, margin, side, width: 1190 - margin * 2, top: margin + 162, limit: 1446 - margin * 2, font: face.label, family: face.css, color, accent: color ?? ACCENT, text: TEXT[layout] ?? TEXT.document, css }
}
