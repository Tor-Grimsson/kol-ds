---
title: KOL documentation
type: index
status: active
created: 2026-08-01
updated: 2026-12-28
description: The design system, documented in numbered sections
aliases:
  - documentation
tags:
  - domain/architecture
  - domain/docs
related:
  - "[[../INDEX|docs home]]"
  - "[[10-products/02-chassis/04-phone|Chassis on mobile]]"
  - "[[10-products/02-chassis/05-the-middle|What the middle may hold]]"
---

# KOL documentation

The written record of the KOL design system: the same material the showcase renders live, in readable/portable markdown.

## Read first

`.kol/` is history. **This vault is the law.** If a rule exists here it is not
open: do not re-derive it from source. Three sessions running, every wrong
proposal came from grepping code for something already written down.

| If you are about to touch… | The law is at | It already says |
|---|---|---|
| an app's Home, rail, switcher, dock or window; a whole new app screen | [[04-compositions/29-chassis\|Chassis]] | the frame that began in fxr, region by region: what goes where, the KOL part and fxr's file. Kolbox is only its Style |
| an app on mobile or a tablet; any screen under 768 | [[10-products/02-chassis/04-phone\|Chassis on mobile]] | region by region: the foot bar, one rail over the work, the desk-only card, touch sizes; a new screen is planned at phone width with its desk width |
| a board, a card grid, a written page or any part bigger than a rail in an app's canvas | [[10-products/02-chassis/05-the-middle\|What the middle may hold]] | the frame is the Chassis's, the middle the app's; a big part is a KOL part in a package; the count of hand-made markup in an app file is 0 |
| a search field, its filters, its results, ⌘K | [[04-compositions/30-search-system\|Search system]] | one model per app; what it passes, the address, and what happens at every extreme |
| a sign-in, sign-out or a locked app | [[04-compositions/31-sign-in\|Sign-in]] | one account connection; a locked app redirects to `SignInPage`, an open app opens `WindowSignIn`, never `modal.prompt`; sign-out awaits and never reloads on failure; the server checklist |
| a width, a `max-w`, a container | [[01-foundations/05-layout-systems\|layout systems registry]] | one frame; inside it the **page** picks canvas (left against the nav: the doc default), shell (centred), none; the 1400 tier of the container ladder was deliberately killed |
| a breakpoint or a rail width | [[08-breakpoints/04-kol-ds-rules\|KOL-DS rules]] | the values, and which of them are closed |
| a sidebar, a TOC rail, the shell | [[04-compositions/02-shells\|reference shells]] | one rail system, the three-step ladder, the eyebrow box, section order |
| type, a font, a text class | [[01-foundations/03-typography\|type classes]] | the roles; casing is a **role**: eyebrows and the display voice uppercase by contract, body and buttons as authored |
| an ink weight, a wash, a scrim, a `fg-*`/`oq-*` stop | [[01-foundations/10-opacity\|opacity]] | twelve ladders; `fg`/`oq` flip toward the ink, `ab` toward the ground, `absolute` is frozen, and one scrim tint at 48 % |
| a text style, a type size, a reading style (article, research) | [[01-foundations/15-type-ramp\|type ramp]] | ramp = steps (size, line height, tracking) only; style = step + weight + font; set = a purpose's styles; the reading styles are `MarkdownPage`'s variants; each set's roles on the ramp: [[01-foundations/17-type-sets\|type sets]] |
| a control's height, or a size that must line up | [[01-foundations/09-sizes\|sizes]] | one height per size, 22, 24, 32, 40, and every family hits it; glyphs are their own ladder and never follow the box |
| where a component belongs | [[03-components/02-placement\|placement rules]] | the placement **and** membership tests |
| a window, rail, menu or control an app needs | ARCHITECTURE §10 (`.kol/llm-context/ARCHITECTURE.md`) | the DS owns the UI; an app owns its engines. An app never builds its own chrome: a missing part is a ticket here |
| a Figma page, section, doc frame or label | [[../operations/10-figma/06-page-setup\|Figma page setup]] | the Atoms page copied whole; util holds the doc styles; one source, everything points there |

**Precedence.** These docs **define**. Code is the current *state*, and current
state can be wrong: that is what the gates exist for. `pnpm validate` runs 58
of them, all reading source; [[00-overview/09-what-checks-see|what checks see]] lists every
gate, source or page, and what none of them sees. A green gate is proof of what it reads, a doc
is the rule, unexamined source is neither.
(This reverses the old "the code wins" line, which was written before the vault
carried laws the code had never been held to.)

**Improvising is a defect.** No new token, width, class or geometry without
first citing the file above that fails to cover it. If none does, say so out
loud: that is a claim, and it belongs in the doc before it reaches the code.

| Section | Docs | Live counterpart |
|---|---|---|
| [[00-overview/INDEX\|00: Overview]] | What KOL is: tiers, every package ([[../operations/01-release/02-shipped-packages\|full list + versions]]), install, the consumer contract | `/` |
| **01: Foundations** | [[01-foundations/01-tokens\|tokens]], [[01-foundations/02-color\|color]], [[01-foundations/10-opacity\|opacity]], [[01-foundations/03-typography\|typography]], [[01-foundations/09-sizes\|sizes]], [[01-foundations/04-layout-breakpoints\|layout & breakpoints]], [[01-foundations/05-layout-systems\|layout systems registry]], [[01-foundations/18-kolbox-reference\|Kolbox reference]] | `/foundations`, `/foundations/color`, `/foundations/typography` |
| **02: Icons** | [[02-icons/INDEX\|loader, set & BYO]], [[02-icons/01-inventory\|names by category]] | `/icons`, `/icons/kol-icon-set-signal` |
| **03: Components** | [[03-components/00-taxonomy\|taxonomy]], [[03-components/01-inventory\|inventory]], [[03-components/04-diamond-tier\|diamond tier]], [[03-components/05-control-chrome\|control chrome]], [[03-components/02-placement\|placement rules]], [[03-components/03-taxonomy-audit-and-plan\|taxonomy audit & plan]] | `/components` |
| **04: Compositions** | [[04-compositions/01-blocks-and-sets\|blocks & sets]], [[04-compositions/02-shells\|shells]], [[04-compositions/03-slug-composition-gallery\|composition gallery]], [[04-compositions/04-workshop-system\|workshop system]], [[04-compositions/07-content-system\|content system]], [[04-compositions/09-dashboards-system\|dashboards system]], [[04-compositions/11-shell-system\|shell system]], [[04-compositions/12-section-system\|section system]], [[04-compositions/13-controls-system\|controls system]], [[04-compositions/15-media-uploads\|media uploads]], [[04-compositions/16-app-anatomy\|app anatomy]] | `/blocks`, `/sets`, `/docs/shell-and-layout` |
| *05: Brand kit* | **Moved out 2026-12-05.** The brand side (kol-styleguide, kol-brand, kol-brand-template, kol-print, kol-deck, kol-resume and their docs) lives in kol-branding, under its `docs/documentation/03-brand-kit/` and `04-brand-compositions/`. | none |
| **06: Research** | [[06-research/01-comparison\|shadcn ⇄ KOL benchmark]], [[06-research/04-tools-on-a-phone\|tools on a phone]], [[06-research/05-figma-file-setup\|Figma file setup]], [[06-research/13-figma-variable-collections\|Figma variable collections]], [[../operations/06-workflows/INDEX\|how other teams work]] | none |
| *07: Usage* | **Moved out 2026-07-31.** The mined per-component references are app content, not a chapter: they live at `scripts/data/usage/components/`, beside `usage-index.json`. See [[../operations/04-content-pipeline/01-sources\|content pipeline → sources]]. | `/components/:slug` |
| [[08-breakpoints/INDEX\|08: Breakpoints]] | [[08-breakpoints/01-values\|values]], [[08-breakpoints/02-best-practices\|best practices]], [[../operations/06-workflows/07-device-testing|testing methods]], [[08-breakpoints/04-kol-ds-rules\|KOL-DS rules]] | none |
| [[09-apps/INDEX\|09: Apps]] | A page for every app and feature: what it is for, its regions, what the host passes, keys, search, phone; and where fxr's, record's and metric's are | each app |
| [[10-products/INDEX\|10: Products]] | A folder for every product with its own look: what it is, how it looks, the references it follows | each product |

> **Operations moved out.** Release pipeline and workbench are repo machinery, not design-system content: they now live at [[../operations/INDEX|docs/operations/]].
