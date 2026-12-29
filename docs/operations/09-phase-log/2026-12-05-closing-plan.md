---
title: Closing plan
type: log
status: active
created: 2026-12-05
updated: 2026-12-05
description: The last open items, published and closed
tags:
  - domain/workflow
  - audience/agency-internal
related:
  - "[[INDEX|Phase log]]"
  - "[[2026-12-04-type-in-figma|Type in Figma]]"
---

# Closing plan

**Run:** 2026-12-05. **Plan:** `.kol/llm-context/plan-2026-12-05-closing-type-float-tickets.md` (W1 to W5). **State:** published 2026-12-05: kol-theme 0.252.0, kol-component 0.405.0, kol-shell 0.141.0, kol-dashboards 0.19.0, kol-styleguide 0.32.0, kol-icons 0.78.0, with kol-resume 0.2.1, kol-store 0.3.2 and kol-brand 0.2.1; the 9 kol-fxr tickets closed. Open: the Figma library publish, accepting it in util and removing the empty Styleguide page (his clicks); `layer-autolayout`, `layer-section` and `no-paint` on their old drawing until he rules; 4.3 parked.

## Phases

| Phase | What was done | Measured |
|---|---|---|
| 1.1 | Figma's float variables whose code token moved are `app/*`, ids kept; the 13 sans `roles/app` styles bind `font/sans` | 20 renamed, six stay float (no code token moved); snapshot `_local/trash/412-figma-work/018-closing-figma/before.json` |
| 1.2 | `--kol-font-family-sans-set` and `kol-type-sans-classes.css`; the `-gothic` names aliased until 2027-01-04 | 0 consumer reads of the old token; `validate:retirements` lists both |
| 1.3 | Nine `roles/ui` styles on `font/sans`; `roles/ui/help-medium` removed, its one live layer on `help` | 359 styles; 0 text nodes on a missing style |
| 2.1 | `ui/value-font`, `-text`, `-weight` in the theme collection; `roles/ui/value` binds them; the 10 sm Input masters read it | kolbox Inter 11 / 16 at 450, default mono 12 / 16 at 400 |
| 3.1 | The Editor set's `kolbox` folder gone: 10 kept moved to `design`, 19 aliased to icons already in the sets, 3 held on their drawing | 32 of 32 old names load; folder gone |
| 3.1b | `collapse-layers` and `collapse-all` drawn as a pair from Figma's Layers icon: four lines, one or two chevrons | line paths equal with the chevrons out |
| 3.1c | The set's `strikethrough` is already an S with a line; nothing drawn | |
| 3.2 | The Figma iconset follows: the kolbox frame to `_trash`, 14 cells into Editor/design, 23 icons redrawn from the code SVGs | bounds equal code; counts per frame equal code (design 182, transport 28, triangle 15); audit 0 errors |
| 4.1 | `kol-color-popover-rule--kolbox` restored as an alias (the one of seven a consumer uses) | the other six: 0 consumer uses |
| 4.2 | The focus ring on Tab only under kolbox, as every theme; the transport row on play's box; the Avatar ring `--kol-avatar-ring`, kolbox the ink at 40% | 6 of 6 no outline after a click; the ring the old line colour in default, minimal and reader |
| 5.1 | The nine packages published and read on the registry; `02-shipped-packages.md` follows; nine tickets closed in `lobby/done/`, receipts to kol-fxr | `npm view` lists each version; `lobby --lint` clean |
| 5.2 | Both plans read BUILT; working sheets 001 and 003 to 006 to `_local/trash/_media/022-closing-plan-pictures/` | |

## Decisions

| Who | Ruling |
|---|---|
| user | Help-medium goes: "yes" |
| user | Focus ring, transport footprint and Avatar ring: "yes to 1 2 3" |
| user | The hero stays two lines at 375; `font/name` stays the short name |
| user | `LibraryWebsitePagesOffLive` stays in the inbox |
| user | Button's trigger label 13 / 24 at 500 and TreeRow's 450 active weight: "no" (2026-12-04) |
