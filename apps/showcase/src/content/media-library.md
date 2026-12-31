---
aka: [Media library, Media picker, Asset library, Bucket browser]
title: MediaLibrary
description: The files in a bucket, as an app of its own, as a window, or as a place in your app.
related: [Media, Files, ChassisHome, ModalShell]
source: packages/component/src/organisms/MediaLibrary.jsx
parts:
  - MediaLibrary
  - MediaPicker
  - MediaFeature
examples:
  - standalone
  - window
  - feature
tags:
  - domain/components
---

```jsx
import { MediaFeature, MediaLibrary, MediaPicker } from '@kolkrabbi/kol-component'

<MediaLibrary variant="explorer" client={client} title="Media" />
<MediaPicker open={open} onClose={close} client={client} onSelect={(url) => use(url)} />
<MediaFeature client={client} onOpenSettings={openSettings} />
```

One library in three forms. All three take the same `client`, an object of your own that lists the files and gives each its address. The package names no bucket.

| Form | Part | When |
|---|---|---|
| Standalone | `MediaLibrary variant="explorer"` | Media is the whole app |
| Window | `MediaPicker` | A page needs one file |
| Feature | `MediaFeature` | Media is one place in an app that has its own frame |

MediaFeature keeps the bucket and the settings for you. `mediaPage({ client })` is the same thing as a page for a list of places, the shape Folio's `pages` takes. `useMediaFeatureSettings()` and `mediaSettingsSections()` put its rows in your app's own Settings, as the last example does.

The client is at least `listMedia(prefix, { bucket })` and `mediaUrl(key, bucket)`, with `buckets()` for more than one. Put a ModalProvider over it, so its questions open in KOL's window.

With `onInsert` a file's menu starts with an Insert row; `insertLabel` and `insertIcon` give it your own name and icon. A right click on a file highlights that file before its menu opens, and a double click opens its quick look, in Columns, Rows and Grid.
