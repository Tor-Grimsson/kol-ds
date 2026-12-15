import { useMemo } from 'react'
import { client } from './client.js'
import { MediaPicker } from '@kolkrabbi/kol-component'

const IMAGE = /\.(png|jpe?g|webp|gif|svg)$/i
let images, buckets
const IMAGES_ = () => (images ??= (client()?.read('bucket')?.folders ?? []).flatMap((f) => f.files).filter((f) => IMAGE.test(f.key)))
const BUCKETS_ = () => (buckets ??= client()?.read('buckets') ?? [])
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

export const pastedImage = (text) => (/^https?:\/\/\S+$/.test(text.trim()) && (IMAGE.test(text.trim().split('?')[0]) || BUCKETS_().some((b) => b.host && text.includes(`//${b.host}/`))) ? `![](${text.trim()})` : null)

export { figureOf } from '@kolkrabbi/kol-framework'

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

