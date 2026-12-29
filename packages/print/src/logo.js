const HIGH = 71.4, WIDE = 248
const PNG = 'data:image/png;base64,'

const load = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error('The logo did not load.')); i.src = src })
const svgUrl = (svg) => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(/\sxmlns=/.test(svg) ? svg : svg.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"'))}`

function sizeOf(svg) {
  const el = new DOMParser().parseFromString(svg, 'image/svg+xml').documentElement
  const [, , w, h] = (el.getAttribute('viewBox') ?? '').split(/[\s,]+/).map(Number)
  return [w || parseFloat(el.getAttribute('width')) || WIDE, h || parseFloat(el.getAttribute('height')) || HIGH]
}
const fitted = ([w, h]) => { const s = Math.min(HIGH / h, WIDE / w); return { width: w * s, height: h * s } }

function draw(img, { width, height }, scale = 4) {
  const c = Object.assign(document.createElement('canvas'), { width: Math.round(width * scale), height: Math.round(height * scale) })
  c.getContext('2d').drawImage(img, 0, 0, c.width, c.height)
  return c.toDataURL('image/png')
}

/** ownLogo: a picture file as a logo that can be kept: an SVG as it is, any other picture as a PNG no larger than it prints. */
export async function ownLogo(file) {
  if (file.type === 'image/svg+xml') { const svg = await file.text(); return { src: svgUrl(svg), size: sizeOf(svg) } }
  const url = URL.createObjectURL(file)
  try {
    const img = await load(url), size = [img.naturalWidth, img.naturalHeight]
    return { src: draw(img, fitted(size)), size }
  } finally { URL.revokeObjectURL(url) }
}

/** logoOf: the logo the options ask for: its markup on the sheet, its size, and its PNG for the DOCX. */
export function logoOf({ source, own }, { logoSvg, logoPngUrl }) {
  const svg = source === 'studio' && logoSvg ? logoSvg.slice(logoSvg.indexOf('<svg')) : null
  const src = svg ? svgUrl(svg) : source === 'own' ? own?.src : null
  if (!src) return null
  const size = fitted(svg ? sizeOf(svg) : own.size)
  const box = `width:${size.width}px;height:${size.height}px;display:block`
  return {
    size,
    html: `<span data-logo role="button" tabindex="0" aria-label="Logo" style="${box}">${svg ? svg.replace('<svg', '<svg style="width:100%;height:100%;display:block"') : `<img alt="" src="${src}" style="${box}">`}</span>`,
    png: async () => {
      if (svg && logoPngUrl) return new Uint8Array(await (await fetch(logoPngUrl)).arrayBuffer())
      const data = draw(await load(src), size)
      return Uint8Array.from(atob(data.slice(PNG.length)), (c) => c.charCodeAt(0))
    },
  }
}
