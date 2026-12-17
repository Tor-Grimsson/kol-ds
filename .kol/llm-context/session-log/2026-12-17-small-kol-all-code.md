# Session: Small KOL, everything in code

**Date:** 2026-12-17
**Agent:** Grim (Opus 5.5 lead, Fable 5.2 for the plan review), with kol-build-agent builders
**Summary:** The Fable review of plan-2026-12-16-small-kol-code, then everything left in code built by six parallel builders plus a sweep, and checked note by note by a reader who built nothing.

## Changes Made

- Plan reviewed and rewritten: 2.54 to 2.60 (2.57 folded into 2.54), W2's order, status. All W2, W3 and W4.1 phases marked built.
- 2.54 Button: `variant` after shadcn's (primary ink, secondary grey, outline, ghost, destructive, link), `kind` for shapes, loading, focusableWhenDisabled, confirmIcon, `ButtonDisclosure`, 1px press, ActionButton/CopyButton/CloseButton drawn by Button; Kbd gap 4 and "+".
- 2.55/2.56/2.58: menu rows follow size, MultiSelect, DropdownStepper size, Avatar menu and upload, Link at paragraph size, LinkPreview row card, Progress takes Spinner, DocsToc and StickyNavCard (In this article); Slider value box, Textarea both ways and grows, inline code U6, Tag on the ladder and round, touch Switch ink, Field's twelve examples, RadioGroup, radio and checkbox outlined, ring on Tab only for shadow rings too, shadcn names in search (`aka:`).
- 2.59 heights 24, 28, 32, 40: 601 `sm` call sites to `xs`, defaults `xs`; Button `tone` call sites migrated to `variant`.
- Sets 5 and 6: Table and Data table, SortControls, Chart page, Tree inset, TabsRow track tabs, NavRow md, MenuNavigation and Questionnaire (new), Alert close, Stepper, Media, Breadcrumb, Card, Carousel; preview heights 288/384/480.
- W3: Docs (Installation, Dark mode, Skills, Figma), Theme, Type, five Blocks, `skills/kol/SKILL.md`; 3.3 root `dev`/`build` and vercel.json serve `apps/showcase` only (old deploy in `_local/retired/255-old-deploy/`).
- W4.1: kolbox is the default; `classic` is the old default; style.js, folio Chrome, boot scripts write `classic`.
- Changelogs (component 0.456.0, theme 0.297.0, framework 0.90.0, shell 0.173.0, dashboards 0.24.1, folio 0.14.0), inventory, sizes and styles docs.
- Retired: 249, 251, 253, 255, 256, 257, 258, 270, 271.

## Current State

### Working
- Notes list `_local/tmp/294-notes/notes.md`: 138 of 144 hold; showcase builds; run notes `_local/tmp/295-code-run/lead-log.md`.

### Known Issues
- T21: kolbox's 11 app text in Chart's tabs and Quick Look, calendar ruler 10.
- `pnpm install` fails until kol-theme 0.297.0 is on npm; kol-dashboards and kol-content linked into the showcase by hand.
- Skill install line needs the repo public. Schedule and Rich text sample heights (Schedule parked).

## Next Steps
1. His walk of the new showcase.
2. His word on 2.28 (NativeSelect into Menu, AspectRatio into Media).
3. Publish (/upig) with the tickets in `_local/tmp/295-code-run/publish-tickets.md`, then `pnpm install`.
