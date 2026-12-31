---
title: Media
type: reference
status: active
created: 2026-12-31
updated: 2026-12-31
description: The files in the host's buckets
sources:
  - packages/folio/src/Folio.jsx
  - packages/folio/src/FolioMedia.jsx
  - packages/folio/src/Chrome.jsx
tags:
  - domain/compositions
  - domain/app-shell
  - domain/media
related:
  - "[[INDEX|Folio]]"
  - "[[../../04-compositions/29-chassis|Chassis]]"
  - "[[07-workbox-place|Workbox]]"
  - "[[08-settings|Settings]]"
  - "[[09-host-pages|Host pages]]"
  - "[[../../10-products/03-media/04-three-forms|Media, three forms]]"
---

# Media

The files in the host's buckets, as a place in the library. It is off until the host opts in.

## Address

`/media`. The open folder is not in the address.

## Regions

The frame's own rules are on [[../../04-compositions/29-chassis|Chassis]].

| Region | Here it holds |
|---|---|
| Switcher | Media lit |
| Left rail | none |
| Top bar | the path |
| Canvas | the media library, with no title of its own |
| Main menu | Media: Columns, Rows and Grid |
| Windows | Settings, with a Media section while the place is on screen |

## Host

`media`, the media client. Without it there is no Media.

```jsx
<Folio client={texts} library={library} media={client} />
<Folio client={texts} library={library} media={{ client, defaults, fileActions }} pages={['media']} />
```

The second form takes MediaFeature's props beside the client. `'media'` in `pages` moves the place into the list. Folio does not import a media client: the host makes its own. The client's fields are on [[../../10-products/03-media/04-three-forms|Three forms]].

## Parts

`MediaFeature`, `useMediaFeatureSettings` and `mediaSettingsSections`, from kol-component. `apps/folio/src/fixture/pages.jsx` is the demo's wiring.

## Keys

⌘K search, `S` shortcuts, ⌘, or the comma key settings, `\` hides the switcher, Esc closes. `/` searches the files.

## Search

`/` or the Search button searches the files. ⌘K searches the library from here, as on every Folio screen.

## Mobile

The place's name as the page's title, then the bucket and settings, the search field and the files.

## States

The bucket and each bucket's settings are kept in the browser. The reset in Settings puts the open bucket's back too while Media is on screen.
