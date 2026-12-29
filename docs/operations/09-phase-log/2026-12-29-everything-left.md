---
title: Everything left
type: log
status: active
created: 2026-12-29
updated: 2026-12-29
description: The work left after the second look, built and published with no check run
tags:
  - domain/workflow
  - audience/agency-internal
related:
  - "[[INDEX|Phase log]]"
  - "[[2026-12-29-second-look|Second look]]"
  - "[[../01-release/04-retirements|Retirements]]"
---

# Everything left

**Run:** 2026-12-29. **Plan:** `.kol/llm-context/plan-2026-12-29-everything-left.md`. **State:** published, and installed in fxr, chess, Monitor, Mirror, the brand apps, vcap and the website's apps. **Shipped:** kol-framework 0.98.0, kol-shell 0.192.1, kol-folio 0.24.2.

**No check ran and nothing was looked at in a browser, on his word.** Each phase closed on a read of its changed files.

## Phases

| Phase | What was done | Measured |
|---|---|---|
| Wikilinks | One reading of a wikilink, in headings, tables and the body | `formsText` and `formTargets` read the two ticket cases |
| Cards | A long path breaks inside its front page card | not run |
| Keys | A `keys` column in a markdown table is drawn as `Kbd` | not run |
| Writer | One new document is one file | not run |
| Classic | `AppClassic` with three steps; `AppShell`, `AppHub` and `AppStudio` are its old names | 3 rows in Retirements |
| vcap | The landing page on `AppLanding` and the options page on settings rows, and the extension itself, all in `apps/vcap` here beside Pulse; a page in the showcase's Tools | both pages build from this repo |
| Interface | A board of pixel widgets as a type in fxr's Labs | not run |
| Records | Four finished receipts to the history, nine plan status lines corrected | 0 receipts with work owed |
| Apps | kol-branding and kol-mirror import `AppClassic`; nine apps installed the release | installs ended without error |

## Decisions

| Who | What |
|---|---|
| Him | All of vcap lives in this repo, as Pulse does. It was first built in kol-chrome-vcap and moved the same day; that repo is empty |
| Agent | The switch reads Frame, With pages, With studio; the prop is `step` |
| Agent | vcap's landing page is `AppLanding` split with its old words; its options are settings rows |
| Agent | The board is a loop family in fxr, drawn in pixels |
| Agent | kol-branding and kol-mirror went from kol-shell 0.181.0 to 0.192.0 in one step |

## Found

- kol-branding and kol-mirror crossed eleven kol-shell releases, some breaking, with no build run.
- The interface board has never been loaded.
- `SelectionOverlay variant="corners"` has no handles sized for a finger.
- `AppLanding` draws its footer above `children`.
- vcap's built options page is 10 MB, since the icon set and the PDF viewer come along.
