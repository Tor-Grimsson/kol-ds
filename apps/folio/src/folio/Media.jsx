/* fxr source: kol-fxr src/writer/Media.jsx (plan-2026-12-06-folio-home W4); the Image picker is KOL's MediaPicker since
   2026-12-06 (fxr's editor Media window). fxr's Media-bucket lookup for embeds is fxr's data (it has no
   private index) and is not taken: folio's embeds read the private index, as before. */
/* Images in Folio's documents (user, 2026-11-04): standard Markdown `![caption](url "title")` and Obsidian embeds
   `![[name.png]]`, `![[name.png|300]]` (a width), `![[name.png|A caption]]`. An embed is looked up in the private
   bucket's index (data/records/bucket.json) by its key or its file name; every image renders as a figure with its
   caption. In dev the private files come through record's dev server (shelf.js urlOf). */
import { useMemo } from 'react'
import { client } from './client'
import { KindPreview, MediaPicker, MediaPlayer } from '@kolkrabbi/kol-component'

const IMAGE = /\.(png|jpe?g|webp|gif|svg)$/i
const BUCKET = client().read('bucket')
export const IMAGES = BUCKET.folders.flatMap((f) => f.files).filter((f) => IMAGE.test(f.key))
const byName = (name) => IMAGES.find((f) => f.key === name) ?? IMAGES.find((f) => f.name === name.split('/').pop())

/* `![[name|opt]]` → `![caption](url "w=300")`; an embed that finds no file stays as written */
export function embeds(md, urlOf) {
  return md.replace(/!\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (all, name, opt) => {
    const file = byName(name.trim())
    if (!file) return all
    const width = /^\d+(x\d+)?$/.test(opt ?? '') ? opt.split('x')[0] : null
    const caption = width ? '' : (opt ?? '')
    return `![${caption}](${urlOf(file)}${width ? ` "w=${width}"` : ''})`
  })
}

/* a pasted image link (a bucket or any image URL) becomes Markdown */
export const pastedImage = (text) => (/^https?:\/\/\S+$/.test(text.trim()) && (IMAGE.test(text.trim().split('?')[0]) || BUCKETS.some((b) => b.host && text.includes(`//${b.host}/`))) ? `![](${text.trim()})` : null)

/* the image as a figure (KOL's Figure variant="folio" since Folio batch E): the caption from the alt text, a width from
   `"w=300"` */
export function figureOf({ src, alt, title }) {
  const width = /^w=(\d+)$/.exec(title ?? '')?.[1]
  return { src, alt, width, caption: alt || (width ? undefined : title) }
}

/* the editor's Image picker: KOL's MediaPicker (plan-2026-12-06-media-kolbox 3.2), fxr's Media window, on the four
   buckets (user, 2026-11-04: "what bucket? I have 4") through a client made from folio's own. Private comes from record's
   own index of kol-private and inserts `![[key]]` (resolved through the sign-in); the three public buckets are listed live
   from media's API and insert their full link `![](url)`, so nothing needs resolving later. The old grid window is in
   _local/retired/166-media-kolbox-menus/folio-Media.jsx. */
const BUCKETS = client().read('buckets')
const lists = {}, rows = {}
const listOf = (b) => (lists[b.id] ??= client().list(b.id).then((l) => (rows[b.id] = l)))
const asObject = (f) => ({ ...f, contentType: `image/${f.key.split('.').pop().toLowerCase()}` })

export function ImagePicker({ urlOf, onPick, onClose }) {
  const picker = useMemo(() => ({
    buckets: () => BUCKETS.map((b) => ({ id: b.id, label: b.label })),
    listMedia: (_, { bucket } = {}) => (bucket === 'private' || !bucket ? Promise.resolve(IMAGES.map(asObject))
      : listOf(BUCKETS.find((b) => b.id === bucket)).then((l) => l.map(asObject))),
    mediaUrl: (key, bucket) => {
      const f = (bucket === 'private' || !bucket ? IMAGES : rows[bucket] ?? []).find((o) => o.key === key)
      return f?.url ?? (f ? urlOf(f) : key)
    },
  }), [urlOf])
  return (
    <MediaPicker open onClose={onClose} client={picker} accept={['image']} title="Insert an image"
      onSelect={(url, { key, bucket }) => onPick(bucket === 'private' || !bucket ? IMAGES.find((f) => f.key === key) : { key, url })} />
  )
}

/* Sound and video in Folio's documents (user, 2026-11-05: "implement video/audio media player in the folio ebook reader.
   just take something from media"): a link to an audio or video file plays where it stands, in media's own player —
   kol-component `MediaPlayer`, the one Quick Look uses. The link's text stays above it as its name. */
const AUDIO = /\.(mp3|wav|m4a|flac|aac|ogg)$/i
const VIDEO = /\.(mp4|mov|webm|m4v)$/i
const PDF = /\.pdf$/i
export const mediaKind = (href = '') => {
  const path = href.split(/[?#]/)[0]
  return AUDIO.test(path) ? 'audio' : VIDEO.test(path) ? 'video' : PDF.test(path) ? 'pdf' : null
}
export function Player({ href, children }) {
  const kind = mediaKind(href)
  return (
    <span className="my-[0.5em] flex flex-col gap-1.5">
      <span className="text-muted text-[0.8em]">{children}</span>
      {/* a PDF shows its first page, KOL's KindPreview (W5.2: record's documents link PDFs in its buckets) */}
      {kind === 'pdf' ? <a href={href} target="_blank" rel="noreferrer" className="block aspect-[1/1.414] w-full max-w-60"><KindPreview o={{ key: href, url: href }} fit="tile" /></a>
        : <MediaPlayer variant={kind} src={href} ext={href.split(/[?#]/)[0].split('.').pop()} preload={kind === 'video' ? 'metadata' : 'none'} className={kind === 'video' ? 'w-full overflow-hidden rounded-[8px]' : 'w-full'} />}
    </span>
  )
}
