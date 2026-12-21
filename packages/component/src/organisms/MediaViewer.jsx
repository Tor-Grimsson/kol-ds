import { useEffect, useState } from 'react'
import { nearestRatio } from '../utilities/ratios.js'
import useEmblaCarousel from 'embla-carousel-react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import FullscreenOverlay from '../molecules/FullscreenOverlay.jsx'
import Button from '../atoms/Button.jsx'
import QuickLookFrame from '../molecules/QuickLookFrame.jsx'
import KindPreview from '../molecules/KindPreview.jsx'
import MediaPlayer from '../molecules/MediaPlayer.jsx'
import { kindOf, extOf, KIND_LABEL } from '../utilities/mediaKinds.js'

/**
 * MediaViewer — The one media viewer in three variants. ONE viewer, three variants (plan-2026-12-06-library-organisms 5.2, his ruling: *"why cant they be the
 * same component?"*). Each shows one file; video and audio play through `MediaPlayer`,
 * except inline, where they are KindPreview's play tiles (plan-2026-12-06-media-explorer-back 4.1).
 *
 *   variant="gallery"  (default) the fullscreen paged gallery, bare, captions — the website's lightbox (below)
 *   variant="window"   Quick Look: the page dims, `QuickLookFrame` holds the file with its header, paging and
 *                      download. Props: files · index · onIndex · onClose · urlOf · download · meta · actions
 *                      (was FileQuickLook, which is now this variant under its old name)
 *   variant="inline"   the preview in place, no dim: the file over its name and facts. Props: file · url · facts
 *                      ([[label, value]]; absent, the file alone) · poster · frame (an image's frame, `native` |
 *                      `preset`) · kindOf · kindLabel · className (the Media window's preview, the explorer's preview column)
 *
 * THE GALLERY — the fullscreen paged media viewer. One viewer for every
 * lightbox/gallery opener (the monorepo's ImageLightbox, FullscreenGallery
 * and WorkDetail's inline gallery all collapse onto this).
 *
 * Composed, not forked: the shell (scrim, scroll-lock, Escape, backdrop-close,
 * close button, stacking) is FullscreenOverlay; paging (touch swipe, snap,
 * wrap-around) is embla — the same core Carousel wraps, wired directly here
 * because Carousel's API has no controlled index and its slide chrome is
 * strip-width, not full-stage. ArrowLeft/ArrowRight bind to scrollPrev/Next.
 *
 * Controlled: the parent owns `index`. Embla's select event reports back
 * through `onIndexChange`; an external `index` change scrolls the stage.
 *
 * @param {boolean}  open           viewer visible
 * @param {Array}    media          [{ url, alt?, kind: 'image' | 'video', caption? }]
 * @param {number}   index          active item index (parent-owned)
 * @param {Function} onIndexChange  fires with the new index on page
 * @param {Function} onClose        close request (Esc, backdrop, close button)
 * @param {Function|ReactNode} actions  optional row under the stage; a function
 *   receives `(activeItem, index)` so openers can offer per-item actions
 *   (MediaPicker's Use / Copy URL) without forking a second lightbox
 */

const CHIP =
  'dark kol-embla-btn fixed top-1/2 z-10 hidden -translate-y-1/2 items-center justify-center border border-ui-line text-emphasis hover:border-ui-line-strong md:flex'

function ViewerStage({ media, index, onIndexChange }) {
  const [options] = useState(() => ({ loop: true, startIndex: index }))
  const [emblaRef, emblaApi] = useEmblaCarousel(options)

  useEffect(() => {
    if (!emblaApi) return
    const onSelect = () => onIndexChange?.(emblaApi.selectedScrollSnap())
    emblaApi.on('select', onSelect)
    return () => emblaApi.off('select', onSelect)
  }, [emblaApi, onIndexChange])

  useEffect(() => {
    if (emblaApi && emblaApi.selectedScrollSnap() !== index) emblaApi.scrollTo(index)
  }, [emblaApi, index])

  useEffect(() => {
    if (!emblaApi) return
    const onKey = (e) => {
      if (e.key === 'ArrowLeft') emblaApi.scrollPrev()
      if (e.key === 'ArrowRight') emblaApi.scrollNext()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [emblaApi])

  return (
    <div className="relative w-[calc(100vw-3rem)]">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex items-center">
          {media.map((item, i) => (
            <figure key={i} className="flex min-w-0 flex-[0_0_100%] flex-col items-center justify-center gap-3 [&>*]:max-w-[calc(100vw-10rem)]">
              {item.kind === 'video' ? (
                <video
                  src={item.url}
                  autoPlay
                  muted
                  playsInline
                  loop
                  className="max-h-[90vh] max-w-full object-contain"
                />
              ) : (
                <img src={item.url} alt={item.alt || ''} className="max-h-[90vh] max-w-full object-contain" />
              )}
              {item.caption && (
                <figcaption className="dark kol-media-viewer-caption">{item.caption}</figcaption>
              )}
            </figure>
          ))}
        </div>
      </div>

      {media.length > 1 && (
        <>
          <button
            type="button"
            className={`${CHIP} left-6`}
            aria-label="Previous"
            onClick={(e) => { e.stopPropagation(); emblaApi?.scrollPrev() }}
          >
            <IconLoader name="chevron-left" size={20} />
          </button>
          <button
            type="button"
            className={`${CHIP} right-6`}
            aria-label="Next"
            onClick={(e) => { e.stopPropagation(); emblaApi?.scrollNext() }}
          >
            <IconLoader name="chevron-right" size={20} />
          </button>
        </>
      )}
    </div>
  )
}

const sizeLabel = (n) => (n >= 1048576 ? `${(n / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`)
const nameOf = (f) => f.name ?? f.title ?? f.key?.split('/').pop() ?? ''
const kindFor = (f) => kindOf({ key: f.key ?? nameOf(f), contentType: f.type ?? f.contentType })

function ImageFrame({ src, vector, mode = 'native' }) {
  const [frame, setFrame] = useState({ ratio: '1 / 1', contain: !!vector })
  const native = mode !== 'preset'
  const onLoad = (e) => {
    const { naturalWidth: w, naturalHeight: h } = e.target
    const r = w && h ? w / h : 1
    if (native) setFrame({ ratio: w && h ? `${w} / ${h}` : '1 / 1', contain: true })
    else setFrame({ ratio: nearestRatio(w, h), contain: vector || r > 16 / 9 || r < 9 / 16 })
  }
  return (
    <div className={`w-full rounded overflow-hidden flex items-center justify-center${native ? ' max-h-full' : ''}`} style={{ aspectRatio: frame.ratio }}>
      <img src={src} alt="" className={`w-full h-full ${frame.contain ? 'object-contain' : 'object-cover'}`} loading="lazy" onLoad={onLoad} />
    </div>
  )
}

function ViewerMedia({ f, url, fit, imgClass, poster, k, kindLabel, frame }) {
  const kind = k ? k(f) : kindFor(f)
  if (kind === 'image') {
    if (frame) return <ImageFrame src={url} vector={(f.type ?? f.contentType) === 'image/svg+xml'} mode={frame} />
    return <img src={url} alt={fit === 'sheet' ? nameOf(f) : ''} className={imgClass} />
  }
  return <KindPreview key={url} o={{ ...f, key: (f.key ?? url).split('?')[0], contentType: f.type ?? f.contentType }} fit={fit === 'sheet' ? 'sheet' : undefined} urlOf={() => url} poster={poster} {...(k && { kindOf: k })} {...(kindLabel && { kindLabel })} />
}

export function ViewerWindowStage({ file: o, url, poster, frame, hasUrl = true, kindOf: k, fill = false, onFill, onMeta, wideVector = false }) {
  const kind = k ? k(o) : kindFor(o)
  const type = o.type ?? o.contentType
  const vector = extOf(o.key ?? '') === 'svg' || type === 'image/svg+xml'
  return (
    <FullscreenOverlay open onClose={frame.onClose} closeButton={false} scrim>
      {!hasUrl ? (
        <QuickLookFrame {...frame}>
          <p className="kol-helper-12 text-meta p-8">No preview</p>
        </QuickLookFrame>
      ) : kind === 'image' ? (
        <QuickLookFrame {...frame}>
          <img src={url} alt={o.displayKey ?? nameOf(o)}
            className={`kol-quicklook-media${fill ? ' kol-quicklook-media--fill' : ''}${vector ? ' kol-quicklook-media--vector' : ''}`}
            style={!fill && vector && !wideVector ? { width: 'min(var(--kol-ql-max-w), 640px)', height: 'min(var(--kol-ql-media-h), 640px)' } : undefined}
            onClick={onFill}
            onLoad={(e) => onMeta?.({ w: e.target.naturalWidth, h: e.target.naturalHeight })} />
        </QuickLookFrame>
      ) : kind === 'video' ? (
        <MediaPlayer key={url} variant="video" src={url} poster={poster} onMeta={onMeta} frame={frame} />
      ) : kind === 'audio' ? (
        <MediaPlayer key={url} variant="audio" src={url} ext={extOf(o.key ?? '')} onMeta={onMeta} frame={frame} />
      ) : (
        <QuickLookFrame {...frame}>
          <KindPreview key={url} o={{ ...o, key: (o.key ?? url).split('?')[0], contentType: type }} fit="sheet" urlOf={() => url} poster={poster} />
        </QuickLookFrame>
      )}
    </FullscreenOverlay>
  )
}

function ViewerWindow({ files = [], index, onIndex, onClose, urlOf = (f) => f.url, download = true, meta, actions }) {
  const f = index == null ? null : files[index]
  if (!f) return null
  const url = urlOf(f)
  const kind = kindFor(f)
  const facts = meta ? meta(f) : (f.size ? sizeLabel(f.size) : (KIND_LABEL[kind] ?? extOf(f.key ?? '').toUpperCase()))
  const nav = files.length > 1
    ? { index, total: files.length, onPrev: () => onIndex?.((index - 1 + files.length) % files.length), onNext: () => onIndex?.((index + 1) % files.length) }
    : undefined
  const frame = {
    title: nameOf(f),
    meta: facts,
    actions: <>{actions}{download && url && <Button variant="ghost" size="xs" iconOnly="download" href={url} download={nameOf(f)} aria-label="Download" />}</>,
    onClose,
    nav,
  }
  return <ViewerWindowStage file={f} url={url} frame={frame} />
}

function ViewerInline({ file, url, facts, className = '', poster, kindOf: k, kindLabel, frame }) {
  if (!file) return null
  const media = <ViewerMedia f={file} url={url ?? file.url} fit="inline" imgClass="max-h-full max-w-full rounded-[var(--kol-radius-4)] object-contain" poster={poster} k={k} kindLabel={kindLabel} frame={frame} />
  if (!facts) return media
  return (
    <>
      <div className={`flex min-h-0 flex-1 items-center justify-center ${className}`}>
        {media}
      </div>
      <div className="flex shrink-0 flex-col gap-2">
        <p className="kol-media-picker-name break-all">{nameOf(file)}</p>
        <dl className="kol-media-picker-meta flex flex-col">
          {facts.map(([k, v]) => (
            <div key={k} className="flex justify-between border-t border-[var(--kol-ui-line)] py-1 first:border-t-0"><dt className="text-[var(--kol-oq-64)]">{k}</dt><dd className="capitalize text-[var(--kol-ui-value-ink,var(--kol-oq-96))]">{v}</dd></div>
          ))}
        </dl>
      </div>
    </>
  )
}

export default function MediaViewer({ variant = 'gallery', ...props }) {
  if (variant === 'window') return <ViewerWindow {...props} />
  if (variant === 'inline') return <ViewerInline {...props} />
  return <ViewerGallery {...props} />
}

function ViewerGallery({ open, media = [], index = 0, onIndexChange, onClose, actions }) {
  if (!open || !media[index]) return null

  const actionRow = typeof actions === 'function' ? actions(media[index], index) : actions

  return (
    <FullscreenOverlay open scrim onClose={onClose}>
      <ViewerStage media={media} index={index} onIndexChange={onIndexChange} />
      {media.length > 1 && (
        <div className="dark md:hidden mt-3 text-center kol-media-viewer-caption" aria-live="polite">{index + 1} / {media.length}</div>
      )}
      {actionRow && (
        <div className="mt-4 flex items-center justify-center gap-2">{actionRow}</div>
      )}
    </FullscreenOverlay>
  )
}
