---
component: FolioShellForPages
source: kol-hq/apps/folio-hq/src/Home.jsx
staged: 2026-12-31
status: draft
deps: [Folio, Shell]
---

# FolioShellForPages

## Purpose

A page a host puts in Folio (`pages`) can reach Folio's shell: its Settings window, its keys, its search and its main menu. Folio HQ holds recap and social as such pages, and each needs one owner for Settings and the menu.

## What is there

`useShell()` in `packages/folio/src/Shell.jsx` gives `{ menus, openKeys, openSettings, openSearch }`. Folio's own screens use it. `src/index.js` does not export it, and the package's `exports` closes the file.

## What kol-hq does today

It reads the context by its global name, `Symbol.for('@kolkrabbi/kol-folio/ShellContext')`, and hands the value to each page as a prop. That name is not an API.

## Asked for

1. `useShell` exported from `@kolkrabbi/kol-folio`, with the shape of `menus.current` (`[{ label, groups }]`) written in its doc.
2. The two events a page answers for itself, written in the same doc: `kol:show-shortcuts`, cancelled, keeps Folio's list closed; a Command K already cancelled keeps Folio's search closed. A page mounted after the shell has to listen in the capture phase to be heard first; if there is a plainer way, use that.

## Done when

`import { useShell } from '@kolkrabbi/kol-folio'` works in a host's page, and kol-hq's `Home.jsx` names no symbol.

## ✅ RESOLUTION: 2026-12-31

`useShell` is exported from kol-folio and gives `{ menus, openKeys, openSettings, openSearch }`. Changed from the ask: in place of advice on a capture listener, the window gets `kol:show-search` before the search opens, and `preventDefault()` keeps it shut, as `kol:show-shortcuts` does.

Shipped in kol-folio 0.25.0.
