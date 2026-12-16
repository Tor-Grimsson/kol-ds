#!/usr/bin/env node
/**
 * selftest.mjs — the package's own check: `node src/selftest.mjs`.
 *
 * IT LIVES IN ITS OWN FILE, and that is the whole lesson (kol-mirror,
 * 2026-08-28). 0.3.0 and 0.3.1 carried this block at the bottom of `index.js`
 * behind `if (import.meta.url === `file://${process.argv[1]}`)`. A top-level
 * `if` EVALUATES on every import, `process` does not exist in a browser, and so
 * the module threw `ReferenceError: process is not defined` before a single
 * export was reachable — a white screen in any consumer that imported the
 * package at all. mirror's studio took it on adoption.
 *
 * A `typeof process !== 'undefined' &&` guard would have fixed that instance.
 * Moving the file removes the class: a browser-shipped module now has no
 * Node-only term in it anywhere, so the next person adding a check cannot
 * reintroduce this by writing a slightly different guard.
 *
 * The bug was also invisible to the check itself — `node index.js` is the one
 * environment where that line works, and it was the only one it ran in. Hence
 * the browser-shaped case at the end here.
 */
import { createMediaClient, KOL_BUCKETS, formatSize, prepareUpload, isOptimisable, cleanName } from './index.js'

const eq = (got, want, what) => {
  if (JSON.stringify(got) !== JSON.stringify(want)) throw new Error(`${what}: ${JSON.stringify(got)} !== ${JSON.stringify(want)}`)
}

const a = createMediaClient({ buckets: true })
eq(a.buckets().map((b) => b.id), ['r2', 'b2', 'b2vault'], 'buckets: true is the table')
eq(a.proxied('https://r2.kolkrabbi.io/01.jpg'), '/media/01.jpg', 'proxy: true rewrites')
eq(a.proxied('https://b2.kolkrabbi.io/x.jpg'), 'https://b2.kolkrabbi.io/x.jpg', 'proxy: false passes through')
eq(a.proxied('https://other.io/x.jpg'), 'https://other.io/x.jpg', 'unknown host passes through')
eq(createMediaClient({ buckets: KOL_BUCKETS }).buckets(), a.buckets(), 'verbatim merges to itself')
eq(createMediaClient({ buckets: { r2: { label: 'Media' } } }).buckets().map((b) => b.label),
   ['Media', 'B2 · website', 'B2 · vault'], 'an override overrides only')
const c = createMediaClient()
eq(c.buckets(), [], 'no table = no buckets')
eq(c.proxied('https://r2.kolkrabbi.io/01.jpg'), '/media/01.jpg', 'no table = the old rewrite')
eq([formatSize(null), formatSize(undefined), formatSize(NaN), formatSize(0)], ['', '', '', '0 B'],
   'a sizeless object formats to nothing, and 0 is still a size')

eq(cleanName('*HERO Shot.PNG'), 'hero-shot.png', 'cleanName slugs and keeps the extension')
eq([{ type: 'image/png' }, { type: 'image/jpeg' }, { type: 'image/svg+xml' }, { type: 'image/gif' }, { type: 'video/mp4' }].map(isOptimisable),
   [true, true, false, false, false], 'only stills are optimisable')
const png = new File([new Uint8Array(8)], 'Render 01.png', { type: 'image/png' })
eq((await prepareUpload(png, { folder: '/labs/', optimise: false })).map((o) => [o.key, o.blob === png]),
   [['labs/render-01.png', true]], 'optimise off = the file as is, under its clean name')
eq((await prepareUpload(new File(['<svg/>'], 'Logo.svg', { type: 'image/svg+xml' }), { folder: 'a' })).map((o) => o.key),
   ['a/logo.svg'], 'svg passes through')
const mp4 = await prepareUpload(new File([new Uint8Array(8)], 'clip.mp4', { type: 'video/mp4' }))
eq([mp4.length, mp4[0].key, 'thumb' in mp4[0]], [1, 'clip.mp4', true], 'video passes through with a thumb slot')

{
  const calls = []
  let answer = false
  let loginStatus = 200
  const realFetch = globalThis.fetch
  globalThis.fetch = async (url, init = {}) => {
    calls.push([String(url), init.method ?? 'GET', init.credentials, init.body])
    if (String(url).endsWith('/api/login')) return new Response(JSON.stringify({ signedIn: answer }), { status: loginStatus })
    return new Response(JSON.stringify({ objects: [] }), { status: 200 })
  }
  try {
    const c = createMediaClient({ buckets: true })
    eq(c.buckets().map((b) => b.id), ['r2', 'b2', 'b2vault'], 'private hidden before any session')
    eq(await c.session(), { signedIn: false }, 'signed out')
    answer = true
    eq(await c.session(), { signedIn: true }, 'signed in')
    eq(c.buckets().map((b) => b.id), ['r2', 'b2', 'b2vault', 'private'], 'private shows signed in')
    await c.listMedia('', { bucket: 'private' })
    await c.listMedia('', { bucket: 'r2' })
    eq(calls.slice(-2).map((x) => x[2]), ['include', 'same-origin'], 'only the private list carries the cookie')
    await c.signIn({ email: 'a@b.c', password: 'pw' })
    eq(JSON.parse(calls.at(-2)[3]), { email: 'a@b.c', password: 'pw' }, 'signIn takes the form values')
    await c.signIn('pw')
    eq(JSON.parse(calls.at(-2)[3]), { password: 'pw' }, 'signIn still takes a bare password')
    eq(await c.signOut(), { signedIn: false }, 'signOut answers signed out')
    loginStatus = 500
    let threw = false
    try { await c.signOut() } catch { threw = true }
    eq(threw, true, 'signOut throws on a non-OK answer')
    loginStatus = 200
    eq(c.signInUrl('https://brand.kolkrabbi.io/x'), 'https://media.kolkrabbi.io/signin?next=https%3A%2F%2Fbrand.kolkrabbi.io%2Fx', 'signInUrl')
    const before = calls.length
    eq(await createMediaClient().session(), { signedIn: false }, 'no table, no session call')
    eq(calls.length, before, 'a client without a private bucket never calls the API')
  } finally { globalThis.fetch = realFetch }
}

const savedProcess = globalThis.process
delete globalThis.process
try {
  const fresh = await import(`./index.js?browser=${savedProcess.hrtime.bigint()}`)
  if (typeof fresh.createMediaClient !== 'function') throw new Error('exports unreachable without `process`')
} finally {
  globalThis.process = savedProcess
}

console.log('kol-media-client: 23 checks passed (including a no-`process` import)')
