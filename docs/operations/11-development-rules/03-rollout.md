---
title: Rollout of the development rules
type: plan
status: draft
created: 2026-11-20
updated: 2026-12-13
description: Putting the two rules in force
aliases:
  - development rules rollout
phases:
  - Reduce apps
  - ESLint in
  - Comments out
  - The crawl, widened and timed
tags:
  - domain/workflow
  - audience/agency-internal
related:
  - "[[INDEX|development rules]]"
  - "[[01-no-comments|no comments]]"
  - "[[02-linting-scripts|linting scripts]]"
---

# Rollout of the development rules

Phase 3 done 2026-12-13 for `packages/` and `scripts/`, then the same day for the old showcase and `apps/*/src` (plan-2026-12-13-shadows-and-effects W5, 2,722 comments, every changed file parsing to the same code), ahead of 1 and 2 on his word. Phases 1, 2 and 4 are proposals, none with his go.

| Phase | Closes when |
|---|---|
| 1. Reduce `apps/*` | the folders that are development only are in `_tmp/` |
| 2. ESLint in | the lint run reads 0 errors and a planted mistake fails it |
| 3. Comments out ✅ 2026-12-13 | 0 comments outside the allowed kinds, per package |
| 4. The crawl, widened and timed | dead 0 and wrong 0 per app, on a weekly run |

## Why

[[01-no-comments|No comments]] and [[02-linting-scripts|linting scripts]] are written but not in force. This is the order that puts them in force.

## Current state

Read 2026-11-20.

- 50 folders in `apps/`, many of them for development only (his words: "we should also reduce apps/* since many of them only exist for development").
- No ESLint. 41 `validate-*` scripts.
- Comments are not counted yet.
- The crawl knows the kolbox editor only.

## Phases

1. **Reduce `apps/*`.** Which apps go is his call. They move to `_tmp/`; nothing is deleted. Acceptance: the count of folders in `apps/` and the list of what moved.
2. **ESLint in.** One config at the root. The first rules answer corrections already made: empty actions, "Not wired" marks, imports across packages. Acceptance: 0 errors on the repo, and a planted empty action fails the run with a message that says what to do instead.
3. **Comments out.** Package by package, against the allowed kinds. A comment that guards a constraint becomes a check first. Acceptance: comment lines per package counted before and after; 0 left outside the allowed kinds; the comment rule itself is an ESLint rule, so a new one fails.
4. **The crawl, widened and timed.** One crawl over the apps that are left, about once a week. It also takes over the four runs the kolbox plan dropped on 2026-11-20 (Firefox, light mode, touch, phone width): the crawl script updated for the new shell and its partial results are in `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/010-w-rounds/w13/`. Acceptance: dead 0 and wrong 0 per app, read from the crawl's own table.

## Open calls

Both closed 2026-12-13:
- The theme's section banners go; they are banners (his "agreed").
- The no-comments rule wins over the lazy-developer mode's shortcut comment; a shortcut goes in the report to him.

## Comments out

`scripts/count-comments.mjs` parses every file (Babel for JS, PostCSS for CSS) and sorts each comment into a kind; `--strip` removed the not-allowed ones, and every changed file was proven to parse to the same code as before. Comments per package, before and after: component 3101 to 589, theme 1581 to 17, scripts 660 to 88, shell 468 to 108, hardware 449 to 112, folio 393 to 6, workshop 302 to 33, framework 293 to 26, chess 125 to 6, dashboards 111 to 16; what is left is public API docs and gate markers. The "do not change" guards became checks first: `validate:mirrors` holds every system-follow dark block to its stamped dark block. Not yet covered: `showcase/` and `apps/`. ESLint is still not set up, so the rule is a validate gate, not a lint rule.
