# Session: Small KOL in code, the new showcase

**Date:** 2026-12-16
**Agent:** Grim (Claude Fable 5.2)
**Summary:** The new showcase (`apps/showcase`, `pnpm showcase`, port 5171) stands as a skeleton with one finished page, Accordion, corrected live with the user against shadcn. Nothing is published.

## Changes Made

### Plans
- `plan-2026-12-16-small-kol-code.md` agreed: W1 built, W2 to W4 open. `plan-2026-12-16-figma-core-and-tools.md` is a draft and starts after it.
- Agreed rule: shadcn decides layout and how things work, kolbox decides how everything looks.

### New showcase (`apps/showcase`)
- Header tabs: Home, Docs, Components, Blocks, Charts, Theme, Type. Components holds Core and Tools as two groups in the left rail; Charts, Theme and Type are a title and one line.
- Accordion is at `/components/accordion`: Copy Page split button, previous and next, live example with code that slides open, install, usage, examples, props.
- Headings are Inter and the intro is 16/24, 360 wide, on every page, set once in `apps/showcase/src/index.css`. Home's headline stays TG Rot.
- The phone menu lists the whole site, Home first. No wordmark.
- The old showcase stays as `pnpm showcase:all`.

### KOL packages (bumped, changelogs written, not published)
- kol-component 0.456.0: control sizes 22, 24, 32, 40 with `sm` as default; Accordion slides, one size, no `singleOpen`; CodeBlock `numbers`.
- kol-theme 0.297.0: ButtonSplit's hover fades as one colour; radius 13 is 12; code blocks in TG Rot Mono on `oq-08`; secondary and copy button hovers fade; dropdown and menu button chevrons 8 (were 5.33); the icon ButtonGroup grows with its buttons.
- kol-workshop 0.59.1: `ShellLayout bar="docs"` is 64 tall, its tabs are TabsRow `chip`, no Home link without a mark.
- kol-shell 0.172.1, kol-framework 0.89.1, kol-store 0.5.2, kol-folio 0.13.1, kol-content 0.19.2, kol-notes 0.3.2: follow the sizes.

## Current State

### Working
- Every page of the new showcase opens without a console error; the Accordion page was looked at in light and dark.

### Known Issues
- Not looked at: menus, dock and file cards after 13 to 12; chess, folio, metric and the old showcase after the size, chevron and hover changes; the classic theme.
- No build, test or validate was run (his ruling: no checks in this rebuild).

## Next Steps
1. Publish the nine packages on his word, then the shipped-packages doc, the lockfile, and tickets to the consuming repos (sizes `md` to `sm`, `lg` to `md`, `xs` to `sm`; `singleOpen`; radius 13).
2. W2 of the code plan: the Core list, what Core lacks, the Tools list, the pages.
3. Unanswered by him: ButtonSplit's old look retired and kolbox's made the default.
