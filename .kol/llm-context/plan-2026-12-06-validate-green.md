# Plan — pnpm validate goes green

**Raised:** 2026-12-06, him: "ok lets write a plan for pnpm validate (23 of 40 gates failing), grouped by cause." Agreed the night before as the only thing left after the brand move.
**Status:** BUILT and published 2026-12-06 on his go ("yes go, do the plan, entire plan"): all 40 gates clean, build green; kol-theme 0.258.0, kol-icons 0.82.0, kol-component 0.412.0, kol-framework 0.79.0, kol-shell 0.143.0, kol-dashboards 0.19.1. The three TALK items were decided as proposed, except 4.4: three radius steps were added instead of moving corners to the nearest step. Phase log: `docs/operations/09-phase-log/2026-12-06-validate-green.md`.
**Shape:** W › phase › list.
**Laws carried:** no gate is weakened to pass, except the two changes named in 1.3 and 3.3; nothing is deleted, what leaves the tree goes to `_local/retired/NNN-<what>/` with an INDEX row; a dropped export is BREAKING in its changelog; a renamed H2 keeps every link to it working; no middots.
**How a phase closes:** measurable acceptance line first, gates green, then Playwright against his own words; motion on a recording.

## Measured, 2026-12-06

- `pnpm validate`: 23 of 40 gates failing, 491 violations. Full output: `_local/trash/153-validate-plan/validate.txt`.
- By cause: component header comments 221, vault docs 136, code that landed without its gate 81, aliases past their date 42, showcase coverage 11.
- `pnpm build` is green and does not run validate, so a gate that goes red is seen by nobody until someone runs it by hand.
- 17 gates are clean and stay clean: every phase ends with the whole run, not its own gate alone.

## W1 — Component header comments carry history (221)

### 1.1 — The first sentence is the description

- Cause: `extract-descriptions` takes the first sentence of a component's header comment as its description, and 118 components open with ticket names, dates and plan references ("THE tooltip (plan-2026-11-29-one-set-fold 1.1): …").
- Each of the 118 headers gets a first sentence of at most 8 words that says what the part is; the history stays in the comment, from the second sentence on.
- Comment text only. No prop, class or markup changes, and no package is published for it: the change rides the next publish.
- Acceptance: `pnpm validate:metadata` reports 0 lines containing "its header comment's first sentence" (215 today).

### 1.2 — The docs pages follow their header

- Cause: five component MDX descriptions were written by hand and differ from the header (ButtonGrip, ProsePreview, SegmentedToggle, SliderStops, Tooltip); SegmentedToggle's frontmatter is also out of contract.
- After 1.1 the five MDX descriptions are set to the new header sentence and the frontmatter sync is run.
- Acceptance: `pnpm validate:drift` 0 (5 today) and `pnpm validate:frontmatter` 0 files out of contract (1 today).

## W2 — Vault docs written past the doc gates (136)

### 2.1 — Titles, descriptions, headings, tags and fences

- Cause: the docs written since mid November (type ramp, type sets, kolbox system, rails, the Figma docs, the phase logs, the retirement ledger, the archive) were never run against the doc gates.
- Headings: 67 H2s become rail rows of at most two words with no clause; the sentence that was in the heading moves to the line under it.
- Before an H2 is renamed, every link to its anchor is found and repointed in the same edit.
- Metadata: 52 vault docs and 3 showcase files get a description of at most 8 words that is a summary, not a list; two titles get sentence case; three phase-log titles are cut to fit their rail row.
- Tags: six docs get a second tag from the taxonomy; the three lookup docs lose `audience/consumer` for a tag that says what they are about; `showcase/src/homes/kol-icon-set-editor.md` gets its second tag.
- Fences: three fences get a language (`text` where it is not code).
- Acceptance: `validate:headings` 0 (67), `validate:metadata` 0 (55 after W1), `validate:tags` 0 (10), `validate:fences` 0 (3), and `validate:vault-links` still clean.

### 2.2 — The archive chapter has two pages

- Cause: the chapters gate wants three pages beside INDEX, and `docs/operations/12-archive` is a ledger that gains one page per archive: it has had one archive.
- The gate takes a named exemption for a ledger chapter (a folder whose pages are one record per event), with the reason in the script. This is one of the two gate changes this plan makes.
- Acceptance: `validate:chapters` 0 (1), and the exemption matches `12-archive` alone.

## W3 — Aliases past their date (42)

### 3.1 — Nineteen aliases nobody imports

- Cause: the ledger gave each alias a window, the window closed, and the drop was never done. No repo in the estate imports any of the 19.
- Dropped from kol-component (AudioPlayer, AudioPreview, AudioSheet, HlsVideo, Logomark, MobileTabBar, PAGE_HEADER_ROLES, PanViewport, RotaryDial, VideoSheet), kol-framework (AppShell, BrandHero), kol-shell (PhoneNav, PHONE_NAV_VARIANTS, TransportPill), kol-icons (the three `KOL_ICON_SET_V1*` names) and kol-theme (`kol-dd-menu`).
- Each export is removed, files that held only an alias go to `_local/retired/`, the changelog entry is BREAKING, and the ledger row is deleted.
- One publish round for the five packages, after `pnpm build` is green.
- Dropping AppShell, PhoneNav, TransportPill and MobileTabBar also clears five of the eleven R4 lines.
- Acceptance: `validate:retirements` prints 0 R3 lines (19), and no remaining ledger row reads "imports: nobody".

### 3.2 — The ledger and the barrels disagree

- Cause: the tab bar constants and `TabsRow` became aliases without a ledger row (10), and two rows (`GeneratorRail`, `RailHeader`) name something the barrels no longer ship.
- The ten get rows in `docs/operations/01-release/04-retirements.md` with their replacement and date; the two dead rows are removed from the table.
- Acceptance: `validate:retirements` prints 0 R1 lines (12).

### 3.3 — Six aliases that gained behaviour in October — TALK

- Cause: PageHeader, SideNav, TabChips, ShellDrawer, Fader and Knob each got a feature while already an alias. The gate reads the changelog, so the line stays red until the alias drops, and all six are still imported.
- My proposal: each ledger row records the incident (version and date) as known, and the gate skips an incident the ledger names. A new one still fails. This is the second gate change.
- The other way is to wait for the six to drop, which leaves the gate red for months.
- Acceptance: `validate:retirements` 0 (42 today), with six recorded incidents in the ledger.

## W4 — Code that landed without its gate (81)

### 4.1 — ColumnBrowser's docstring sits on a helper

- Cause: `ResizeHandle` is declared between ColumnBrowser's docstring and ColumnBrowser, so the gate reads 30 documented props against the helper's signature.
- The helper moves below (or above the docstring); nothing else changes.
- Acceptance: `validate:props` prints 0 P1 lines (30).

### 4.2 — Leftovers of the one-set fold

- Cause: the fold removed the `variant="kolbox"` branches and left the prop behind in Menu, TabsDocument and FindBar, and left `KolboxShell` exported with nothing mounting it.
- The three dead `variant` props go from the signatures. `KolboxShell` is read first: mounted on a showcase page if kolbox apps use it, retired if not.
- Acceptance: `validate:props` 0 (33 with 4.1), `validate:views` 0 (1).

### 4.3 — The site rail was carried verbatim

- Cause: `NavRailSite` was moved class for class from kol-framework's SideNav (2026-10-22) and never put on KOL parts: seven native `title` tooltips and an icon inked by its parent. `SiteLayout`, `CategoryPage`, `VariantsControl`, `AppItemMenuProvider` and one `kol-framework.css` rule have the same two faults.
- Native `title` becomes `Tooltip`; the icon-only Button in SiteLayout gets one; ink moves onto the icon as `text-oq-*`.
- Acceptance: `validate:native-title` 0 (10), `validate:icon-ink` 0 (3), and Playwright hovers each of the ten and reads the KOL tooltip.

### 4.4 — Radius and shadow written as raw values

- Cause: 12 arbitrary radii and one arbitrary shadow written inline instead of through a chrome class on `--kol-radius-*` and `--kol-shadow-*`.
- The six at 4 px take the token of that value. ModalShell's `rounded-[var(--kol-radius-4)]` variant becomes a class the theme has.
- TALK for the values with no token: 1, 2, 3, 14 and 20 px (Modal, Figure, CodeBlock, ReadingNotes, ModalShell) and LinkPreview's shadow. My proposal: nearest token, shown to him before and after.
- Acceptance: `validate:chrome` 0 (13).

### 4.5 — Press rules without the dropdown exclusion

- Cause: six pressed and active rules for float and field buttons were written without `:not(.kol-dd-trigger)`, so an open dropdown's trigger takes the press look.
- The six selectors get the exclusion. Four of them are two rules that exist in both `kol-animation.css` and `kol-components-atoms.css`; the phase reads which copy is live and retires the other.
- Acceptance: `validate:dd-trigger` 0 (6), and Playwright opens a float dropdown and a field dropdown and measures the trigger's background equal to its resting value.

### 4.6 — Three atoms the taxonomy gate says do not paint

- Cause: not read yet. `Delta`, `Kbd` and `XYPad` are flagged as rendering no visible mark, and all three visibly draw, so either the gate's test misses how they paint or they belong elsewhere.
- The phase starts by reading the gate's test against the three files, and names the cause in this plan before anything moves.
- Acceptance: `validate:taxonomy` 0 (3).

### 4.7 — Single faults, one line each

- Cause: one-off edits that never met their gate; none shares a cause with another.
- `tone="inverted"` on four Buttons (VariantsControl, metric DemoSeven, open-questions 2026-11-04, the ModalShell preview): dropped, or allowlisted with a reason where the inverted fill is the point.
- `kol-helper-12` on a Button in dashboards `Card.jsx`; two sentences wearing `kol-helper-*` (CommandOverlay, the TopStats preview); `var(--kol-fg-08)` in Foundations.jsx; two hardcoded max-widths (open-questions 2026-10-27, SiteLayout's 767).
- `ShellLayout` drops a search result's `action`; `shell-nav.js` names the icon `paint-drop`, which is in no set.
- Acceptance: `validate:variants` 0 (4), `validate:control-type` 0 (1), `validate:helper-text` 0 (2), `validate:consumption` 0 (1), `validate:width` 0 (2), `validate:reachable` 0 (3).

## W5 — Showcase coverage (11)

### 5.1 — Parts with no preview and one page under no frame

- Cause: nine exports were added or moved without a preview file or a written reason, and `SpecimenSheet` became a showcase page without a frame in `placements.js`.
- InTooltip, MenuFloat, MenuFloatRows, MenuList, PanelShell, IndexCard and FloatActionMenu get a preview; SiteLayout and WebsiteLayout are frames shown in `apps/layouts` and get a `NO_PREVIEW` reason saying so.
- `SpecimenSheet` is placed under its frame, or given a `NOT_A_PAGE` reason if it is a part.
- Acceptance: `validate:preview-files` 0 (9), `validate:placements` 0 (1), and Playwright opens each new preview with no console error.

## W6 — Nothing shows a red gate when work lands — TALK

### 6.1 — Where validate runs

- Cause of the whole count: gates were written, then work closed on `pnpm build` alone. 491 violations built up over about four months without one failed run.
- My proposal: once the count is 0, `pnpm validate` runs before a package is published and a red run stops the publish. It stays out of `pnpm build`, so a deploy never breaks on a doc heading.
- Acceptance: a deliberately broken heading stops a publish dry run with exit 1, and `pnpm build` still passes with it.

## Close

- `pnpm validate` prints "0 of 40 gates failing" and `pnpm build` is green.
- Order: W1, W2, W3.1 and 3.2, W4, W5, with 3.3, the five radii in 4.4 and W6 waiting on his word.
- Phase log: `docs/operations/09-phase-log/2026-12-06-validate-green.md`, written as each W closes.
