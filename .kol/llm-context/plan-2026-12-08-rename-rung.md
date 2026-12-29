# Plan — Rename "rung": one plain word for a step of a scale

**Raised:** 2026-12-08. Points verbatim: "what does rung mean?", "why dont you say step or level?", "Ive raised this before, I hate when we dont agree on words and what they mean. park for another session to find and rename rung in code."
**Status:** built 2026-12-08, every phase closed on its numbers. APPROVED as its own plan 2026-12-08 ("yes"), built before W9 to W12 of plan-2026-12-08-default-on-roles so the new work is written in the agreed word. 1.2, the name, ruled the same day: "step" in prose, `--kol-size-*` for the tokens.
**Shape:** W › phase › list.
**Laws carried:** names he states are binding; never touch user-facing copy; nothing removed, the loser goes to `_local/retired/`; a breaking token rename carries a ticket to its consumer.
**How a phase closes:** measurable acceptance line first, gates green.

## The cause

"Rung" came in with plan-2026-12-08-one-build-per-control as the name of the skin's control height per size (`--kol-rung-xs`, `-sm`, `-md`, `-lg`, `packages/theme/kol-base-tokens.css`), then spread into comments, scripts and docs, and into chat for an unrelated thing (which ink role a part wears). One word, two meanings, and not a word he uses.

## What is there today (counted 2026-12-08)

- 171 files in this repo hold the word: 44 in `packages/component/src`, 14 in `packages/theme`, 10 in `scripts`, the rest previews, docs and phase logs.
- The four tokens are read 33 times in the theme. kol-fxr holds the word in 17 files.

## W1 — The word

### 1.1 — The list — ✅ built 2026-12-08
- Counted in the living tree (packages, scripts, showcase, apps, the docs): 62 token uses and 528 of the word, in 145 files. Tokens: the four size tokens (38 uses, with 4 built from a size in `SearchInput.jsx`), `--kol-btn-rung` (7) and `--kol-bind-rung-w`, `-h`, `-dot` (18). The word: 421 in comments and code, 220 in docs, 7 in generated JSON. One public field, kol-search's `rung` on a match reason. Left as history: the six package changelogs' released entries, `docs/operations`, `.kol`.
- Not the word, left alone: `drungi`, `Krung Thep`, `grunge`, `Änderung` and the like, in fixtures and region names.
- Every use sorted into three kinds: the four tokens and their reads, the word in comments and scripts, the word in docs. History (released changelog entries, phase logs, session logs) is listed and left.
- **Acceptance:** one listing with a count per kind, in the plan.

### 1.2 — The name — ✅ ruled 2026-12-08 ("yes update plan with that")
- In prose the word is "step": a step of the size scale, a step of ink, a step of the radius scale.
- The tokens become `--kol-size-xs`, `-sm`, `-md`, `-lg`: the control's size at that step, set by the skin.

## W2 — The rename

### 2.1 — Tokens — ✅ built 2026-12-08
- Built: `--kol-size-xs`, `-sm`, `-md`, `-lg` in both skins' blocks of `kol-base-tokens.css`, each old name beside it as a marked alias with a row on the retirement ledger. `--kol-btn-size` was taken (the button's font size), so the button's own one is `--kol-btn-step`, and the bind dot's three are `--kol-bind-step-*`; no alias, nothing outside the theme read them.
- kol-search's field is `step` (its self-test and the tools app follow), marked BREAKING in its changelog.
- No ticket to kol-fxr: it reads 0 of the four tokens and holds the word 0 times (grep 2026-12-08; the 17 files counted before were other words, "strung" and the like). The aliases and the changelog line cover a consumer that does.
- The four tokens renamed in one pass with their 33 reads, the scripts that resolve them (`measure-skins.mjs`, `generate-lookups.mjs`, `validate-skin-geometry.mjs`) and the size lookup regenerated.
- The old names stay as aliases for one release, on the retirement ledger; a ticket to kol-fxr names the swap.
- **Acceptance:** 0 reads of `--kol-rung-*` outside the alias line; `pnpm measure:skins --all` prints 0; `pnpm lookups` prints "All families agree"; the ticket is filed.

### 2.2 — Comments, scripts and docs — ✅ built 2026-12-08
- One pass (`_local/trash/183-rename-rung/rename.py`): 525 words in 145 files, case kept (`sameStep`, `STEP_CLASSES`). Three scripts that build the token's name from parts were set by hand (`measure-skins.mjs`, `validate-skin-geometry.mjs`, `generate-lookups.mjs`). The usage file and the lookups were regenerated.
- The word replaced by the ruled one in comments, script names and messages, and the living docs (`09-sizes.md` and on). No user-facing copy changes.
- **Acceptance:** `grep -ri rung` over `packages`, `scripts`, `showcase/src` and `docs/documentation` prints 0 outside the alias line; `pnpm validate` holds at its old failures.

### 2.3 — The gate — ✅ built 2026-12-08
- `scripts/validate-step-word.mjs` (`pnpm validate:step-word`, gate `step-word`): clean on 2428 files; its `--self-test` is red on 5 uses of the word and clean on 5 words that only contain it.
- A gate fails on the word in code, comments or living docs, so it cannot come back.
- **Acceptance:** clean on the tree; red on a test comment.

## Not covered

- History: released changelog entries, phase logs and session logs keep the word.
- kol-fxr's own files, which its session renames from the ticket.
