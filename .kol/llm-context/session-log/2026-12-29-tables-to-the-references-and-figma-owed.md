# Session: Tables to the references, vcap's page remade, Figma owed

**Date:** 2026-12-29
**Agent:** Claude (Grim), with `kol-figma-agent` for the library
**Summary:** vcap's page was rebuilt as the old one looked, the table was redrawn to its references and published, and everything owed in Figma was drawn.

## Changes Made

- vcap's landing and options pages are the old layout again in TG Rot Mono and Classic, on KOL parts at their defaults: `CodeBlock`, `Table`, `Kbd`, `TabsRow` chips and the real `TerminalWindow` with still, typed and live modes. Plan `plan-2026-12-29-vcap-page-remade.md`.
- `Table` (kol-component 0.476.0, kol-theme 0.316.0, published): 8 round a cell, head 40, text in the middle of a row, no column lines or head fill; `simple` starts and ends on its rules; hover, picked and footer fills; a shown caption; `align: 'right'`; `toolbar`, `foot`, `selection`, `hidden` and an `actions` column for the data table. Plan `plan-2026-12-29-tables.md`, 16 of 16, choices under "Choices made".
- The showcase's Table page has six examples; vcap's api section is a table.
- Both versions are installed in kol-branding, kol-mirror, kol-website, kol-fxr, kol-chess and kol-monitor.
- Figma: all ten lines of `plan-2026-12-29-figma-owed.md` closed, `figma-sync` at 0 violations. `figma-owed.md` keeps only His, Parked and Carried.
- Folio's four doc pictures retaken; the old ones are in `_local/retired/422-folio-doc-pictures/`.
- Phase log: `docs/operations/09-phase-log/2026-12-29-tables.md`.

## Current State

### Working
- The table's acceptance lines all measured true on the showcase; one page a repo looked at in kol-branding, kol-website (metric) and kol-mirror.

### Known Issues
- The Figma library is not published; that is his click.
- kol-terminal 0.11.1 (the border lights on Tab only) is not published; he questioned it and has not looked since.
- Six validate gates fail on things from before the tables: em dashes in vcap's copy and the extension's comments, vcap's built options page read by the mobile-size gate, kol-shell's three old names mounted nowhere, long first sentences in nine kol-shell header comments.
- kol-mirror's dev server throws a module error on load (`debug` has no default export); its build runs.
- Figma: the audit is not at zero errors, 11 text widths in Folio's screens were fitted and not measured again, `Table/data` and `Rail/grip` are the agent's names, five drawn parts still read `no-drawing`.

## Next Steps
1. His look at `_local/screenshots/1126` to `1132`.
2. vcap's icons through `/app-icon`; kol-metric needs his deploy.

## Amended — 2026-12-30

- kol-theme 0.316.1, not published: a table row's fill stays inside the table, and `simple`'s first and last cells have their 8 at the outer edges again. The MiniMax flush edge is dropped, on his look beside shadcn.
- Hover, footer and picked are one fill, 4% of the ink over the table's own ground (`--kol-table-fill`); hover adds a second layer on a footer or a picked row. `--kol-ui-field` was wrong there: it is a solid grey tied to `--kol-ui-base`, too bright on a darker ground.
- Picture: `_local/screenshots/1133-table-hover.png`.

## Amended — 2026-12-30, later

- Published: kol-theme 0.316.1 (in the six repos) and kol-terminal 0.11.1 (in kol-website's `apps/cli`). Every package here equals what npm lists.
- The KOL skill moved from `skills/kol/` at the root to `public/skills/kol/SKILL.md`; the showcase's download command points at `https://ui.kolkrabbi.io/skills/kol/SKILL.md`, live after the next deploy.
- kol-chrome-vcap retired to `~/dev/_local/retired/001-kol-chrome-vcap`; `~/dev/_local/` is new. Dotfiles still names the old path in `ref/repo.md`, `bin/repo-map.sh` and its repo-map doc.
- Two tickets filed to kol-fxr: `LofiAniTakeTheRest` and `MirrorRetire`. Receipts in `lobby/outbox/`, nothing owed back here.
- The Table master in Figma was drawn with the old fills and flush edges and now differs from the code.
