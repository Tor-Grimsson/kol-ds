import { getEmbedUrl } from '../utilities/embedUrl.js'

/**
 * Figure — A picture or video in a long text. A picture or a video in a long text, with a label over it and a caption under it.
 *
 * @param {ReactNode} [children]       what fills the frame
 * @param {string}    [label]          a small line over the frame
 * @param {string}    [caption]        a line under the frame
 * @param {string}    [aspect='5/3']   the frame's shape; `''` lets the content set its height
 * @param {Object}    [media]          a video in the frame, in place of `children`: `{ url, file, poster, autoplay, muted, controls, loop }`; `url` is a YouTube or Vimeo address, `file` a video's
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

function FigureVideo({ media, label, caption, ...props }) {
  const { url, file, poster, autoplay = false, muted = false, controls = true, loop = false } = media
  const embedSrc = getEmbedUrl(url)
  if (!embedSrc && !file) return null
  return (
    <FigureDefault label={label} caption={caption} {...props}>
      {embedSrc ? (
        <iframe
          src={embedSrc}
          title={label || caption || 'Embedded video'}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="w-full h-full"
          style={{ border: 0 }}
        />
      ) : (
        <video
          src={file}
          poster={poster}
          controls={controls}
          controlsList="nodownload noplaybackrate noremoteplayback"
          autoPlay={autoplay}
          loop={loop}
          muted={autoplay ? true : muted}
          disablePictureInPicture
          disableRemotePlayback
          playsInline
          className="w-full h-full object-cover"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      )}
    </FigureDefault>
  )
}

export default function Figure(props) {
  if (props.media) return <FigureVideo {...props} />
  return props.src != null ? <FigureImage {...props} /> : <FigureDefault {...props} />
}
