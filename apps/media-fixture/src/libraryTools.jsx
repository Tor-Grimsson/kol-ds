import { useEffect, useMemo, useState } from 'react'
import { SEED_LAYOUTS } from './deckSeed.js'

const BUCKET = 'r2'
const nameOf = (key) => key.split('/').pop() || key

const NOTES_HEADER = { title: 'NOTES' }
const DECKS_HEADER = { title: 'DECKS' }

/** kol-notes' `Notes` props: the client, and every bucket file as something Attach can insert. */
export function useNotesTool({ client, bucket = BUCKET, refreshKey }) {
  const [objects, setObjects] = useState([])
  useEffect(() => {
    let live = true
    client.listMedia('', { bucket }).then((all) => live && setObjects(all))
    return () => { live = false }
  }, [client, bucket, refreshKey])
  const assets = useMemo(() => objects.map((o) => ({ key: o.key, name: nameOf(o.key), url: client.mediaUrl(o.key, bucket), contentType: o.contentType })), [client, bucket, objects])
  return { props: { client, assets, header: NOTES_HEADER } }
}

/** kol-deck's `Decks` props: the client, olina's layouts, the bucket as picker and upload target. */
export function useDecksTool({ client, bucket = BUCKET }) {
  const props = useMemo(() => ({
    client,
    header: DECKS_HEADER,
    layouts: SEED_LAYOUTS,
    mediaClient: client,
    onUpload: async (file) => {
      const key = `decks/${Date.now().toString(36)}-${file.name}`
      await client.uploadFile(file, key, bucket)
      return client.mediaUrl(key, bucket)
    },
  }), [client, bucket])
  return { props }
}
