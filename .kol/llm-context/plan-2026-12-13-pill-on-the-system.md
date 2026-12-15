# Plan — Pill on the system

**Raised:** 2026-12-13, him, on kol-website's ticket PillAndTagNotKolbox (`lobby/inbox/`). Points verbatim:
- P1: "you put in a component that's fully rounded and mono. that's not kolbox compliant." (the ticket, 2026-12-12)
- P2: "does is align with our theme system? does it follow unified classes?"
- P3: "and that will fix the issue?"
**Status:** CLOSED 2026-12-13. Built and published (kol-theme 0.277.0, kol-component 0.437.0). The estate step is done: kol-fxr's KolRelease0437Breaking names its changes, and kol-website's tickets closed with the version.
**Shape:** W › phase › list.
**Laws carried:** one set of components, a Style is values only (`docs/documentation/00-overview/06-one-system.md`, rules 1 to 9); a chip's corner is 6 in both Styles (rule 9); never touch copy, so a label keeps the case it was typed in; nothing deleted, out goes to `_local/retired/`; a catalog doc moves with its file; another repo changes only by ticket; gates and publish only on his word.
**How a phase closes:** measurable acceptance line first, gates green on his word, then Playwright against his own words.

## What was read (2026-12-13)

- Pill fails the test in 06-one-system on four lines: bare classes (`pill-subtle`, `pill-outline`, `pill-inverse`, `pill-sm/md/lg`), colour typed in the rule, corner fixed fully round, height from padding. No Style can reach any of it.
- Tag passes it: `kol-tag`, every value a variable, and Kolbox already sets them (Inter, the UI text, 24 high, the field fill, no uppercase). Tag with no click handler draws a `<span>`, a static label, with the same three looks Pill has (primary, secondary, inverse) and the same sizes.
- Two things Tag does that a Pill must not: on Default it uppercases its label (`--kol-tag-case`), and its fill changes on hover even when it is a `<span>`.
- Under Kolbox Tag is one height, 24, at every size (a named exception, plan-2026-12-08-one-build-per-control 4.5). A Pill takes that too: `size` does nothing on Kolbox.
- Uses: 12 in kol-website, 7 in KOL's packages, 5 in the showcase, 0 in kol-fxr. Nobody outside `Pill.jsx` writes a `pill-*` class.

## W1 — Pill draws through Tag (P1, P2, P3)

### 1.1 — One build — ✅ 2026-12-13: the showcase's Pill renders `span.kol-tag kol-tag--primary kol-tag--sm`, no `pill-*` on the page
- `Pill` keeps its name and props (`variant`, `size`, `className`, the two old alias names) and returns `<Tag hash={false}>` with the matching look.
- Acceptance: a `<Pill>` renders one `span.kol-tag` and no `pill-*` class, at every variant and size.

### 1.2 — A static chip stays still and keeps its case — ✅ 2026-12-13: Pill `none` in both Styles, plain Tag `uppercase` on Default; static background unchanged on hover, a clickable Tag's changes
- Tag's hover fill applies only when the Tag is clickable; a `<span>` Tag does not change under the pointer.
- A Pill's label is drawn as typed in both Styles; Tag's own uppercase on Default is untouched for Tags.
- Acceptance: on Default, `<Pill>More</Pill>` computes `text-transform: none`; its background is the same before and during hover; a clickable Tag's still changes; a plain Tag on Default still computes `uppercase`.

### 1.3 — It follows the Style — ✅ 2026-12-13: Default JetBrains Mono, radius 6, 16/22/28; Kolbox Inter, radius 6, 24, white 6%; `bg-surface-primary` holds in both
- No new Kolbox rule: the values come from the ones Kolbox already sets on Tag.
- Acceptance, measured on the showcase's Pill page: Default computes JetBrains Mono, radius 6, the three sizes at their own heights; Kolbox computes Inter, radius 6, 24 high, the field fill. The foundry card's `<Pill size="lg" className="bg-surface-primary">More</Pill>` still takes its own background from `className`.

### 1.4 — The old build leaves — ✅ 2026-12-13: `_local/retired/202-pill-own-build/`, 0 `pill-*` uses left
- The `pill-*` rules go from `kol-components-molecules.css` to `_local/retired/`, with a row in its index.
- Acceptance: no `pill-` class in `packages/` or `showcase/src`; the retired folder holds the rules.

### 1.5 — The books — ✅ 2026-12-13: inventory row, showcase page, 06-one-system
- Pill's inventory row, its showcase page and 06-one-system's State table (the Pill row moves from open to built).
- Acceptance: the inventory row says Pill is a static Tag; the State table carries the date.

## W2 — Close — ✅ done 2026-12-13

### 2.1 — The estate
- A note to kol-website on the ticket: Pills are no longer fully round on Default (corner 6), and its 12 uses are named so it can look at each.
- The ticket closes with the published version.
- Acceptance: the note lists the 12 files; the ticket cites the version.

## Left out, on purpose

- Tag's own uppercase on Default, where the type roles set case by class (06-one-system, State: open, not ruled).
- Tag's one height on Kolbox against four on Default (the named exception 4.5).
