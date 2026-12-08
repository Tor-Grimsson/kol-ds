---
title: Default on roles
type: log
status: active
created: 2026-12-08
updated: 2026-12-08
description: Both skins read colour roles from one rule
tags:
  - domain/workflow
  - audience/agency-internal
related:
  - "[[INDEX|Phase log]]"
  - "[[2026-12-08-one-build-per-control|One control build]]"
---

# Default on roles

**Run:** 2026-12-08. **Plan:** `.kol/llm-context/plan-2026-12-08-default-on-roles.md` (W1, W3 to W7, 8.3; type roles, 8.1, wait on a ruling). **State:** published 2026-12-08 (kol-theme 0.264.0, kol-component 0.415.0, kol-search 0.4.0). A ground, a line and a text ink name a role; each skin sets the value.

## Phases

| Phase | What was done | Measured |
|---|---|---|
| 1.1 | `scripts/validate-colour-roles.mjs` counts the typed steps and the variables one skin alone sets | baseline: 157 grounds and lines in base rules, 134 utilities, 88 colour variables, 124 inks in rules, 315 ink utilities, 9 radius variables |
| 3.1 | Every typed ground and line in a base rule reads a role or a surface, from an assignment table | 157 to 0; no hover lost |
| 3.2 | Raised things sit on the secondary surface in both skins; Kolbox's own `--kol-modal-bg` line removed | 0 variables filled from two families |
| 3.3 | 27 Kolbox-only colour variables set once for every theme; the default tone and the untoned parts fill with the field | 88 to 0 beside the named list |
| 4.1, 4.2 | Role utilities in `kol-utilities.css`, a swatch row on the showcase's colour page; 65 component files moved | 134 to 0 |
| 5.1 | `measure-skins.mjs --colour` reads each fill against its ground, at rest and with hover forced, on the page and on a raised surface, in both skins | first true run 175 faults (155 on Default's raised surface); 0 at close; geometry 0 on every preview |
| 5.2 | The `colour-roles` gate | clean on the tree; red on four test rules (a typed ground, a typed ink, a Kolbox-only colour variable, a Kolbox-only corner) |
| 7.1, 7.2 | Wash inks read the ink roles: 29 in base rules, 195 utilities | 0 typed wash inks |
| 8.3 | Three typed pixel corners on the radius scale | 0 beside the named list |
| 8.2, 8.4 | Control text roles in both skins; 74 part variables fall back to a role; the gate enforces C7 | 0 of 5531 parts moved on 300 previews; 145 reads stay the skin's, named |
| 9.1 to 9.4 | One search window build; media's tabs; the key mark's floor in the colour measure; a nested corner follows its parent | `CommandOverlay` 0 and 0; key mark 17 to 24 levels off its field; 30 nested readings to 0 |
| 11.1 to 11.3 | One hover rule for an icon button; 12 icon frames used as buttons are Buttons; the measure reads the hover step | 12 to 0; the split's doubled hover found by the measure and fixed |
| 12.1 to 12.6 | The window draws the page's views; the preview holds its box; one menu row; one selection on the selected roles, blue on Default; the ring on keyboard travel only; the band measured | pairs alike bar the surface; 0 overlaps of 16; 1 menu look per skin; 0 of 4 modifiers draw a ring |
| 13.1 to 13.7 | On his review the same evening: the window's well is the frame and its crumb row, count line, slider and search are the page's own parts; media's search at fxr's size with four tabs; the search panel's type each skin's; settings shortcuts the skin's key mark; search rows a date line from `created` and `modified` | 4 of 4 window parts alike; tab row 570 of 570; Kolbox 0 of 6 text parts changed, Default 5 of 5 mono; 11 of 11 keys one look; 0 paths left of 8 rows |
| 13.8, 13.9 | Every text part of the search reads a rule Default already has (the group label the settings heading, the date and foot a row's meta); a kind tab lists its files with nothing typed, and a pressed tab leaves the typing in the field | Default group 6 of 6 values the heading's, date and foot 6 of 6 the row meta's, Kolbox 0 of 4 changed; Image 10, Video 7, Audio 4 rows |

## What moved

Default: a part filled with the secondary surface now fills with the field, so it shows on a window. A bare icon button with no tone is bare with a hover (was a filled square). The grey tone is one step lighter. Inks typed at 32 and 40 are meta. On his word the same day, Default takes Kolbox's step of ink on 28 part variables (labels, crumbs and meta text to body, rows and titles to the full ink), each set once for every theme.

Kolbox: on the page, the segment cell and the primary icon frame move within five levels of 255 (the secondary surface to the field). Nothing else in the five families.

## Not built

- 7.1: the icon ink stays `--kol-ui-icon`, opaque. The ink roles are washes, and the icon-ink law forbids a wash on a glyph. Every ink that was authored on the opaque ladder stays there (70 in rules, 100 utilities).
- 3.3, 7.2, 8.3: where the two skins give a part a different mark, step of ink or corner step, the variable stays the skin's and is named in the script (a control's ground under its tone, 8 corners, three inks tied to such a mark). One rule for both would move one skin's look.

## Open

- 8.1 is ruled (three type roles, the control text's size set by the skin per control size, a touch size on Kolbox); 8.2 is built for 74 reads and 8.4 is built; whether the 145 reads that stay a skin's (Default's menu rows, labels and meta texts) move onto Kolbox's roles is his to rule.
- 12.6: the row band is measured (5 and 7 levels off the page); his word that it reads as texture is owed.
- W13 closed on one look per part in media, both skins, and the search beside his fxr picture. The real media clients live in the consuming apps: until one hands `created` and `modified`, its search rows read Uploaded.
- Not his eye yet: the one search window in every app that drew the old one, and the media window on the page's views.
