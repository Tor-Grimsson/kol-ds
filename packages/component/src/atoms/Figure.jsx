/**
 * Figure — Captioned media for long-form prose. the shared caption'd media shell for long-form prose: optional
 * label above, an aspect-locked bordered frame around `children`, optional
 * figcaption below. ImageBlock and VideoBlock (and the portable-text image
 * renderer) all compose this one shell.
 *
 * Aspect is an inline style (not aspect-[x/y]) so any ratio works without
 * Tailwind needing to see the class. Pass aspect="" for natural height.
 *
 * @param {string} label    small mono label above the frame
 * @param {string} caption  figcaption below the frame
 * @param {string} aspect   CSS aspect-ratio value, e.g. '5/3' (default)
 * @param {string} src      draws the image figure instead (below), with `alt` and `width`
 */
function FigureDefault({ label, caption, aspect = '5/3', className = '', children }) {
  return (
    <figure className={`kol-prose-figure ${className}`.trim()}>
      {label && <div className="kol-doc-eyebrow mb-2">{label}</div>}
      <div
        className="border border-fg-08 rounded overflow-hidden"
        style={aspect ? { aspectRatio: aspect } : undefined}
      >
        {children}
      </div>
      {caption && <figcaption className="kol-doc-caption mt-3">{caption}</figcaption>}
    </figure>
  )
}

/* the image figure (Folio's figure, carried from apps/folio's Media.jsx; drawn by `src` since plan-2026-11-29-one-set-fold
 * W5, was `variant="folio"`): the image on a hairline (`--kol-figure-rule`) at radius 2, as wide as it is or `width` px,
 * its caption 10 under it in the meta type, muted (`--kol-figure-muted`). Spans, not <figure>: an image that shares a
 * line with text sits inside a <p>, where a figure is not allowed. `src`, `alt`, `width` (a caller reads them off its
 * Markdown) and `caption`. `data-wide` lets a prose grid run it full width. Chrome in kol-theme `.kol-figure--image`. */
function FigureImage({ src, alt, caption, width }) {
  return (
    <span data-wide role="figure" aria-label={caption || undefined} className="kol-figure--image flex flex-col items-start gap-[10px]">
      <img src={src} alt={alt ?? ''} loading="lazy" className="kol-figure-image max-w-full rounded-[var(--kol-radius-2)] border" style={width ? { width: `${width}px` } : undefined} />
      {caption && <span className="kol-reader-meta kol-figure-caption block">{caption}</span>}
    </span>
  )
}

/* the old theme word: `variant="folio"` draws the image figure, as `src` does (W5, on the retirement ledger) */
const THEME_WORDS = ['folio']

export default function Figure(props) {
  return props.src != null || THEME_WORDS.includes(props.variant) ? <FigureImage {...props} /> : <FigureDefault {...props} />
}
