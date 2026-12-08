# Plan — TG fonts from the Glyphs export, as woff2

**Raised:** 2026-12-06, kol-website ticket `lobby/inbox/TgFontsServedAsTtf.md`, then his word: *"I sent this path /Users/kolkrabbi/dev/projects/kol-foundry/tg-collection which clearly holds web folder with woff2s … update docs with this path, because this is the export path from glyphs"*.
**Status:** BUILT 2026-12-06: kol-theme 0.259.0 published; four woff2 from the export byte-equal and hash-equal to the ledger; showcase loads only woff2, widths equal to the old ttf on three headings, TG Rot italic loaded; docs in `03-typography.md` § Font files; TgFontsServedAsTtf closed, tickets to kol-fxr, kol-atlas, kol-hq and kol-branding.
**Shape:** W › phase › list.
**Laws carried:** the package ships no font files (each app serves `/fonts/`); never delete (old files to `_local/retired/`); validate before publish.
**How a phase closes:** measurable acceptance line first, gates green, then Playwright against his own words.

## The facts

- `kol-foundry/tg-collection/` is the Glyphs export, written by `tools/_scripts/collect.sh` with its own `CHANGELOG.md`: `web/` holds woff2, `desktop/` holds otf and the variable ttf.
- `web/tg-rot/`: `TGRotVF.woff2` (72264 bytes) and `TGRotItalicVF.woff2` (75788). `web/tg-malromur/`: `TGMalromurRomanVF.woff2` (48288), `TGMalromurItalicVF.woff2` (59632).
- The export has no version numbers. A file is known by its creation date and its line in `tg-collection/CHANGELOG.md` (`added`, `updated` or `removed`, with a short hash of the file). All four were created 2026-11-12 16:30, ledger `## 2026-11-12`: TGRotVF `47a1681a5fcd`, TGRotItalicVF `7490cc97afab`, TGMalromurRomanVF `130159131671`, TGMalromurItalicVF `b1fd1ec3e4c6`.
- The theme loads `TGRotVF.ttf` (152780) and the two Malromur ttf from `/fonts/tg-typefaces/`. This repo's `public/fonts/tg-typefaces/` holds only those ttf, copied by hand: the font-modes plan (2026-12-03) took the file that was already there and never looked at the export.
- TG Rot has an italic export; the theme declares no italic TG Rot face, so its italics are slanted by the browser.
- Apps serving `TGRotVF.ttf` today: kol-website (woff2 beside it), kol-fxr (`public/fonts/TG/`, not the theme's path), kol-atlas workspace, kol-hq site and rec-dash, kol-branding.

## W1 — The theme loads woff2 from the export

### 1.1 — This repo serves the export's woff2
- Copy the four woff2 (TG Rot upright and italic, Malromur roman and italic) from `tg-collection/web/` into `public/fonts/tg-typefaces/`; the three ttf move to `_local/retired/NNN-tg-ttf/`.
- Acceptance: `public/fonts/tg-typefaces/` holds the four files byte-equal to the export (`cmp` exit 0 each), no TG Rot or Malromur ttf; each file's first 12 hex of its sha256 equals its ledger hash (or the mismatch is named, if the ledger hashes differently).

### 1.2 — `@font-face` points at woff2, ttf after it
- `kol-typography.css` (five TG Rot faces) and `kol-typography-modes.css` (two Malromur faces): `src: url(".woff2") format("woff2"), url(".ttf") format("truetype")`, so an app still serving only the ttf keeps its font.
- Acceptance: the showcase loads `TGRotVF.woff2` and no ttf (network list in Playwright); headings measure the same width as before at 1440 (0 px difference on three headings).

### 1.3 — TG Rot italic (his ruling 2026-12-06: "rot italic should come in also")
- Declare `TGRotItalicVF.woff2` as `font-style: italic` for the five TG Rot faces, so italics are the drawn italic, not a slant.
- Acceptance: an italic heading's computed font is the italic file (Playwright `document.fonts` lists it loaded).

## W2 — The path is written down

### 2.1 — Docs name the export
- `packages/theme/README.md` § Fonts, `docs/documentation/01-foundations/03-typography.md` and `15-type-ramp.md` say, in the same words: the TG fonts' source is the Glyphs export `~/dev/projects/kol-foundry/tg-collection/` (written by `tools/_scripts/collect.sh`, its changelog `CHANGELOG.md`); `web/` holds the woff2 an app serves, `desktop/` the otf and the variable ttf for installing; an app copies `web/<family>/` to `/fonts/tg-typefaces/`, woff2 first, ttf only as the fallback.
- Every font file the theme names is listed there with its export path, the creation date of the copy in use and its ledger hash (the four above, 2026-11-12). Since the export carries no version, a newer creation date or a newer `updated` line in the ledger for that file is how anyone tells the copy is stale; recopy and change the date and hash in the docs.
- Acceptance: `grep -r "tg-collection" docs packages/theme/README.md` hits all three, each naming both `web/` and `desktop/`; `pnpm validate` clean.

### 2.2 — The repos that serve the fonts, and what to do when the export changes
- The same doc keeps the list of repos that serve the TG fonts, each with the folder they serve them from (today: kol-website, kol-fxr, kol-atlas workspace, kol-hq site and rec-dash, kol-branding).
- Next to it, the one command that rebuilds that list from disk, so it never goes stale by hand: a search of every `kol-*` repo's `public/fonts/` for `TGRot*` and `TGMalromur*`.
- And the steps when the foundry ledger shows a newer date or an `updated` line for one of the four files: recopy here, change the date and hash in the doc, publish kol-theme, file one ticket to each repo on the list.
- Acceptance: the list in the doc equals the command's output (same repos, same folders).

## W3 — Ship and tell the apps

### 3.1 — Publish kol-theme
- Minor bump, changelog: woff2 first, ttf kept as the fallback; the files come from `tg-collection/web/`.
- Acceptance: `npm view @kolkrabbi/kol-theme version` lists it.

### 3.2 — Close the ticket, tell the apps
- TgFontsServedAsTtf closed with the answer and the version; one ticket to each app above to serve the woff2 from `tg-collection/web/` at `/fonts/tg-typefaces/` (kol-fxr also moves off `fonts/TG/`).
- Acceptance: receipt in kol-website's outbox; a ticket in each app's inbox.

## Close

Phase log: `docs/operations/09-phase-log/2026-12-06-tg-fonts-woff2.md`.
