# Plan — close the three open tickets

**Raised:** 2026-12-19, chat after tighten-packages closed. Points verbatim: "we dont want these tickets open, close them if you can"; "didnt we take that?"; "plan this fucking mess, this is not acceptible! this shoudl already be done".
**Status:** ✅ DONE 2026-12-19. W1, W2 and W3 built, published and checked; all three tickets closed; both lockfiles current.
**Shape:** W › phase › list.
**Laws carried:** never delete, retire to `_local/retired/NNN-<what>/` with an INDEX row (kol-branding next free: 054); a package version bump lands in the same edit as its change; a ticket closes with a resolution and its receipt returned the same turn; no git.
**How a phase closes:** on its measurable acceptance line. The look and the gates happen once, when the plan closes, by the size in CLAUDE.md § Checks.

## W1 — kol-branding on the 2026-12-17 release (`KolRelease1217-branding`)

### 1.1 — The old Button and size words — ✅ built 2026-12-19 (20 tone, 51 sm)
- The packages are bumped already (2026-12-19). What is left is what the ticket's done-when names: the code still uses the old words.
- `tone` on Button moves to `variant` across 9 files (22 places), by kol-component's own map (`primary` to `secondary`, `inverted` to `primary`, the rest keep their word).
- `size="sm"` in 61 files is read per call: a 24 control becomes `size="xs"`, and a non-Button `sm` that still means its own size stays.
- Acceptance: `<Button` or `<IconButton` with `tone=` in kol-branding outside `node_modules` and `_local`: 0.

### 1.2 — IconToggle and ViewToggle go — ✅ built 2026-12-19 (SegmentedToggle too)
- `apps/brand/src/deck/DeckEditor.jsx`, `apps/brand/src/deck/SlideInspector.jsx`, `apps/lab/src/IconBrowser.jsx` and `packages/kol-styleguide/src/Brand.jsx` move to Toggle and ToggleGroup.
- kol-styleguide gets a version bump in the same edit and publishes at the end.
- Acceptance: imports of `IconToggle` or `ViewToggle` in kol-branding outside `node_modules` and `_local`: 0.

### 1.3 — The look and the console — ✅ 2026-12-19: 16 pages in light and dark, 0 KOL warnings, 4 builds exit 0; ticket closed
- The brand, lab, site and workspace apps are each opened once in light and dark, and their console is read.
- Acceptance: KOL dev warnings in those four apps' consoles: 0; every app build exits 0. Then `KolRelease1217-branding` closes with its receipt returned here.

## W2 — Resume applications and the PDF live in Folio (`FolioResumeApplications` here, `ResumeApplicationsAndPdf` in kol-branding)

His ruling 2026-12-19: "should it not live with folio? and ship with folio?" Built in kol-folio and shipped with it, copied from record (`kol-website/apps/record/src/resume/`), not redesigned. kol-resume gets no release beyond 2.1's props.

### 2.1 — The kit takes its options as props (kol-resume) — ✅ built 2026-12-19, kol-resume 0.3.0
- `KitPreview` and the letter read `pages`, `role` and `company` from props first, the address second, as record's `Kit.jsx` does.
- Acceptance: a `KitPreview` handed `role` and `company` draws them with no query in the address: yes.

### 2.2 — The sheet, the PDF and the check (kol-folio) — ✅ built 2026-12-19: sheets ready in 1.1 to 1.8 s, EN and IS, 0 faults
- `Sheet.jsx`, `pdf.js`, `check.js` and `PdfButton.jsx` come into kol-folio; the printing itself goes through the host's client, as Folio's writes do, and a host that cannot print shows no button.
- The check's faults show under the toolbar and stop the PDF; record's fixes ride along (the kit's `@page` margin, each continuous sheet sized, pictures at 1400 pixels).
- Acceptance: on Folio's demo, a PDF in English and Icelandic, A4, under 10 seconds from the click, text selectable; each of the check's faults stops it and is named.

### 2.3 — Applications under Resume (kol-folio) — ✅ built 2026-12-19: made, listed, reopened, printed
- `Applications.jsx` comes in: the list, a new one, and one open as its finished kit; writes go through the client; a host that cannot write sees only the kit and the PDF button.
- It uses part 4's place `children` (built 2026-12-17), at `/resume/applications`.
- Acceptance: on Folio's demo, an application made, listed, reopened as its kit and printed: yes.

### 2.4 — The tickets close — ✅ 2026-12-19; record's step rides on kol-website's two receipts as their remainder, not a new ticket
- `FolioResumeApplications` closes here; `ResumeApplicationsAndPdf` closes in kol-branding as "built in kol-folio", both receipts to kol-website.
- One ticket to kol-website: record drops `src/resume/` and its Applications entry and uses Folio's after a bump.
- Acceptance: those two tickets closed and the record ticket filed: yes.

## W3 — Publish (his /upig)

### 3.1 — kol-styleguide, then the lockfiles — ✅ done 2026-12-19; frozen install exits 0 in kol-branding and here
- kol-styleguide from 1.2 and kol-resume from 2.1 publish first, then kol-folio from 2.2 and 2.3.
- Acceptance: the versions on npm; `pnpm install --frozen-lockfile` exits 0 in kol-branding; open tickets across the three ledgers named in this plan: 0.

## Not in this plan
- kol-growth, parked in `plan-2026-12-19-kol-growth.md`.
