# Plan — Figma files: float out of the library, files sorted into stay, leave and stash

**Raised:** 2026-11-29, him, on the folder screenshot (19 files). Points verbatim: P1 *"its a mess"*; P2 *"move all float shit to '◇ style-float--kol-ds-ui' so we have it there"*; P3 *"then we have to just think about the files.. what is going out of kol-ds-ui and what has to be stashed"*.
**Status:** W2 ruled by him 2026-12-03 (table below, "Ruled 2026-12-03"); files renamed, retired and moved by him. Open: W3 (docs follow the new names).
**Shape:** W › phase › list.
**Laws carried:** code only reads Figma as its view, and code wins. Nothing is deleted: Figma content goes to a file's last page `_trash` or to `_stash`, with the `_` prefix. Moves, never recreations. One Figma agent at a time, one check at the end. No time on doc frames, annotations or index frames. All Figma work goes to kol-figma-agent in the background.
**How a phase closes:** measurable acceptance line first, then one read of the file by script against that line.
**Time (3.2):** about 20 minutes on the main thread, no Figma calls.
**Time (original):** two kol-figma-agent runs, about 30 minutes (W1.1) and about 1 hour (W1.2). His part: one cut and paste, two publishes, dragging files between folders, about 15 minutes. W3 is 15 minutes on the main thread.

**What is there today (read 2026-11-29, page lists only):**

| File | Pages | Code it belongs to |
|---|---|---|
| `❖ library--kol-ds-ui` | full chapter set, float parts mixed into Atoms to Modules, `↳ Wrappers`, `_icon-work`, `_trash`, `_stash` | this repo |
| `❖ library--util` | doc parts | this repo |
| `iconset--kol-ds-ui` | the icon build file | this repo |
| `○ type--kol-ds-ui` | Page 1, Specimen, `_trash` | this repo |
| `◇ style-kolbox--kol-ds-ui` | not read (key not on file) | this repo, the kolbox theme |
| `◇ style-float--kol-ds-ui` (879P…) | Parts, UI Views, Float editor, Float labs, Randomiser, Selection, Record dashboard, Metric dashboard, and three that are not float: ebook-web-style, folio-default, Ebook | float, out of code since 2026-11-24 |
| `◇ style-minimal--kol-ds-ui` | not read (key not on file) | minimal, which he ruled the same style as default |
| `brand--kol-ds-ui` | Page 1, Page 2, brand organism, `_to brand` | apps here (brand, brand-hub, brand-lab, brand-sections, site-hub) |
| `layout--kol-ds-ui` | Page 1, 1. Studio, 2. Catalog, 3. Hubs | this repo |
| `media--`, `document--`, `presentation--`, `metric--` | one `Page 1` each | apps here |
| `print--kol-ds-ui` | one `Page 1`, listed as empty | this repo |
| `editor--kol-ds-ui` | Page 1, `_stash` | kol-fxr since 2026-11-29 |
| `◇ typelab--kol-ds-ui` | not read (key not on file) | kol-fxr (foundry merged into it 2026-11-29) |
| `◇ foundry--kol-ds-ui` | Parts, Screens, `_trash` | kol-fxr |
| `modular--kol-ds-ui` | one `Page 1` (rack, mixer) | kol-mirror and kol-monitor; the apps left this repo 2026-11-29 |
| `◇ website--kol-ds-ui` | Parts, Screens, `_trash` | kol-website |
| `ref-des-tols` | not read (key not on file) | reference, not KOL |

---

## W1 — Float leaves the library for the float file

### 1.1 — The move list, read-only (P2)
- One script pass over the library's Atoms, Molecules, Organisms, Modules, Wrappers and `_stash` pages. Every float thing is listed as one of three kinds: a float-only master (FloatModule, RailFloat, the float window and the like), a float variant inside a shared set, or a float instance on a screen.
- For each float variant inside a shared set, the list says what the set looks like without it.
- Output: `_tmp/2026-11-29-figma-files/float-move.md`. No writes to Figma.
- **Acceptance:** the list's count of float-only masters plus float variants equals the script's count of components and variants whose name or variant value contains `float`, and every row names its page and node id.

### 1.2 — Stage, cut, paste, publish (P2)
- The agent moves every float-only master onto one page `↳ _to float` in the library. A float variant is taken out of its set as its own component (named `<Set> float`) and moved to the same page; the shared set keeps its other variants untouched.
- He cuts the staging page's content and pastes it into `◇ style-float--kol-ds-ui` on `↳ Parts`, then publishes the float file, then the library once. Figma reports the masters as moved and the float file's own screens follow.
- The three pages in the float file that are not float (ebook-web-style, folio-default, Ebook) are left where they are; where they go is W2.
- **Acceptance:** a script count of components and variants in the library whose name or variant value contains `float` returns 0 outside `_trash` and `_stash`. The float file's `↳ Parts` holds the same number of masters as the move list. The library has no `↳ _to float` page.

---

### 1.3 — Sort the pasted masters by family (P2) — CLOSED unbuilt, his word 2026-12-03: the float file is in `ds-styles--out` and float leaves the code (util-off-kolbox W4)
- State: staged 2026-11-29 (222 pieces, `_tmp/2026-11-29-figma-files/float-staged.md`), and he pasted them into the float file on the page `Mess-2-Parts` (626:87), still grouped Atoms, Molecules, Organisms, Modules, Utilities, Glass. His words: *"it needs to be carfully organsied. othervise we might as well delete this straight, as it will be useless"*. Publishes not confirmed.
- Proposed, not approved: rename the page `↳ Masters`; one section per family in the order of `↳ Parts` (Controls, Fields, Menus, Chrome, Windows, Cards + tiles, Lists + tables, Navigation + layout, Charts), one master per row; the 24 glass pieces to a `_stash` page. One agent run, about 40 minutes.
- **Acceptance:** every master on the page sits in exactly one family section, 0 overlaps, 0 empty sections, and the count of components and variants across `↳ Masters` and `_stash` is 222.

---

## W2 — Which file stays, which leaves, which is stashed — TALK

My proposal. A file stays in **kol-ds-ui [library files]** only if its code is in this repo.

| Verdict | Files | Why |
|---|---|---|
| Stay | `❖ library--kol-ds-ui`, `❖ library--util`, `iconset--`, `○ type--`, `◇ style-kolbox--`, `brand--`, `layout--`, `media--`, `document--`, `presentation--`, `metric--` | the code is here |
| Leave, to a kol-fxr folder | `editor--`, `◇ typelab--`, `◇ foundry--` | kol-fxr owns the editor and typelab outright |
| Leave, to a kol-mirror and kol-monitor folder | `modular--` | rack and mixer left this repo on 2026-11-29 |
| Leave, to a kol-website folder | `◇ website--` | kolkrabbi.io's screens, kol-website's code |
| Stash, to one `_stash` folder | `◇ style-float--` (after W1), `◇ style-minimal--`, `print--`, `ref-des-tols` | float is out of code, minimal is the default style, print is empty, the last is reference |

- Open inside this: the float file's ebook-web-style, folio-default and Ebook pages. My proposal: they go to `document--kol-ds-ui` before the float file is stashed, because folio is this repo's document app.
- Moving a file between folders is his drag in Figma; no tool does it. Leaving files keep the library switched on, so their instances keep working.

**Update 2026-11-29, later:** he made the folder `ds-styles--out` (figma.com/files/folder/701071690) and put the float file in it. One out folder, not one per repo. Each candidate was opened and read; revised proposal, his to rule:

| File | Key | What is in it | Verdict |
|---|---|---|---|
| `◇ style-kolbox--` | SgfHBi22F7tYO7GHIorUbv | the kolbox look: Foundations, Layout UI (desktop and mobile views, menus, modals), Tweaks panel; 78 items in `_trash` | stay |
| `◇ style-minimal--` | iJqsbFmtr8OkIWs364qguy | early minimal mockups and a copy of the "figma measured" sections | out |
| `editor--` | MjcVTXxsOUjCeZ419Bk5J5 | screens: editor, editor-hub, labs, randomiser, morph, fxr, float editor | out |
| `ref-des-tols` | NzEN7gwu5UyjipXiItWzXs | scrapbook: unnamed frames, a web component reference, early typelab and minimal drafts | out |
| `◇ typelab--` | nNDMez5M6v0Pdywte3u9YM | typelab's views and home sizing, a copy of "figma measured", 45 items in `_trash` | out |
| `brand--` | WsyWxelBX6QLNgRBQ1aK4W | brand, brand-lab, brand-hub, brand-sections, site-hub | stay |
| `○ type--` | mmBE8t8EcxSdN7g4bUeHok | Type kit, the ramp component, specimen sheets | stay |
| `layout--` | EMdyp9gS3UiMT9tYMZHF5T | shell, hub, workshop, studio, catalog | stay |
| `document--` | iYvYkjaQ1JGxGGhh1HO4hk | one section, document | stay |
| `print--` | jQABZz0smdlw5UqbfMd6I4 | one section, stationery (not empty, as the file table says) | stay |
| `modular--` | fqkq6IOFPPMFDRYWNwEDBR | rack, rack-hub, mixer, mixer-hub | out |
| `presentation--` | 265LaCcBZ2rPxdtWr2fEn2 | presentation, presentation-hub | stay |

**Parked 2026-11-29 on his word:** *"just park it, im way to tired now"*. He does not want a list of drags to do. Nothing more moves until he picks it up.


**Ruled 2026-12-03 (his renames and moves, in the folder `kol-ds-ui [library files]`):** naming is `<mark> <repo>--<name>`, the repo being the one whose code the file draws. Marks: ❖ library (published to every file), ○ build file, ◇ file.

| New name | Key | Was | Published |
|---|---|---|---|
| `❖ kol-ds-ui--library` | n48kE2bJtrFjl7wxst30xH | `❖ library--kol-ds-ui` | yes |
| `❖ kol-ds-ui--util` | l0tvnukIzRz2TzVCfmJhav | `❖ library--util` | yes |
| `❖ kol-website--website` | 7YxebZmHy7slweU5E1gt7p | `◇ website--kol-ds-ui` | yes (foundry and print build from it) |
| `○ kol-ds-ui--icons-build` | Lud0oSRKPTyHvT9MDVIczN | `iconset--kol-ds-ui` | no |
| `◇ kol-ds-ui--brand` | WsyWxelBX6QLNgRBQ1aK4W | `brand--kol-ds-ui` | yes (becomes `◇ kol-branding--brand` if the brand apps move there) |
| `◇ kol-ds-ui--modular` | fqkq6IOFPPMFDRYWNwEDBR | `modular--kol-ds-ui` | yes (mirror and monitor build from it; code is `packages/hardware`) |
| `◇ kol-ds-ui--metric` | r1c2JTXjl4VfkYTQmTxLj1 | `◇ metrics--kol-ds-ui` | no |
| `◇ kol-ds-ui--document` | iYvYkjaQ1JGxGGhh1HO4hk | `document--kol-ds-ui` | no |
| `◇ kol-ds-ui--layout` | EMdyp9gS3UiMT9tYMZHF5T | `layout--kol-ds-ui` | no |
| `◇ kol-ds-ui--media` | retired 2026-12-06: the media screens live on the library's Media page (`n48kE2bJtrFjl7wxst30xH`, node `3221:24459`); the old file is his to archive | — | no |
| `◇ kol-ds-ui--presentation` | 265LaCcBZ2rPxdtWr2fEn2 | `presentation--kol-ds-ui` | no |
| `◇ kol-fxr--fxr` | uaSKxmR49yOgWg9c3fTwpi | `fxr--kol` | no |
| `◇ kol-website--foundry` | uKJdSFNoAJkYqqpiSXETFR | `◇ foundry--kol-ds-ui` | no |
| `◇ kol-website--print` | jQABZz0smdlw5UqbfMd6I4 | `print--kol-ds-ui` | no |

Retired, unpublished and moved to `ds-styles--out`: `◇ style-kolbox--kol-ds-ui` (after W3 of plan-2026-12-03-util-off-kolbox), `editor--kol-ds-ui`, `◇ style-minimal--kol-ds-ui`, `◇ typelab--kol-ds-ui`, `○ type--kol-ds-ui`, `metric--kol-ds-ui` (5zfJNoF3I9vOXjwUqryBKY), `◇ style-float--kol-ds-ui`, `ref-des-tols`.

### 2.1 — The drags, after his ruling (P3) — ✅ done by him 2026-12-03
- He creates the folders and drags the files per the table as ruled.
- **Acceptance:** the folder **kol-ds-ui [library files]** lists exactly the files ruled Stay.

---

## W4 — The library's variable collections — moved to `plan-2026-11-29-kolbox-in-the-library.md` W1.1

Raised 2026-11-29 on his screenshot of the mode picker: *"this is so messy, thought it was relevant for you"*. The picker lists 22 library collections, 11 of them `kolbox-*` (label, avatar, dock, menu, mobile-button, mobile-menu-item, mobile-tab, rail, row, tabs, tree), one per part.

### 4.1 — The collection list, read-only (P1)
- One script pass: every collection in the library with its modes, its variable count and how many nodes bind to it. Float variables (`float/*`) are listed by where they live.
- Output: `_tmp/2026-11-29-figma-files/collections.md`, with a proposed target per collection. My starting proposal, not ruled: the `kolbox-*` collections fold into one, since a theme is values only (ARCHITECTURE §8); float variables go with the float parts.
- Runs after W1.2's staging agent has finished: one Figma agent in the library at a time.
- **Acceptance:** every collection the picker shows has a row with modes, variable count and bound-node count.

---

## W3 — The file table follows

### 3.1 — `docs/operations/10-figma/01-file-setup.md` (P1)
- The Files table is rewritten to the ruled set, with a second table for files that left (name, key, where it went) so no agent loses a key. The four keys not on file today (`style-kolbox`, `style-minimal`, `typelab`, `ref-des-tols`) are added from the file URLs.
- The library's pages table is corrected to today's pages (Styleguide, Identity, Iconset, Utilities, the four Styles pages, Hubs, Wrappers).
- The "float parts are library" sentence in The rule is replaced by where float now lives.
- **Acceptance:** every file in the folder has a row with its key, every row's file exists, and `grep -c "float parts are library" docs/operations/10-figma/01-file-setup.md` returns 0.

### 3.2 — Every doc, skill and memory uses the new names (his ask 2026-12-03: *"you update docs with new figma names now? add that to /p"*)
- Cause: the files were renamed in Figma (Ruled 2026-12-03 table), but 20 files still write the old names: `docs/`, ARCHITECTURE, AGENT-CONTEXT, the kol-figma skill and its LAW, the kol-figma-agent, and memory.
- `01-file-setup.md`'s Files table becomes the Ruled 2026-12-03 table (new name, key, holds, published), with a second table for the retired files and their keys; the naming rule (`<mark> <repo>--<name>`, ❖ ○ ◇) is written once there, and the others point to it. Every other mention of an old name is rewritten to the new one. Keys never change.
- **Acceptance:** `grep -rE "library--kol-ds-ui|library--util|iconset--kol-ds-ui|website--kol-ds-ui|metrics--kol-ds-ui|foundry--kol-ds-ui|print--kol-ds-ui|fxr--kol\b|brand--kol-ds-ui|modular--kol-ds-ui"` over those 20 files returns 0 outside session logs and dated plans; the Files table has one row per file in the folder.

## W5 — Brand as its own entity — PARKED (his word 2026-12-03: *"I think it should be on the radar to make brand its own entity"*)

- Today `◇ kol-ds-ui--brand` is a file under kol-ds-ui, and the library uses it in two places (read 2026-12-03): ↳ Sets, section Styleguide, one instance each of `AssetCard`, `BlockType`, `MoodTile`, `TypeSample`, `TypeSpecCard`; ↳ Organisms, section `markdown-page/document/<style>`, 12 `Contents/row` in the `BrandBook` frame and `Group 1`.
- In code it is `packages/brand` (`@kolkrabbi/kol-brand`) and `packages/brand-template`, consumed by 8 apps across kol-website, kol-fxr, kol-mirror, kol-monitor, kol-atlas and kol-branding.
- No scope, no time, no go. Waits for his word.
