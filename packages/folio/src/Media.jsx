/* fxr source: kol-fxr src/writer/Media.jsx (plan-2026-12-06-folio-home W4); the Image picker is KOL's MediaPicker since
   2026-12-06 (fxr's editor Media window). An embed the private index does not hold is looked up in the first public
   bucket, as fxr's was (fxr has no private index): one writer for both, plan-2026-12-09-fxr-forks-home 2.2. */
/* Images in Folio's documents (user, 2026-11-04): standard Markdown `![caption](url "title")` and Obsidian embeds
   `![[name.png]]`, `![[name.png|300]]` (a width), `![[name.png|A caption]]`. An embed is looked up in the private
   bucket's index (data/records/bucket.json) by its key or its file name; every image renders as a figure with its
   caption. In dev the private files come through record's dev server (shelf.js urlOf). */
import { useMemo } from 'react'
import { client } from './client.js'
import { MediaPicker } from '@kolkrabbi/kol-component'

const IMAGE = /\.(png|jpe?g|webp|gif|svg)$/i
/* read at the first use, not when the module loads: a host that takes only Rich (kol-fxr) sets no client, and the read
   at load killed its import (kol-fxr 2026-12-09). No client reads as no images and no buckets. */
let images, buckets
const IMAGES_ = () => (images ??= (client()?.read('bucket')?.folders ?? []).flatMap((f) => f.files).filter((f) => IMAGE.test(f.key)))
const BUCKETS_ = () => (buckets ??= client()?.read('buckets') ?? [])
/* the first public bucket, listed the first time a document holds an embed; `kol:write-media` tells the page to draw
   again once the list lands */
let media = null
export const MEDIA_LISTED = 'kol:write-media'
const listMedia = () => {
  const b = BUCKETS_().find((x) => x.id !== 'private')
  if (media || !b) return
  media = []
  listOf(b).then((l) => { media = l; window.dispatchEvent(new Event(MEDIA_LISTED)) }).catch(() => {})
}
const findIn = (list, name) => list?.find((f) => f.key === name) ?? list?.find((f) => f.name === name.split('/').pop())
const byName = (name) => findIn(IMAGES_(), name) ?? findIn(media, name)

/* `![[name|opt]]` → `![caption](url "w=300")`; an embed that finds no file stays as written */
export function embeds(md, urlOf) {
  if (md.includes('![[')) listMedia()
  return md.replace(/!\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (all, name, opt) => {
    const file = byName(name.trim())
    if (!file) return all
    const width = /^\d+(x\d+)?$/.test(opt ?? '') ? opt.split('x')[0] : null
    const caption = width ? '' : (opt ?? '')
    return `![${caption}](${urlOf(file)}${width ? ` "w=${width}"` : ''})`
  })
}

/* a pasted image link (a bucket or any image URL) becomes Markdown */
export const pastedImage = (text) => (/^https?:\/\/\S+$/.test(text.trim()) && (IMAGE.test(text.trim().split('?')[0]) || BUCKETS_().some((b) => b.host && text.includes(`//${b.host}/`))) ? `![](${text.trim()})` : null)

/* the image as a figure is KOL's (kol-framework MarkdownBody); the editor's preview reads it from here */
export { figureOf } from '@kolkrabbi/kol-framework'

/* the editor's Image picker: KOL's MediaPicker (plan-2026-12-06-media-kolbox 3.2), fxr's Media window, on the four
   buckets (user, 2026-11-04: "what bucket? I have 4") through a client made from folio's own. Private comes from record's
   own index of kol-private and inserts `![[key]]` (resolved through the sign-in); the three public buckets are listed live
   from media's API and insert their full link `![](url)`, so nothing needs resolving later. The old grid window is in
   _local/retired/166-media-kolbox-menus/folio-Media.jsx. */
const lists = {}, rows = {}
const listOf = (b) => (lists[b.id] ??= client().list(b.id).then((l) => (rows[b.id] = l)))
const asObject = (f) => ({ ...f, contentType: `image/${f.key.split('.').pop().toLowerCase()}` })

export function ImagePicker({ urlOf, onPick, onClose }) {
  const picker = useMemo(() => ({
    buckets: () => BUCKETS_().map((b) => ({ id: b.id, label: b.label })),
    listMedia: (_, { bucket } = {}) => (bucket === 'private' || !bucket ? Promise.resolve(IMAGES_().map(asObject))
      : listOf(BUCKETS_().find((b) => b.id === bucket)).then((l) => l.map(asObject))),
    mediaUrl: (key, bucket) => {
      const f = (bucket === 'private' || !bucket ? IMAGES_() : rows[bucket] ?? []).find((o) => o.key === key)
      return f?.url ?? (f ? urlOf(f) : key)
    },
  }), [urlOf])
  return (
    <MediaPicker open onClose={onClose} client={picker} accept={['image']} title="Insert an image"
      onSelect={(url, { key, bucket }) => onPick(bucket === 'private' || !bucket ? IMAGES_().find((f) => f.key === key) : { key, url })} />
  )
}

