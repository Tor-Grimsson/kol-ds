# Plan — The system tracker

**Raised:** 2026-12-13, the user: *"to maintain a log of our progress, not make arbitrary fucking lists that dont tell anyone anything"*. Then: *"what constitutes a component? is an icon a component?"*, *"what about components with no ui, are you counting those?"* and *"how many of those components are grouped? like we did for the last batch?"*
**Status:** BUILT — 2026-12-13. The tracker is live: `docs/documentation/00-overview/08-system-tracker.md`.
**Shape:** W › phase › list.
**Laws carried:** the test in `docs/documentation/00-overview/06-one-system.md` § Test is the one definition of "on the system"; the tracker reads it, never restates it. A law that already has a gate is read from that gate, never checked a second way. Generated files are written by a script and never edited by hand. A new gate joins `pnpm validate`. Editing a file with a catalog doc updates the doc.
**How a phase closes:** measurable acceptance line first, `pnpm validate` green, then the tracker page read against a fresh count.

## The cause

The only record of progress was a hand-picked table of what plans happened to touch (40 names). Nothing says where the rest stand, and the count itself (685) holds aliases, showcase parts, contexts and providers that are not components.

## The review (2026-12-13)

The first draft was checked against the repo. What it got wrong, corrected below:
- It wrote seven new checks. Four of the test's laws already have gates (`validate:skin-geometry`, `validate:colour-roles`, `validate:control-type`, `validate:retirements` with `theme-classes-baseline.json`); a second implementation would disagree with the first.
- It listed seven checks where the test has eight: the corner, height and padding variable was missing.
- It planned to place the 210 Core defaults "from use". The placing script already does that; the 210 are 14 aliases, 68 basic parts put in Core on purpose, 120 no app uses, and 8 others. What is missing is who inside KOL renders them, which the usage index holds (`edges`) and the script never read.
- It found "no UI" by parsing every return. The repo has no parser beyond esbuild; a pattern read plus a hand map does it, with what the pattern cannot decide listed, not guessed.
- Its stale-page gate compared file ages. The repo's pattern is to regenerate and compare (`--check`, as `validate:frontmatter`).

## W1 — What a component is

### 1.1 — Every export has one kind
- `showcase/src/nav/kinds.js` gives each roster export (739 today) one kind: **component** (draws something, its own build), **alias** (an old name: `DEPRECATED` and the ledger), **showcase** (family Showcase), **no UI** (a context, a provider, a gate that renders its children or nothing), **page** (a whole page or app frame made of components).
- Alias and showcase are derived, never typed. No UI is seeded by a pattern read of the source (a `createContext` export; a body whose only JSX is a `.Provider` or `children`) and what the pattern cannot decide is listed for a hand entry. Page is a hand list, seeded from names ending Page, Screen, Layout, Shell, App and Home.
- `validate:roster` gates it: every export has exactly one kind, and no kind names an export that is gone.
- Icons are assets in kol-icons, not exports, so they are not counted; Icon, IconFrame and the other parts that draw them are components.
- **Acceptance:** the five counts add to the roster's total; the gate fails on an export without a kind; the 34 names of the 2026-12-13 no-UI name scan are each no UI or component, with none left undecided.

- BUILT 2026-12-13: `showcase/src/nav/kinds.js`; 640 components, 26 pages, 44 aliases, 19 no UI, 10 showcase = 739; `validate:roster` gates every export to one kind and no dead or double hand entry. Of the 34 names of the scan, 19 are no UI; ModalProvider, MediaLibraryProvider, AppItemMenuProvider, ErrorBoundary, ModuleScope and SignalScope draw, so they are components.

## W2 — The test, read by script

### 2.1 — One row per law, from the gate that owns it
- `scripts/extract-system.mjs` gives each component a result per law of § Test, eight in all. Where a gate exists the script runs it with its JSON output and reads its findings; a law with no gate gets one small check in the script. `validate:colour-roles` has `--json` today; `validate:skin-geometry` and `validate:control-type` gain the same flag, printing the findings they already compute.
  - Kolbox rules set values only: `validate:skin-geometry`.
  - Colour reads the roles: `validate:colour-roles --json`, its unenforced rules included.
  - Text size from the control's step: `validate:control-type`.
  - Class names `kol-*`: the theme-era classes of `theme-classes-baseline.json`, plus any class in `styling.json` not `kol-*`.
  - Face, variant, height, and the corner, height and padding variable: new checks, each a pattern over the component's JSX and its rules (`font-mono` or the mono family typed in place; a branch on `kolbox` or `folio`; a sized control not reading `--kol-size-*`; a fixed corner or padding where a variable exists).
- A finding is tied to a component by its file (`component-sources.json`) or by its class (`styling.json`, 241 components today). A rule no component owns is counted under "shared" and shown, not dropped.
- Each result is pass, fail (with file and line) or "can't tell"; a law that does not apply (height on a part that is not a sized control) is "n/a". Can't tell is never counted as pass.
- A component is **on** when no law fails and none is can't tell, **failing** on any fail, **unknown** otherwise.
- **Acceptance:** for each gated law, the script's fail count equals the gate's own finding count on the same run; the variant check's count equals a fresh grep for a Style's name in component source (36 files on 2026-12-13, fewer now); the 16 Workbox parts and DocumentCapsule come out on or failing only on text size, the gap already noted.

- BUILT 2026-12-13: `scripts/extract-system.mjs`. The three gated laws report 0 findings today (skin-geometry, colour-roles, control-type clean), so their JSON flags were not needed; the script reads their exit and output. Colour gains a JSX side (a value typed in `className` or `style`), which the CSS gate never covered: 11 fail. Face takes the Style's face with the mono as its fallback as on the system, and AsciiCursor is mono by its job. The variant check names 34 files; the grep names 37, the other three are two pages and Folio's Chrome, out of the count. DocumentCapsule fails variant, not text size: it still accepts `variant="kolbox"` as an alias. A part the sources index missed is found by its definition (24 workshop kits).

## W3 — The tracker

### 3.1 — One generated page, kept current
- `pnpm extract:system` writes `docs/documentation/00-overview/08-system-tracker.md`, as `build-unused-page.mjs` writes its page: the totals first (components on, failing, unknown; the other kinds counted beside, out of the total), then the same totals per family, then every component under its family with its state and the laws it fails.
- The page ends with a history table, one row per day the totals moved (date, on, failing, unknown, and the plan that moved them), kept in `scripts/system-history.json` and appended by the script, so progress reads over time and not only as today's state.
- `validate:system` regenerates in memory and fails when the page differs. It joins `validate-all.mjs`. The overview INDEX gets the page's row.
- The page passes the docs gates it falls under (description of 8 words or fewer, headings of 2 words).
- **Acceptance:** every component appears once; the totals and each family's equal the script's; making one part fail a law and regenerating moves its row and both totals and adds a history row; the gate fails on the stale page and passes after `pnpm extract:system`.

- BUILT 2026-12-13: `08-system-tracker.md` written; 502 on, 108 failing, 30 unknown of 640. `validate:system` joins `validate-all` (44 gates); breaking KanbanColumn moved its row and both totals and failed the gate, restoring it passed. History keeps one row per day: a second change the same day replaces that day's row.

### 3.2 — The hand table retired
- The Components section of `06-one-system.md` becomes one line linking the tracker. Its State table keeps the rulings and what shipped; counts of components leave it.
- **Acceptance:** `06-one-system.md` holds no list of component names; the link resolves; `pnpm validate` clean.

- BUILT 2026-12-13: the Components section of `06-one-system.md` is one line linking the tracker; no component names left in it.

### 3.3 — The run logged
- The run gets its entry in `docs/operations/09-phase-log/` with the plan copied to `_files/`, and `06-one-system.md` § Plans gets its row.
- **Acceptance:** the entry is in the phase log's INDEX; `pnpm validate` clean.

## W4 — Families that mean something

### 4.1 — Core is a ruling, not a default
- `place-families.mjs` reads who inside KOL renders a part (the usage index's `edges`) where no app does: one family among its renderers places it there (rule 7), two or more keep Core (rule 6).
- The 68 basic parts (atoms, molecules and utilities of kol-component with one user) get their own rule, 9, "a basic part": Core by decision, no longer under "nothing says".
- What neither an app nor a KOL part renders is not a family question. It is listed for the unused audit (`07-unused-components.md`) and keeps rule 8 until he rules there.
- **Acceptance:** every rule 8 entry is a component nothing renders, by the usage index; the count of rule 8 is the count of that list; `validate:roster` clean; the tracker's per-family totals change only for the parts that moved.

- BUILT 2026-12-13 (4.1): `place-families.mjs` reads the KOL parts that render a part (`via`) and has rule 9; 150 of the 210 moved (105 basic parts to rule 9; 15 to Core, two families render them; 13 to Core, Core parts alone render them; 10 to another family by its one renderer; 7 by the one app family the index now shows). 60 keep rule 8, every one rendered by nothing; they belong to the unused audit. `00-taxonomy.md` § Family updated.

## PARKED
- **Fixing the components that fail:** each family is its own plan, as the Workbox was, taken in the order of the tracker's per-family numbers.
- **Turning the unenforced laws into failing gates:** after a family is clean, its laws are enforced for it. PARKED: needs the numbers first.
