# Plan — Two simple tickets: the type doc and the large Input

**Raised:** 2026-12-12, him, on the six kol-website tickets in `lobby/inbox/`. Points verbatim:
- P1: "which are so basic to fix that it cannot be confused or done wrong?"
- P2 (TypeRolesWhichFollowTheStyle): "t1 docs, is that a whole ticket asking for docs?"
- P3 (SizeNamesAcrossComponents): "this is pretty much solved by use in fxr, so I dont get what exactly needs shrinking? real use of input lives there doesnt it?"
- From the tickets, his words: "why is this mono here? because kolbox doesnt use mono, what is causing the confusion?" (type) and "that size, where does it come from? its different then see all" (size).
**Status:** CLOSED 2026-12-12. kol-theme 0.276.0, kol-component 0.436.0, kol-shell 0.156.0 published; TypeRoles closed, SizeNames part shipped.
**Shape:** W › phase › list.
**Laws carried:** smallest change; a theme is values only (ARCHITECTURE 8); gates run last, on his yes (11); a catalog doc moves with its file; never touch copy; no middot.
**How a phase closes:** measurable acceptance line first, gates green on his yes, then Playwright against his own words.

## What was read (2026-12-12, kol-theme 0.275.0)

- The typography doc (`docs/documentation/01-foundations/03-typography.md`) lists the class sets and never says which follow the Style. Today: the ramp (`kol-sans-*`) is one face in every Style, `kol-helper-*` and `kol-mono-*` are mono in every Style, `kol-ui-*` takes the Style's face.
- The size ladder is one for both Styles since 2026-12-09: `--kol-size-xs/sm/md/lg` is 24, 24, 24, 32 (`packages/theme/kol-base-tokens.css` 275). Its own comment says Input reads it.
- Button reads it at every step. Input reads it at xs and sm; its `lg` reads the fixed `--kol-ctl-lg`, 40 (`packages/theme/kol-components-atoms.css` 2168). So a large Input is 40 beside a large Button at 32, in both Styles.
- kol-fxr has 15 Inputs: 2 `sm`, 2 `md`, 11 with no size, none `lg`. Nothing in this repo's packages asks for a large Input.

## W1 — The type doc says which set follows the Style (P2)

### 1.1 — One column and one sentence — ✅ built 2026-12-12: a measured table in 03-typography (kol-ui-* but rail-title and brand, and kol-hw-*, follow; the rest do not); the lookup's generator carries the line, and the four hardware rows that had been typed into the generated file
- The doc's table of class sets gets a "follows the Style" column, yes or no per set, stating today's behaviour. The lookup (`12-typography-lookup.md`) gets the same line per set.
- One sentence for a consumer: UI text that must work in both Styles uses `kol-ui-*`.
- The ticket's question on a 14 label step is not answered here; the resolution says so.
- Acceptance: each set's row in both docs carries yes or no; a script reading the computed font of one class from each set, on Default and on Kolbox, agrees with every row.

## W2 — A large Input is as tall as a large Button (P3)

### 2.1 — Input `lg` reads the ladder — ✅ built 2026-12-12: Input lg and Button lg 32 in both Styles, xs 24, sm 24, md 32 as before; the only large Inputs are kol-website's foundry forms
- `.kol-input.kol-control-lg` reads `--kol-size-lg` in place of `--kol-ctl-lg`. One line.
- The sizes doc (`09-sizes.md`) and Input's inventory row say 32 for `lg`, in the same change.
- Acceptance: `<Input size="lg">` and `<Button size="lg">` side by side compute the same height, 32, on Default and on Kolbox; Input xs, sm and md compute what they did before.

## W3 — Close

### 3.1 — Publish and the two tickets — ✅ built 2026-12-12: 43 gates clean after the audit doc's headings and nine drop-ready aliases (his "sure"); the publish sat staged a few minutes, then went live
- Gates on his yes, then kol-theme published with a changelog line (BREAKING, look: a large Input is 32, was 40).
- TypeRolesWhichFollowTheStyle closes on W1. SizeNamesAcrossComponents gets a note citing the version and stays open for what is left out below.
- Acceptance: the version is cited in both tickets; TypeRoles is in `lobby/done/`.

## Left out, on purpose

- Input `md` (32, where Button `md` is 24): kol-fxr's 13 Inputs at `md` would move.
- The large Input's 16 type against the Button's 11, and a Button with no size being 24 on a site.
- The other four tickets.
