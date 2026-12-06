---
title: Brand side leaves
type: log
status: active
created: 2026-12-05
updated: 2026-12-05
description: The brand side moves to kol-branding
tags:
  - domain/workflow
  - audience/agency-internal
related:
  - "[[INDEX|Phase log]]"
---

# Brand side leaves

**Run:** 2026-12-05. **Plan:** `.kol/llm-context/plan-2026-12-05-brand-side-leaves-foundry-retires.md` (W1 to W6). **State:** built and published. From kol-branding: kol-styleguide 0.32.1, kol-brand-template 0.5.2, kol-brand 0.2.2, kol-print 0.1.2, kol-deck 0.4.3, kol-resume 0.2.2, kol-identity 0.1.0. From here: kol-theme 0.255.0, kol-icons 0.80.0, kol-component 0.408.0, kol-framework 0.77.0, kol-workshop 0.50.0. `@kolkrabbi/kol-foundry` carries an npm deprecation note naming kol-website. Everything that left is in `_local/retired/140` to `145`.

## Phases

| Phase | What was done | Measured |
|---|---|---|
| W1 | `@kolkrabbi/kol-foundry` (4,900 lines, 0.17.0) retired whole with its six aliases, the showcase's foundry set, 20 previews, 26 usage pages and four fonts, to `140-foundry-package`; kol-website owns the foundry system | imports of the package in `packages/`, `apps/`, `showcase/`: 0; `pnpm validate` 538 to 536 violations |
| W2 | One table of what stays and what goes; the bases stay, the brand side, the marks and `apps/identity` go | every package, app, docs chapter and library page in exactly one row |
| W3 | `site-hub`, `studio-hub`, `media-hub`, `note-hub` and `rails` folded into `apps/layouts` (`143-apps-folded-into-layouts`); `markdown`, `search`, `growth` and `catalog` into one `apps/tools` (`144-apps-folded-into-tools`); the brand apps and fixtures to kol-branding (`142-brand-apps`) | 58 routes of the folded apps open in their new home, each 200 with 0 console errors; the rails' keys and growth on recordings |
| W4 | kol-styleguide, kol-brand-template, kol-brand, kol-print, kol-deck and kol-resume left whole for kol-branding (`141-brand-packages`), published there under the same names; the showcase keeps an unpublished copy of the ten Specimen components | references to a moved package in `packages/`, `apps/`, `showcase/`: 0 (kol-workshop's kol-brand read kept until W5); `pnpm build` green |
| W5 | The bases take a mark as a slot: `RailSwitcher mark`, `mark.icon` as a node, `ShellLayout siteMark` and `mark`, `PortalFooter mark`, the by-name reads aliases until 2027-01-04; the identity marks moved to `@kolkrabbi/kol-identity`, kol-icons' set an alias until then; `apps/identity` to `145-identity-app`; kol-fxr, kol-website, kol-monitor and kol-mirror ticketed (`IdentityMarksMoveToKolIdentity`) | 28 pages before and after: 27 at 0 differing pixels, one 7-pixel anti-alias change on a page with no mark; 0 console errors; `pnpm validate` 491 to 490 |
| W6 | ARCHITECTURE and AGENT-CONTEXT say what this repo is after the move (`146-records-before` holds them as they were); the plan closed | both files name kol-branding as owner of each of the seven packages |
| W6 | The brand CSS: `kol-components-styleguide.css` out of kol-theme (0.256.0, BREAKING) for kol-styleguide 0.33.0, which ships it; the kol-brand and kol-styleguide `@source` pairs out; `apps/layouts` on kol-styleguide 0.33.0; `kol-components-foundry.css` stays until kol-website's `FoundryCssComesHome` closes (`147-styleguide-css`) | 0 classes of it used outside the styleguide parts; layouts' Boards and Compare and three showcase Specimen pages, light and dark: 0 differing pixels but Boards' mood photos, which differ run to run; 0 console errors |
| W6 | The foundry CSS: `kol-components-foundry.css` out of kol-theme (0.257.0, BREAKING) once kol-website's `FoundryCssComesHome` closed; the showcase's Specimen copy carries its three rules itself (`148-foundry-css`) | 0 of its classes used in `packages/`, `showcase/`, `apps/`, `workbench/` outside those three rules; four Specimen pages, light and dark: 0 differing pixels, 0 console errors |
| W5 | The identity drop, not windowed (user: *"ok do it then? whats the blocker"*): kol-icons' identity set, its exports and `./identity/*` out (0.81.0), `ShellLayout`'s built-in wordmarks and kol-brand dependency out (kol-workshop 0.52.0), `PortalFooter`'s fallback mark out (kol-framework 0.78.0), the by-name comments in kol-component 0.410.0; the scripts read kol-identity from `node_modules`; four Props rows gone (`149-identity-set`) | kol-icons identity SVGs: 0; readers of the set in `packages/`, `apps/`, `showcase/`, `scripts/`, `workbench/`: 0; `pnpm build` green |

The Figma library's 22 brand masters moved to `_trash` sections dated 2026-12-05; it held no foundry masters.

## Decisions

| Who | Ruling |
|---|---|
| user | *"foundry is owned by website so we can retire foundry as a package right?"* |
| user | *"we dont need letter layouts, brand guide sets styleguide set and all that. I'd much rather give that to its own repo"*; *"kol brand and kol-ds are seperate"* |
| user | The hubs and rails join `apps/layouts`: *"right lets update plan"*, *"agreed, update plan with this as well"* |
| user | The Specimen parts stay in kol-styleguide and the showcase keeps an unpublished copy |
| user | *"we could also use the opertunity and remove identity to kol-branding?"* |
| agent, for review | The slot is `mark` across the bases; on the cards `mark.icon` takes the node, ShellLayout's first wordmark is `siteMark` |
| coordinator | No leftover parked: every rail and nav that draws an item's icon by name takes AppHub's `iconComponent` (ShellRail, AppFloatNav, RailFlyout, RailTrigger, TabsRow, MenuFloatRows; kol-component 0.409.0, kol-shell 0.142.0, kol-workshop 0.51.0), the showcase's two `'kolkrabbi'` glyphs draw from kol-identity through it; `apps/layouts` boots dark on every section, the root's `data-theme-default="dark"` (user: *"dark mode first is our default"*), a saved choice still wins |
