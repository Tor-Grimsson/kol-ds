/**
 * Figure — A picture or a video in a long text, with a label over it and a caption under it.
 *
 * @param {ReactNode} [children]       what fills the frame
 * @param {string}    [label]          a small line over the frame
 * @param {string}    [caption]        a line under the frame
 * @param {string}    [aspect='5/3']   the frame's shape; `''` lets the content set its height
 * @param {string}    [src]            a picture by its address, in place of `children`, drawn at its own shape
 * @param {string}    [alt]            the picture in words, with `src`
 * @param {number}    [width]          the picture's width in pixels, with `src`
 * @param {string}    [className]      extra classes
 */
function FigureDefault({ label, caption, aspect = '5/3', className = '', children }) {
  return (
    <figure className={`kol-prose-figure ${className}`.trim()}>
      {label && <div className="kol-doc-eyebrow mb-2">{label}</div>}
      <div
        className="kol-prose-figure-frame overflow-hidden"
        style={aspect ? { aspectRatio: aspect } : undefined}
      >
        {children}
      </div>
      {caption && <figcaption className="kol-doc-caption mt-3">{caption}</figcaption>}
    </figure>
  )
}

function FigureImage({ src, alt, caption, width }) {
  return (
    <span data-wide role="figure" aria-label={caption || undefined} className="kol-figure--image flex flex-col items-start gap-[10px]">
      <img src={src} alt={alt ?? ''} loading="lazy" className="kol-figure-image max-w-full rounded-[var(--kol-radius-2)] border" style={width ? { width: `${width}px` } : undefined} />
      {caption && <span className="kol-reader-meta kol-figure-caption block">{caption}</span>}
    </span>
  )
}

export default function Figure(props) {
  return props.src != null ? <FigureImage {...props} /> : <FigureDefault {...props} />
}
