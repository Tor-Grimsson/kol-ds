# Media ships three ways: standalone, a window, and a feature inside a Chassis app

**Staged:** 2026-12-31, from a kol-website session working in kol-hq, on his word
**Change:** media becomes an opt-in feature a Chassis app such as Folio takes, and the showcase shows media in all three forms

---

## His words

"folio doesnt have media app and we want to ship media-in-chassis as a opt in. so its a good use case its not acccounted for, ds should show media on showcase as standalone, as popover window and as chassis feature"

## What is there

| Form | Part | Where |
|---|---|---|
| Standalone | the media app on `MediaLibraryPages` | `apps/media`, `packages/component/src/organisms/MediaLibraryPages.jsx` |
| Window | `MediaPicker`, picks one file | `packages/component/src/organisms/MediaPicker.jsx` |
| Feature inside a Chassis app | nothing | |

Folio takes host pages through `pages` and names its own places as strings (`'resume'`, `'print'`, `'workbox'`). Media is not one of them, and no package exports media in the shape a host takes.

## The ask

1. Media as an opt-in a Chassis app takes: for Folio, a place like `'workbox'` (`pages={['media']}` with the host's media client), or an export in the shape of a host page. It draws in the host's frame, with the host's Settings and menu.
2. The showcase shows media three ways, each as a live example: standalone, as a window over a page, and as a feature inside a Chassis app.

The feature takes the same `client` `MediaLibrary` and `MediaPicker` take, so a host hands in its own store and the package names no bucket.

## The use case

kol-hq `apps/folio-hq` is the studio's Folio: record's library and dashboard moved into it (kol-hq plan 16). It has no media place. Media is its own app in kol-website (`apps/media`, media.kolkrabbi.io), and Folio HQ sends its old media addresses there. With this, Folio HQ opts in and media is one more place in its rail.

kol-hq already holds two features built to the same idea, `apps-feat/recap` and `apps-feat/social`: each exports `page` (and `outside`) and is handed Folio's shell as a prop. Ticket `FolioShellForPages` asks for that hand-over to be public.

## Closes when

A version ships with media as an opt-in for a Chassis app, and the showcase has the three examples.

## ✅ RESOLUTION: 2026-12-31

Media ships three ways, and the showcase page `/components/media-library` has a live example of each.

| Form | Part |
|---|---|
| Standalone | `MediaLibrary variant="explorer"` |
| Window | `MediaPicker` |
| A place inside a Chassis app | `MediaFeature`, new |

For Folio: `<Folio media={client}>` adds a Media place at `/media`, and `'media'` in `pages` moves it into the list. The client is the one `MediaLibrary` and `MediaPicker` take; no package names a bucket. While the place is on screen, Folio's Settings holds a Media section, the main menu a Media menu (Columns, Rows, Grid), and Command K stays Folio's search. For any other host: `mediaPage({ client })` gives `{ id, icon, label, path, element }`, and `useMediaFeatureSettings` with `mediaSettingsSections` gives the rows for the host's own Settings.

Seen in the demo Folio at desk and phone width, 0 errors: the place fills the canvas with no second scrollbar in all three views, the menu and the Settings switch move the view, and both leave with the place.

How: `docs/documentation/10-products/03-media/04-three-forms.md` and `docs/documentation/09-apps/01-folio/11-media-place.md`.

Shipped in kol-component 0.486.0, kol-folio 0.26.0.
