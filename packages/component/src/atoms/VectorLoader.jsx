import { useState, useEffect } from 'react'

/**
 * VectorLoader — Draws any SVG file by its address, in the color of the text around it.
 *
 * @param {string}  src          the address of the SVG
 * @param {string}  [svgUrl]     the old name of `src`
 * @param {number}  [size=20]    its width and height
 * @param {string}  [className]  extra classes
 */

const svgCache = new Map()

function sanitizeSvg(svg) {
  try {
    const doc = new DOMParser().parseFromString(svg, 'image/svg+xml')
    if (doc.querySelector('parsererror')) throw new Error('unparseable')
    doc.querySelectorAll('style, script').forEach((el) => el.remove())
    doc.querySelectorAll('*').forEach((el) => {
      for (const a of [...el.attributes]) if (/^on/i.test(a.name)) el.removeAttribute(a.name)
    })
    return new XMLSerializer().serializeToString(doc)
  } catch {
    return svg
      .replace(/<(style|script)[\s\S]*?<\/\1\s*>/gi, '')
      .replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*')/gi, '')
  }
}

export default function VectorLoader({ src, svgUrl, size = 20, className = '', ...props }) {
  const url = src ?? svgUrl
  const [svgContent, setSvgContent] = useState(() => svgCache.get(url) || null)

  useEffect(() => {
    if (!url) return
    let active = true
    Promise.resolve(
      svgCache.get(url) ?? fetch(url).then(res => res.text()).then(raw => { const svg = sanitizeSvg(raw); svgCache.set(url, svg); return svg })
    )
      .then(svg => { if (active) setSvgContent(svg) })
      .catch(() => {})
    return () => { active = false }
  }, [url])

  if (!svgContent) return <span style={{ width: size, height: size, display: 'inline-block' }} />

  return (
    <span
      className={className}
      style={{ width: size, height: size, display: 'inline-flex', color: 'currentColor' }}
      dangerouslySetInnerHTML={{
        __html: svgContent.replace('<svg', `<svg width="${size}" height="${size}"`),
      }}
      {...props}
    />
  )
}
