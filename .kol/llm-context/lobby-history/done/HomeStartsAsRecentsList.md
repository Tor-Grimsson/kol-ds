---
component: ChassisHome
source: packages/shell/src/ChassisHome.jsx
staged: 2026-12-31
status: draft
deps: [BrowserTopBar, BrowseBar, FilesList, HomeRail, Button, IconFrame]
---

# HomeStartsAsRecentsList

## Purpose

An app that copies KOL's Home example gets a large title over a grid. The reference is Figma's Recents, and kol-fxr's Home follows it: no large title, one row of controls, and a list. The user, 2026-12-31: "this was the original follow ref. if ds is saying something else thats a ticket". Found in kol-v1dr, on kol-shell 0.194.0.

## What the reference draws

| Place | Figma's Recents | KOL's example today |
|---|---|---|
| Top bar | Back, Forward, the place's name alone | `topBar={bar}`, with `bar` not shown |
| Top bar, right | Round pills, each a kind's colour tile and its name, then More | Not shown |
| Under the bar | One 24 row: tabs at the left, filters and the grid or list switch at the right | The title row: a large folder glyph and the title |
| The files | A list: Name, Last modified, Created, Active in file; the star left of the row | A grid of cards |

## A folder is the other top

Figma draws the large title inside one folder only, never on Recents:

| Place | Inside a folder |
|---|---|
| Top bar | Back, Forward, the path to the folder |
| Top bar, right | Create in the accent with its menu, Share, view options, the star |
| Under the bar | The folder's glyph in its colour, its name large with a menu; the type filter, the sort and the grid or list switch at the right |
| The files | The same list, folders first |

So the example has two cases: a list over the files (Recents, Drafts, Trash) with `listTop`, and a folder with the title row.

## Where KOL says something else

1. `packages/shell/src/ChassisHome.jsx`: `listTop = false` and `view = 'grid'` are the defaults.
2. `docs/documentation/04-compositions/29-chassis.md`, Building one, step 3: the example passes `sidebar`, `topBar` and `cards` only.
3. `docs/documentation/10-products/02-chassis/01-overview.md`, the Home example: the same.

The same `29-chassis.md` names the create buttons and the list row in its table of Home's regions, and says fxr wins. So the page and its own example disagree.

## The ask

1. A Home handed `cards` alone starts as the reference: the list's row and the list. The title row stays for a folder, where Figma has it.
2. Both examples show a whole Home to copy: `BrowserTopBar` with its crumb and create pills, `controls` with a filter and a sort, and `columns`.
3. A whole Home runs in the showcase, as `/components/chassis-editor` does for the editor.

## Props

No new prop is needed. `listTop`, `view`, `controls`, `lead` and `columns` already draw the reference; kol-fxr's `src/editor/pages/Home.jsx` passes them.

## Watch for

A changed default moves every app that passes neither `listTop` nor `view`. A view a person already picked is kept in localStorage `kol-home-view-<viewKey>` and still wins.

## Definition of done

- [ ] The example, copied as it is, draws the reference's Recents
- [ ] The defaults, both docs and the showcase agree
- [ ] The apps that relied on the old defaults are named in the resolution

## ✅ RESOLUTION: 2026-12-31

BREAKING: `ChassisHome` starts as a list: `view` defaults to `'list'` and the list's top row shows when there is no `title`. The docs and a new showcase page, `/components/chassis-home`, draw the reference: one control row and a list. Apps that move from grid to list on the bump: docs-hq, kol-sp3d and the showcase's Chassis layout. Not moving: fxr, Monitor Home and Library, social, v1dr, recap, kol-typelab, FolioPhone. `view="grid"` keeps the grid.

Shipped in kol-shell 0.195.0.
