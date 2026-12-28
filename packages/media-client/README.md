# @kolkrabbi/kol-media-client

Read-only client for the **kol-media CDN** (the bucket kol-media-admin manages). Plain ESM, no React, no build step: works in any modern toolchain (not Vite-bound; this package uses no `import.meta.glob`).

```js
import { listMedia, mediaUrl, isImageType, formatSize } from '@kolkrabbi/kol-media-client'

const objs = await listMedia('photoshoot/')   // [{ key, contentType, size }, …]
const src = mediaUrl(objs[0].key)             // https://r2.kolkrabbi.io/<key>
```

## The contract

Owned by **kol-media-admin**: this package is the typed SDK for it; its version bumps when the API shape changes.

```
GET <adminBase>/api/list?prefix=<folder>  →  { objects: [{ key, contentType, size }] }
public bytes:  <publicBase>/<key>
```

## Exports

| export | what |
|---|---|
| `listMedia(prefix?, { signal })` | list bucket objects; throws on non-OK |
| `mediaUrl(key)` | public URL for a key |
| `proxied(url)` | rewrite a CDN URL to the same-origin `/media/` proxy path (canvas safety, see below) |
| `isImageType(ct)` / `isVideoType(ct)` | content-type guards |
| `formatSize(bytes)` | bytes → human string |
| `createMediaClient({ adminBase, publicBase, proxyPath, buckets })` | factory bound to other hosts; `buckets` = an optional `{ id: { label, publicBase, writable } }` table, then `listMedia(prefix, { bucket })`, `mediaUrl(key, bucket)` and `buckets()` work per bucket (0.2.0). The bare exports above come from the default (production) instance |
| `session()` / `signIn(values)` / `signOut()` / `signInUrl(next)` | the account connection (see below); on a client made with a signed-in bucket |
| `uploadToLibrary(blob, key, { proxyPath })` | optional write helper: requires a consumer-side proxy, see below |

## The account connection

The client is the account connection every app hands its shell (kol-shell's `SignInPage` and `useSession`; the protocol is `docs/documentation/04-compositions/31-sign-in.md` in kol-ds-ui).

| call | what |
|---|---|
| `session()` | `{ signedIn }` from `<adminBase>/api/login`; never throws |
| `signIn(values)` | POSTs the form's values, `{ password }` with `email` passed through; a bare string is a password. Throws `HTTP <status>` on a non-OK answer |
| `signOut()` | DELETE on the login route, awaited. Throws `HTTP <status>` on a non-OK answer; a network or CORS failure throws too |
| `signInUrl(next)` | `<adminBase>/signin?next=<next>` |

## Canvas consumers

The CDN sends **no CORS headers**: a cross-origin `drawImage` taints the canvas. Load through `proxied(url)` and give your host a same-origin `/media/*` rewrite to the CDN (Vite `server.proxy` in dev, a rewrite rule in prod). The rewrite is consumer config, not this package's job.

## Uploads

`uploadToLibrary` POSTs to a **relative** consumer-side proxy (default `/api/library/upload`) that holds `ADMIN_PASSWORD` server-side and forwards to the bucket. The client prompts for the password once per tab (sessionStorage; a 401 re-prompts). If your app doesn't run such a proxy, don't import it.

## Not this package

kol-media-admin's authenticated **write** API (upload / rename / delete, Basic Auth) is a different client and stays in the admin app. Where write auth may go: [Media rules](https://github.com/Tor-Grimsson/kol-ds/blob/main/docs/documentation/10-products/03-media/01-overview.md).
