---
title: Save to home screen
type: playbook
status: active
created: 2026-10-26
updated: 2026-12-29
audience: internal
description: Open a KOL app from iPhone
tags:
  - domain/workflow
  - audience/agency-internal
  - pattern/workflow
aliases:
  - home screen
  - add to home screen
  - standalone
related:
  - "[[INDEX|Apps tier]]"
---

# Save to home screen

How a KOL app opens from the iPhone home screen like an app: no Safari chrome, its own icon, and one colour from the status bar to the foot of the screen.

| Layer | Who ships it | What it is |
|---|---|---|
| Head lines | **`headApp`**, `@kolkrabbi/kol-framework/vite` | the screen fit, the status bar and its colour in light and dark, the Apple lines, the touch icon, the manifest link |
| Manifest | **`headApp`** | `/manifest.webmanifest`: name, icons, `display: standalone`, the page's colour |
| Page colour | **kol-theme**, `--kol-surface-primary` | read from the theme the app has installed, per Style and mode |
| Icons | **`@kolkrabbi/kol-identity`**, `<id>/`: the app copies its set into `public/` (step 4) | kol-branding's app icons page, reviewed as a family on kol-branding's `apps/identity` |

## 0. Prerequisites

- `@kolkrabbi/kol-framework` with `headApp`, and `@kolkrabbi/kol-theme`, both in the app's `package.json`.
- The app's identity folder in `@kolkrabbi/kol-identity` (`svg/<id>/`; it left kol-icons in 0.81.0, 2026-12-05). A new or changed mark is drawn in the app with `/app-icon`, ticketed to kol-branding, normalised, rendered and published there, and comes back on the next bump.

## 1. The plugin

```js
import { headApp } from '@kolkrabbi/kol-framework/vite'

plugins: [headApp({ name: 'Mirror', icon: '/touch-icons' }), react(), tailwindcss()]
```

| Option | What | Who needs it |
|---|---|---|
| `name` | the app's name | every app |
| `icon` | the folder its icons are served from. The file names are the set's: `apple-touch-icon-dark.png`, `icon-192.png`, `icon-512.png`, `icon-512-maskable.png` | every app |
| `shortName` | the name under the icon, when it is not `name` | Media, `R2B2` |
| `viewport` | more for the viewport line | fxr, `maximum-scale=1` |
| `credentials` | the manifest is behind a sign-in | record |
| `manifest` | more for the manifest, as `description` or `orientation` | an app with a description |

The app's `index.html` then types none of these: `viewport`, `theme-color`, `color-scheme`, `mobile-web-app-capable`, any `apple-mobile-web-app-*`, `apple-touch-icon`, `manifest`. Its own `public/manifest.webmanifest` goes too. `pnpm validate:app-head` fails an app that types its own.

## 2. The height

An icon keeps the status bar it was added with. One added while the app's was see-through gets a screen one status bar short, so the nav stands too high. `headApp` sets `<html>` to `100vh` in the installed app, and iOS then gives it the whole screen. No app sets this itself. A desktop browser at mobile size does not show the fault: look at the installed app.

## 3. The colour

- The two `theme-color` lines hold the page's colour in light and dark, for the Style the app's `<html>` names, or Kolbox when it names none.
- A script in the head sets both to the colour the page has, before the first paint and again when `data-theme`, `data-theme-variant` or `data-theme-colors` changes.
- `<html>` is painted with `--kol-surface-primary`. An app whose page is another colour paints its own `html` or `body` with it, and the tag follows.
- `loaderApp`'s ground is the same colour, with or without `headApp`. On a kol-theme without the tokens it keeps `#FAFAFA` and `#121215`.
- A manifest holds one colour: the dark one, or the light one when the app's `<html>` says `data-theme="light"` or `data-theme-default="light"`.

| Status bar | On iOS | Used |
|---|---|---|
| `default` | solid, in the phone's own light or dark, or the page's colour from `theme-color` | yes |
| `black` | solid black in both modes, so it is not the page's colour in either | no |
| `black-translucent` | see-through, the page runs under it. With `viewport-fit=cover` an iOS 26 app is one status bar short (WebKit 301108), which is the band at the foot | no |

The bar is solid, so the safe area at the top is 0 in the installed app, and `--kol-safe-top` with it. `viewport-fit=cover` stays, for the foot. An app already on the home screen is removed and added again to pick the change up.

## 4. Icons: copy the set out of the package

The app draws nothing and renders nothing: no `sharp`, no `generate-icons.mjs`. Its `pnpm icons` copies its folder out of kol-identity; run it after every `/bump` of `@kolkrabbi/kol-identity`.

```js
// scripts/icons.mjs: package.json: "icons": "node scripts/icons.mjs"
import { cpSync, mkdirSync } from 'node:fs'
const ID = 'mirror' // the app's identity folder
const SET = `node_modules/@kolkrabbi/kol-identity/src/kol-icon-set-identity/${ID}`
for (const d of ['public/touch-icons', 'public/svg', 'public/og']) mkdirSync(d, { recursive: true })
for (const f of ['apple-touch-icon-dark.png', 'icon-192.png', 'icon-512.png', 'icon-512-maskable.png']) cpSync(`${SET}/${f}`, `public/touch-icons/${f}`)
cpSync(`${SET}/${ID}-favicon.svg`, 'public/svg/favicon.svg')
cpSync(`${SET}/og.png`, `public/og/${ID}.png`)
```

`icon` in step 1 is the folder these land in. Same-origin on purpose: the favicon, touch icon and manifest icons must work offline from the home screen, which a CDN copy does not.

## 5. Verification

On the iOS simulator (or a phone), open the app in Safari, Share → Add to Home Screen, open it from the home screen:

- [ ] the status bar is solid and has the page's colour, in light and in dark
- [ ] the title clears the status bar
- [ ] no white band at the top or the bottom, in both themes
- [ ] the icon is the app's dark app icon, not a screenshot
