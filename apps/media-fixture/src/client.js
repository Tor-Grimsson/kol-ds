
import * as bucket from './bucket.js'
import * as d1 from './d1.js'
import * as library from './library.js'
import { fileUrl } from './assets-urls.js'

d1.reset({ idOf: bucket.idOf })

const B = (b) => b ?? 'r2'
const urlFor = (key, b = 'r2') =>
  bucket.urlOf(b, key) ?? fileUrl(bucket.fileOf(b, key)) ?? `fixture:///${key}`
const isDir = (p) => p.endsWith('/')

const noHeight = (s) => { if (!s) return s; const { columnHeight: _h, ...rest } = s; return rest }

let signedIn = true

export function createFixtureClient({ settings } = {}) {
  return {
    session: async () => ({ signedIn }),
    signIn: async () => { signedIn = true; return { signedIn } },
    signOut: async () => { signedIn = false; return { signedIn } },
    signInUrl: () => '#signin',
    buckets: () => bucket.buckets().filter((b) => !b.signedIn || signedIn),
    async listMedia(prefix = '', { bucket: b } = {}) {
      return bucket.list(B(b), prefix).map((o) => ({ ...o, tags: d1.tagsOfFile(o.id), favourite: d1.isFavourite(o.id) }))
    },
    mediaUrl: (key, b) => urlFor(key, B(b)),
    downloadUrl: (key, b) => urlFor(key, B(b)),
    proxied: (url) => url,
    folderTree: () => bucket.folderTree(),

    async deleteObject(key, b) { return bucket.remove(B(b), key) },
    async renameObject(from, to, b) {
      const r = bucket.rename(B(b), from, to)
      if (isDir(r.from ?? from)) d1.movePath(B(b), r.from, r.to)
      return r
    },
    async createFolder(path, b) { return bucket.createFolder(B(b), path) },
    async createFile(key, b, text) {
      const r = bucket.put(B(b), key, { size: 0, url: 'data:,' })
      if (text != null) bucket.writeText(B(b), key, text)
      d1.logEvent(B(b), 'created', { fileId: bucket.idOf(B(b), key) })
      return r
    },
    async uploadFile(file, key, b) {
      const url = typeof Blob !== 'undefined' && file instanceof Blob ? URL.createObjectURL(file) : undefined
      const r = bucket.put(B(b), key, { size: file?.size, contentType: file?.type, url })
      d1.logEvent(B(b), 'uploaded', { fileId: bucket.idOf(B(b), key) })
      return r
    },
    async copyObject(from, to, b) { return bucket.copy(B(b), from, to) },

    trashList: (b) => bucket.trashList(b),
    async restore(id) { return bucket.restore(id) },
    async purge(id) { const r = bucket.purge(id); d1.dropFiles(r.fileIds); return r },
    async emptyTrash(b) { const r = bucket.emptyTrash(b); d1.dropFiles(r.fileIds); return r },

    async readText(key, b) {
      const saved = bucket.textOf(B(b), key)
      if (saved != null) return { text: saved }
      const url = urlFor(key, B(b))
      const text = url.startsWith('fixture:') ? '' : await fetch(url).then((r) => r.text()).catch(() => '')
      return { text }
    },
    async writeText(key, text, b) {
      const r = bucket.writeText(B(b), key, text)
      d1.logEvent(B(b), 'edited', { fileId: bucket.idOf(B(b), key) })
      return r
    },

    async setTags(path, tags, b) {
      if (isDir(path)) return { path, tags: d1.setFolderTags(B(b), path, tags) }
      const id = bucket.idOf(B(b), path)
      if (!id) throw new Error(`${path} not found`)
      return { path, tags: d1.setFileTags(id, tags) }
    },
    async setFavourite(path, on, b) {
      if (isDir(path)) return { path, favourite: d1.setFolderFavourite(B(b), path, on) }
      const id = bucket.idOf(B(b), path)
      if (!id) throw new Error(`${path} not found`)
      return { path, favourite: d1.setFavourite(id, on) }
    },
    async folderInfo(b) { return d1.folderInfo(B(b)) },
    async recent(b, limit) {
      return d1.recent(B(b), limit).map((e) => {
        const key = e.fileId ? bucket.keyOfId(B(b), e.fileId) : e.path
        return key ? { kind: e.kind, at: e.at, key } : null
      }).filter(Boolean)
    },
    async logEvent(kind, path, b) {
      const ref = isDir(path) ? { path } : { fileId: bucket.idOf(B(b), path) }
      if (ref.path || ref.fileId) d1.logEvent(B(b), kind, ref)
      return { ok: true }
    },

    async loadSettings(b) { return noHeight(await (settings ? settings.load(B(b)) : d1.loadSettings(B(b)))) },
    async saveSettings(b, s) { return settings ? settings.save(B(b), noHeight(s)) : d1.saveSettings(B(b), noHeight(s)) },
    async loadToolSettings(tool) { return d1.loadToolSettings(tool) },
    async saveToolSettings(tool, s) { return d1.saveToolSettings(tool, s) },

    async listNotes() { return library.listNotes() },
    async loadNote(slug) { return library.loadNote(slug) },
    async saveNote(note) { return library.saveNote(note) },
    async deleteNote(slug) { return library.deleteNote(slug) },
    async listDecks() { return library.listDecks() },
    async loadDeck(slug) { return library.loadDeck(slug) },
    async saveDeck(deck) { return library.saveDeck(deck) },
    async deleteDeck(slug) { return library.deleteDeck(slug) },

    reset: () => { bucket.reset(); d1.reset({ idOf: bucket.idOf }); library.reset() },
  }
}

export const fixtureClient = createFixtureClient()
export default fixtureClient
