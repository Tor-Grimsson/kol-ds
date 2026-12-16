/**
 * @kolkrabbi/kol-media-client — read-only client for the kol-media CDN.
 *
 * Consolidates the byte-identical mediaLibrary.js copies from kol-labs-single
 * and kol-design-editor into one published package. Plain ESM, no React.
 *
 *   import { listMedia, mediaUrl } from '@kolkrabbi/kol-media-client'
 *   const objs = await listMedia('photoshoot/')  // [{ key, contentType, size }]
 *   <img src={mediaUrl(obj)} />                  // https://r2.kolkrabbi.io/<storageKey ?? key>
 *
 * The contract (owned by kol-media-admin — bump this package when it changes):
 *   GET <adminBase>/api/list?prefix=<folder> → { objects: [{ key, contentType, size }] }
 *   public bytes: <publicBase>/<key>
 *
 * Canvas consumers (getImageData / export reads pixels): the CDN sends no CORS
 * headers, so cross-origin loads taint the canvas — load through `proxied(url)`
 * and give the consumer host a same-origin /media/* rewrite to the CDN
 * (vite proxy in dev, a host rewrite in prod). The rewrite is consumer config,
 * not this package's job.
 *
 * NOT this package: kol-media-admin's authenticated write API (upload / rename /
 * delete with Basic Auth). That client stays in the admin app — don't embed
 * write auth in a browser-shipped package.
 */

const DEFAULTS = {
  adminBase: 'https://media.kolkrabbi.io',
  publicBase: 'https://r2.kolkrabbi.io',
  proxyPath: '/media/',
}

/**
 * THE BUCKET TABLE (MediaClientBucketTable, kol-fxr + kol-mirror 2026-08-28).
 * It shipped as a consumer's job and was immediately copied byte-for-byte into
 * two of them — and the duplicated fact is not a label, it is **which store
 * sends `Access-Control-Allow-Origin`**, i.e. which one taints a canvas when
 * loaded directly. That is kol-r2b2's infrastructure state, it changes without
 * this repo hearing, and it changed the day after the table existed twice.
 *
 * The failure is silent and asymmetric, which is why it belongs in one place:
 *   stale `proxy: true`  → a pointless extra hop; everything still works
 *   stale `proxy: false` → the canvas is tainted and `getImageData` THROWS on
 *                          the first read — every photo filter, the whole
 *                          effect chain and every export path in kol-fxr
 *
 * ⚠ `r2.proxy` STAYS `true` even though `r2.kolkrabbi.io` has sent
 * `access-control-allow-origin: *` since 2026-08-27 (verified with curl). The
 * header is on the RESPONSE, not the object: anything already in a user's cache
 * from a pre-policy load stays non-CORS and still taints, however the URL
 * behaves now. `crossOrigin="anonymous"` is the fix — it partitions the cache
 * so the browser refetches instead of reusing the tainted entry — and it must
 * be in place BEFORE the proxy comes off. kol-r2b2's sequence, which both
 * consumers follow: attribute first behind the proxy → one surface direct →
 * the rest → delete the rewrites. Flipping this flag is a deliberate release
 * with this paragraph next to it, never a default that quietly lands.
 */
export const KOL_BUCKETS = {
  r2:      { id: 'r2',      label: 'R2 · media',   publicBase: 'https://r2.kolkrabbi.io',  proxy: true  },
  b2:      { id: 'b2',      label: 'B2 · website', publicBase: 'https://b2.kolkrabbi.io',  proxy: false },
  b2vault: { id: 'b2vault', label: 'B2 · vault',   publicBase: 'https://b2v.kolkrabbi.io', proxy: false },
  private: { id: 'private', label: 'R2 · private', publicBase: 'https://private.kolkrabbi.io', proxy: false, writable: true, signedIn: true },
}

export const isImageType = (ct) => !!ct && ct.startsWith('image/')
export const isVideoType = (ct) => !!ct && ct.startsWith('video/')

export function formatSize(bytes) {
  if (bytes == null || !Number.isFinite(bytes)) return ''
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / 1024 / 1024).toFixed(1)} MB`
  return `${(bytes / 1024 / 1024 / 1024).toFixed(2)} GB`
}

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/**
 * Build a client bound to a media host pair. Omit options for the production
 * Kolkrabbi hosts (the common case — the bare named exports below come from
 * this default instance).
 */
export function createMediaClient({
  adminBase = DEFAULTS.adminBase,
  publicBase = DEFAULTS.publicBase,
  proxyPath = DEFAULTS.proxyPath,
  buckets = null,
} = {}) {
  const cdnPrefix = new RegExp(`^${escapeRe(publicBase)}/`)
  const merged = buckets === true ? KOL_BUCKETS
    : Array.isArray(buckets) ? Object.fromEntries(
        buckets.map((b, i) => [b.id ?? String(i), b])
      )
    : buckets ? Object.fromEntries(
        [...new Set([...Object.keys(KOL_BUCKETS), ...Object.keys(buckets)])]
          .map((id) => [id, { ...KOL_BUCKETS[id], ...buckets[id] }])
      )
    : null
  const table = merged ? Object.fromEntries(Object.entries(merged).map(([id, b]) => [id, { id, ...b }])) : {}
  const rewrites = Object.values(table)
    .filter((b) => b.publicBase)
    .map((b) => ({ re: new RegExp(`^${escapeRe(b.publicBase)}/`), proxy: b.proxy !== false }))
    .sort((a, b) => b.re.source.length - a.re.source.length)

  const mediaUrl = (keyOrRow, bucket) => {
    const key = typeof keyOrRow === 'object' && keyOrRow ? (keyOrRow.storageKey ?? keyOrRow.key) : keyOrRow
    return `${table[bucket]?.publicBase ?? publicBase}/${key}`
  }

  let signedIn = false
  const hasPrivate = () => Object.values(table).some((b) => b.signedIn)
  const login = (init) => fetch(`${adminBase}/api/login`, { credentials: 'include', ...init })
  async function session() {
    if (!hasPrivate()) return { signedIn: false }
    try {
      const res = await login()
      signedIn = res.ok ? Boolean((await res.json()).signedIn) : false
    } catch { signedIn = false }
    return { signedIn }
  }
  async function signIn(values) {
    const { password, email } = typeof values === 'string' ? { password: values } : values ?? {}
    const res = await login({ method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(email ? { email, password } : { password }) })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    return session()
  }
  async function signOut() {
    const res = await login({ method: 'DELETE' })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    signedIn = false
    return { signedIn }
  }
  const signInUrl = (next = '') => `${adminBase}/signin${next ? `?next=${encodeURIComponent(next)}` : ''}`

  const bucketList = () => Object.values(table).filter((b) => !b.signedIn || signedIn)

  const proxied = (url) => {
    if (!rewrites.length) return url.replace(cdnPrefix, proxyPath)
    const hit = rewrites.find((r) => r.re.test(url))
    if (!hit) return url
    return hit.proxy ? url.replace(hit.re, proxyPath) : url
  }

  async function listMedia(prefix = '', { signal, bucket } = {}) {
    const params = new URLSearchParams()
    if (prefix) params.set('prefix', prefix)
    if (bucket) params.set('bucket', bucket)
    const res = await fetch(`${adminBase}/api/list?${params}`, { signal, credentials: table[bucket]?.signedIn ? 'include' : 'same-origin' })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const data = await res.json()
    return data.objects || []
  }

  return { adminBase, publicBase, mediaUrl, proxied, listMedia, buckets: bucketList, session, signIn, signOut, signInUrl }
}

export const mediaClient = createMediaClient()
export const { mediaUrl, proxied, listMedia } = mediaClient

const ADMIN_PW_KEY = 'kol_admin_pw'
function adminPassword() {
  let pw = sessionStorage.getItem(ADMIN_PW_KEY)
  if (!pw) {
    pw = window.prompt('Admin password (to upload to the library):') || ''
    if (pw) sessionStorage.setItem(ADMIN_PW_KEY, pw)
  }
  return pw
}

/** Upload a blob to the media library via the consumer's upload proxy.
 *  `key` is the bucket path, e.g. "radar/dither-1718.png". */
export async function uploadToLibrary(blob, key, { proxyPath = '/api/library/upload' } = {}) {
  const type = blob.type || 'application/octet-stream'
  const r = await fetch(`${proxyPath}?key=${encodeURIComponent(key)}&type=${encodeURIComponent(type)}`, {
    method: 'POST',
    headers: { 'x-admin-password': adminPassword() },
    body: blob,
  })
  if (r.status === 401) { sessionStorage.removeItem(ADMIN_PW_KEY); throw new Error('401 — wrong admin password, try again') }
  if (!r.ok) throw new Error(`${r.status} ${await r.text()}`)
  return r.json()
}

export { prepareUpload, isOptimisable, cleanName, videoThumb } from './upload.js'
