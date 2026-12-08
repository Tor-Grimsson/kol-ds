---
title: Validate green
type: log
status: active
created: 2026-12-06
updated: 2026-12-06
description: Every gate clean and run before publish
tags:
  - domain/workflow
  - audience/agency-internal
related:
  - "[[INDEX|Phase log]]"
  - "[[2026-12-05-brand-side-leaves|Brand side leaves]]"
  - "[[2026-12-06-tg-fonts-woff2|TG fonts woff2]]"
---

# Validate green

**Run:** 2026-12-06. **Plan:** `.kol/llm-context/plan-2026-12-06-validate-green.md` (W1 to W6). **State:** built and published 2026-12-06: kol-theme 0.258.0, kol-icons 0.82.0, kol-component 0.412.0, kol-framework 0.79.0, kol-shell 0.143.0, kol-dashboards 0.19.1. `pnpm validate` went from 23 of 40 gates failing with 491 violations to all 40 clean; `pnpm build` green.

## Phases

| Phase | What was done | Measured |
|---|---|---|
| 1.1 | 118 component header comments open with a description of at most 8 words; the old sentence follows it | metadata lines naming a header comment 215 to 0 |
| 1.2 | Four component MDX descriptions set to the new header sentence; SegmentedToggle's frontmatter synced | drift 5 to 0; frontmatter 1 to 0 |
| 2.1 | 67 H2s cut to rail rows with their clause moved to the line under; 27 descriptions, three titles, ten tag lists and three fences fixed | headings 67 to 0; vault metadata 55 to 0; tags 10 to 0; fences 3 to 0; vault links clean |
| 2.2 | The chapters gate exempts `docs/operations/12-archive` by name, a ledger with one archive so far | chapters 1 to 0 |
| 3.1 | 19 aliases nobody imports dropped from five packages, BREAKING in each changelog; four files to `_local/retired/152-aliases-dropped/` | R3 lines 19 to 0 |
| 3.2 | The ten R1 names were a misread of one `@deprecated` tag on TabsRow's `look` prop: the tag reworded, a `TabsRow look` row added; two dead rows removed | R1 lines 12 to 0 |
| 3.3 | Six October incidents recorded in the ledger's Incidents table; the gate skips exactly those | R4 lines 11 to 0 |
| 4.1 | ColumnBrowser's docstring moved above its function; the props gate reads one docblock, never two | P1 lines 30 to 0 |
| 4.2 | `variant` out of the signatures of Menu, TabsDocument and FindBar; the views gate counts a renamed export as the same view | props 33 to 0; views 1 to 0 |
| 4.3 | The site rail's node `title` is the KOL Tooltip; VariantsControl's hint and SiteLayout's drawer button too; three icons inked on the opaque ladder | native-title 10 to 0; icon-ink 3 to 0; the Variants tip shows on hover and hides while its panel is open |
| 4.4 | Three radius steps added (`--kol-radius-3`, `-14`, `-20`) and every hand-typed corner points at the scale; LinkPreview on `--kol-shadow-float` | chrome 13 to 0; the reader's quote measures 14px as before |
| 4.5 | Six press rules exclude `.kol-dd-trigger`; a field trigger keeps its outline while open | dd-trigger 6 to 0; a pressed trigger's background, scale and outline equal rest |
| 4.6 | Delta, Kbd and XYPad do paint: the taxonomy gate now counts a kol-theme class that sets a colour, and `IconLoader` | taxonomy 3 to 0 |
| 4.7 | Two inverted Buttons dropped and two allowlisted; the dashboard tab's type on its own element; one helper sentence to mono; one class for a token; the nav icon by its real name `drop` | variants, control-type, helper-text, consumption, width and reachable all 0 |
| 5.1 | Seven previews written; SiteLayout and WebsiteLayout carry a reason; SpecimenSheet is not a page | preview-files 9 to 0; placements 1 to 0; 22 component pages open with no console error |
| 6.1 | Every published package runs `pnpm validate` in `prepublishOnly` | a too-long H2 stops `pnpm publish --dry-run` with exit 1; a clean tree passes; `pnpm build` does not run it |

## Decisions

| Who | Ruling |
|---|---|
| agent, for his review | The corners with no step (3, 14, 20 px) became three new radius steps, not the nearest step: nothing changes size, and the chrome gate's own rule is to add the token |
| agent, for his review | The three planned gate changes stand (the archive chapter, the six incidents, validate before publish) |
| agent, for his review | Nine gates were misreading correct code and were corrected: props, views, icon-ink, chrome, taxonomy, helper-text, width, placements and reachable each say why in a dated comment |

## Afterwards

After the plan, the same day.

- The library has `radius/3`, `radius/14` and `radius/20` in `kol-design-tokens`; 14 is bound on ReadingNotes' note, 20 on ModalShell `settings`; 3 has no library part to bind.
- The usage miners read every `kol-*` repo beside this one (`scripts/lib/consumer-roots.mjs`); the three mined files are regenerated and name none of the dropped aliases.
- Tickets: FigmaKolboxFilesFoldIn closed (0 kolbox files in `figma/`); FigmaAvatarTagButtonCatchUp and FigmaLibraryGapsFxrScreens built in the library, 🟠 until he publishes it. `figma/`: every file reads only what its live set has (95 mismatches to 0), `figma connect parse` clean over 1278 files.

## Open

- His click: publish `❖ library--kol-ds-ui`; both Figma tickets go 🟢 on it.
- 46 of 271 `figma/` rows have no live set (listed in `lobby/inbox/FigmaLibraryGapsFxrScreens.md`); 369 of 1007 rows in `figma/icons/` point at missing nodes.
