---
title: Folio in kolbox
type: log
status: active
created: 2026-12-06
updated: 2026-12-06
description: Folio in kolbox's frame, media skinned
tags:
  - domain/workflow
  - audience/agency-internal
related:
  - "[[INDEX|Phase log]]"
  - "[[2026-12-06-tg-fonts-woff2|TG fonts woff2]]"
---

# Folio in kolbox

**Run:** 2026-12-06. **Plan:** `.kol/llm-context/plan-2026-12-06-folio-in-kolbox.md`. **State:** built, nothing published; W7 waits on his review and publish.

## Phases

| Phase | What was done | Measured |
|---|---|---|
| W1 | `Browser.jsx`: folio's frame on CatalogPage `browser`, a 240 docked Rail (search, All books, Continue reading, shelves), a 49 top bar with the path | Rail 240×900, rows 28, top bar 49: equal to fxr's Home |
| W2 | The library at `/` (`/library` redirects): grid of record cards and a sortable list on Table `list` | card 259×206, cover 257×145, list head 40, rows 48: equal to fxr |
| W4 | The writer fills the window: no masthead, no menu bar row; a 49 app strip at the left; Edit to Help are flyouts in the file name's menu | strip 49, library Rail at 49, first toolbar field 313,12: equal to fxr `#/write` |
| W3 | The reader in the frame: the Rail turns to the book (back to shelf, chapters, the open chapter's headings), one centred column scrolling inside the frame, language, originals and Edit in the top bar; cover column and second library tree gone; heading links no longer print raw | page height 900, text scrolls in its own box; 0 console errors |
| W6.0 | `apps/media` copied from kol-website with a Skin row (Default, Kolbox), port 5218, `pnpm media` | Skin flips `data-theme-variant`, survives reload |
| W6.1–6.3 | Player, Quick Look, KindPreview, Figure and the media library read new `--kol-playback-*`, `--kol-ql-*`, `--kol-media-*` variables, set only under kolbox | default skin 0 pixels changed on 28 shots; kolbox 0 values outside its variables |
| W5.1 | ShellHeader, SectionHero and ContentCard lose `variant="folio"` (never published); `/landing` draws folio's own `LandingHero`, no masthead | 0 users left |
| W5.2 | `/mockups` screens, their routes and parts constants retired; Masthead, Page and KeysPanel out of `Chrome.jsx` | to `_local/retired/162-folio-in-kolbox/w5/` |
| W5.3 | CommandOverlay's grouped rows draw `highlights` and `bodyHighlights`; folio's `Marked` retired; kol-search `highlightRanges` indexes the text as given (`…` and accents had put the underline two letters off) | selftest OK; "stack" underlines "stack" |
| W5.4 | One document per kind opened: book, document, twin, code, image, audio, video, PDF, originals | 0 errors except the originals' sign-in probe (401 from the private bucket, by design); rich and plain text are absent from the fixture |

## Decisions

| Decision | By |
|---|---|
| Media is a second skin, never a replacement; viewed in `apps/media` with a Skin row | him, 2026-12-06 |
| Plan the parked items instead of listing them | him, 2026-12-06 |
| The player under kolbox follows kolbox's control sizes (24 buttons, 16 glyphs, `kol-ui-meta` clock), not fxr's unthemed MediaPlayer; three variables if he wants fxr's back | agent, for his review |
| The `--kol-reader-*` alias block in folio's `index.css` stays until Figure, CodeBlock and ReadingContinue read kolbox values in folio | agent |
| Search names in the library list are no longer underlined; the search overlay underlines | agent |
| `apps/media/src/KindOverview.jsx` allowlisted for its inverted Button, so the Default skin matches the website | agent |

## Still open

- 7.1 reading sizes, by eye. 7.2 Figma screens after his review of the code.
- 7.3 the kol-website tickets (record takes folio's shape; the Skin row for its `apps/media`) once these packages are published.
