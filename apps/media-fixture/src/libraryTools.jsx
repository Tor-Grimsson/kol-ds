import { useEffect, useMemo, useState } from 'react'

const BUCKET = 'r2'
const nameOf = (key) => key.split('/').pop() || key

const NOTES_HEADER = { title: 'NOTES' }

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
