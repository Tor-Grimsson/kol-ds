import { useState } from 'react'
import { kindOf } from '@kolkrabbi/kol-component/utilities/mediaKinds'
import { useModal } from '@kolkrabbi/kol-component/molecules/Modal'
import { isOptimisable, prepareUpload } from '@kolkrabbi/kol-media-client'
import { DEFAULTS } from './defaults.js'
export { DEFAULTS }
export { useMediaTool, TOOL_SHORTCUTS } from './tool.jsx'
export { useNotesTool, useDecksTool } from './libraryTools.jsx'

const THUMBABLE = new Set(['image', 'video'])

export const formatDate = (iso) => {
  if (!iso) return ''
  const d = new Date(iso)
  return Number.isNaN(+d) ? iso : `${d.getDate()}.${d.getMonth() + 1}.${d.getFullYear()}`
}

const BUCKET_KEY = 'kol-media:bucket'

export function useFixtureMedia({ client, title = 'MEDIA', setPrefix = () => {}, defaults = DEFAULTS }) {
  const BUCKETS = Object.fromEntries(client.buckets().map((b) => [b.id, b]))
  const [bucketId, setBucketId] = useState(() => {
    try { const v = localStorage.getItem(BUCKET_KEY); if (v && BUCKETS[v]) return v } catch {   }
    return 'r2'
  })
  const bucket = BUCKETS[bucketId]
  const [refreshKey, setRefreshKey] = useState(0)

  const [folderTree, setFolderTree] = useState(() => client.folderTree())
  const modal = useModal()
  const [uploadChoice, setUploadChoice] = useState({})
  const touched = () => { setFolderTree(client.folderTree()); setRefreshKey((k) => k + 1) }

  const switchBucket = (id) => {
    if (!BUCKETS[id]) return
    setBucketId(id)
    try { localStorage.setItem(BUCKET_KEY, id) } catch {   }
    setPrefix('')
    setRefreshKey((k) => k + 1)
  }

  const clearChanges = () => { client.reset(); setPrefix(''); touched() }

  const unroot = (p) => {
    const vroot = `${title}/${bucket.label}/`
    return p.startsWith(vroot) ? p.slice(vroot.length) : p
  }
  const folderMeta = (path) => {
    const c = folderTree[bucketId]?.counts?.[unroot(path)]
    return c ? `${c.files} item${c.files === 1 ? '' : 's'}` : ''
  }
  const thumbnailFor = (o) => {
    const kind = kindOf(o)
    if (!THUMBABLE.has(kind)) return null
    const url = client.mediaUrl(unroot(o.key), bucketId)
    return kind === 'video'
      ? <video src={`${url}#t=0.1`} preload="metadata" muted playsInline className="w-full h-full object-cover" />
      : <img src={url} alt="" loading="lazy" decoding="async" className="w-full h-full object-cover" />
  }

  const fileActions = {
    createFolder: async (path) => { await client.createFolder(path, bucketId); touched() },
    createFile: async (key) => { await client.createFile(key, bucketId); touched() },
    rename: async (from, to) => { await client.renameObject(from, to, bucketId); touched() },
    move: async (path, destFolder) => {
      const name = path.replace(/\/$/, '').split('/').pop()
      await client.renameObject(path, `${destFolder}${name}${path.endsWith('/') ? '/' : ''}`, bucketId)
      touched()
    },
    remove: async (path) => { await client.deleteObject(path, bucketId); touched() },
    items: [
      {
        label: 'Duplicate',
        icon: 'copy',
        when: (t) => t.type === 'file',
        run: async (t) => {
          const taken = new Set((await client.listMedia('', { bucket: bucketId })).map((o) => o.key))
          for (const key of (t.targets ?? [t.path]).filter((k) => !k.endsWith('/'))) {
            const dot = key.lastIndexOf('.')
            const [base, ext] = dot > key.lastIndexOf('/') + 1 ? [key.slice(0, dot), key.slice(dot)] : [key, '']
            let next = `${base} copy${ext}`
            for (let n = 2; taken.has(next); n++) next = `${base} copy ${n}${ext}`
            taken.add(next)
            await client.copyObject(key, next, bucketId)
          }
          touched()
        },
      },
    ],
  }

  const onDropFiles = async (files, folder) => {
    const list = Array.from(files)
    let opts = { optimise: false, keepOriginals: false }
    if (list.some(isOptimisable)) {
      const last = uploadChoice[bucketId] ?? { optimise: true, keepOriginals: true }
      const { ok, values } = await modal.confirm('Web-optimise raster images?', {
        okLabel: 'Upload',
        options: [
          { id: 'optimise', label: 'Optimise', hint: '≤2560 px, ≤500 KB', defaultValue: last.optimise },
          { id: 'keepOriginals', label: 'Keep originals', hint: 'original/<name>', defaultValue: last.keepOriginals },
        ],
      })
      if (!ok) return
      setUploadChoice((c) => ({ ...c, [bucketId]: values }))
      opts = values
    }
    for (const f of list) {
      for (const { key, blob } of await prepareUpload(f, { folder, ...opts })) await client.uploadFile(blob, key, bucketId)
    }
    touched()
  }

  const props = {
    client,
    title,
    fileActions: bucket.writable ? fileActions : undefined,
    onDropFiles,
    trash: bucket.writable ? {
      items: client.trashList(bucketId),
      restore: async (id) => { await client.restore(id); touched() },
      purge: async (id) => { await client.purge(id); touched() },
      empty: async () => { await client.emptyTrash(bucketId); touched() },
    } : undefined,
    bucket: bucketId,
    onBucketChange: switchBucket,
    ...(defaults && { defaults }),
    refreshKey,
    folderMeta,
    thumbnailFor,
    formatDate,
    folderTree,
  }

  return { props, bucket, bucketId, buckets: Object.values(BUCKETS), switchBucket, touched, clearChanges, fileActions, refreshKey }
}
