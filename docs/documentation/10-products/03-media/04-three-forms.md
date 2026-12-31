---
title: Three forms
type: reference
status: active
created: 2026-12-31
updated: 2026-12-31
description: Media as an app, a window or a place
sources:
  - packages/component/src/organisms/MediaLibrary.jsx
  - packages/component/src/organisms/MediaPicker.jsx
  - packages/component/src/organisms/MediaFeature.jsx
  - packages/folio/src/FolioMedia.jsx
tags:
  - domain/compositions
  - domain/app-shell
  - domain/media
related:
  - "[[INDEX|Media]]"
  - "[[01-overview|Overview]]"
  - "[[02-references|References]]"
  - "[[03-look|Look]]"
  - "[[../../09-apps/01-folio/11-media-place|Media in Folio]]"
  - "[[../../09-apps/01-folio/09-host-pages|Host pages]]"
  - "[[../../09-apps/04-media/01-media-library|Media library]]"
---

# Three forms

| Form | Part | When | Live |
|---|---|---|---|
| Standalone | `MediaLibrary variant="explorer"` | Media is the whole app | `/components/media-library`, Standalone, and `apps/media` |
| Window | `MediaPicker` | A page needs one file | `/components/media-library`, Window |
| Feature | `MediaFeature` | Media is one place in an app with its own frame | `/components/media-library`, Feature, and `/media` in `apps/folio` |

All three take the same `client` and come from `@kolkrabbi/kol-component`.

## Standalone

```jsx
import { MediaLibrary } from '@kolkrabbi/kol-component'

<MediaLibrary variant="explorer" client={client} title="Media" keys />
```

It draws its own title and its own settings. The whole wiring, with uploads and sign in, is `apps/media/src/App.jsx`.

## Window

```jsx
import { MediaPicker } from '@kolkrabbi/kol-component'

<MediaPicker open={open} onClose={() => setOpen(false)} client={client} accept={['image']}
  onSelect={(url, { key, bucket }) => setPicture(url)} />
```

It closes after a pick. `accept` is the kinds it takes, pictures and video unless said.

## Feature

```jsx
import { MediaFeature } from '@kolkrabbi/kol-component'

<CatalogFrame sidebar={rail}>
  <BrowserTopBar crumbs={['Media']} />
  <MediaFeature client={client} onOpenSettings={openSettings} />
</CatalogFrame>
```

It has no title of its own: the frame names the place. It fills the host's canvas, which is a flex column.

| Prop | What it does | Unset |
|---|---|---|
| `client` | The media client | Required |
| `storageKey` | Where the bucket and the settings are kept | `kol-media` |
| `defaults` | The first settings, for every bucket or by bucket id | The library's, its height filling the canvas |
| `prefix`, `onPrefix` | The open folder, when the host holds it, as in its address | Its own |
| `onOpenSettings` | Opens the host's Settings, from the settings button and the comma key | The library's own settings rail |
| `searchKey` | The key that opens its search. `null` leaves Command K to the host | `mod+k` |
| `fileActions`, `onDropFiles` | The writes, as on `MediaLibrary` | No writes |
| `mobilePage` | Draws the whole head on mobile | The library's own rows |

Every other prop goes to `MediaLibrary`: `keys` turns on its view keys.

## Pages

For an app that lists its places as data, `mediaPage` gives the page:

```jsx
import { mediaPage } from '@kolkrabbi/kol-component'

mediaPage({ client })
// { id: 'media', icon: 'image', label: 'Media', path: '/media', element: <MediaFeature client={client} /> }
```

`id`, `icon`, `label` and `path` change the page's own; the rest are MediaFeature's props.

## Folio

```jsx
<Folio client={texts} library={library} media={client} pages={['media']} />
```

`media` is the client, or `{ client, ...props }` with MediaFeature's props. It wires Settings, the main menu and Command K itself: [[../../09-apps/01-folio/11-media-place|Media in Folio]].

## Client

| Field | What it gives | Needed |
|---|---|---|
| `listMedia(prefix, { bucket, signal })` | A promise of the files: `{ key, size, uploaded, contentType }` | Yes |
| `mediaUrl(key, bucket)` | A file's address | Yes |
| `buckets()` | `[{ id, label, writable }]` | For more than one bucket |
| `downloadUrl(key, bucket)` | The address a download uses | No |
| `deleteObject`, `renameObject` | One of them, on a `writable` bucket, takes the read-only lock away. The writes themselves are `fileActions` | No |

Tags, favourites and documents are more fields of the same client, listed at the top of `packages/component/src/organisms/MediaLibraryPages.jsx`. `@kolkrabbi/kol-media-client` makes a client for a real bucket. The smallest one is `apps/showcase/src/samples/media.js`.

Mount a `ModalProvider` round the app, so a rename or a delete asks in KOL's window and not the browser's.

## Settings

MediaFeature keeps the picked bucket and each bucket's settings in localStorage under `storageKey`. It does not read `loadSettings` from the client. The host shows the same rows in its own Settings:

```jsx
import { SettingsSections, mediaSettingsSections, useMediaFeatureSettings } from '@kolkrabbi/kol-component'

const { settings, setSettings, reset } = useMediaFeatureSettings()
<SettingsSections sections={mediaSettingsSections({ settings, onChange: setSettings })} divided />
```

Two components on one key stay in step. Give the hook the `storageKey` and `{ defaults }` the MediaFeature has. It also gives `bucket` and `setBucket`.

## Menu

The host's menu sets the view through the same hook:

```jsx
const views = ['columns', 'rows', 'grid'].map((view) => ({
  label: view, check: settings.view === view, run: () => setSettings({ ...settings, view }),
}))
```

There are three views. `list`, an older name, draws as Rows.

## Phone

Without `mobilePage` the feature stands under the host's own title: a row for the bucket and settings, a row for search, then the files, on the phone's margin. The host's page scrolls.
