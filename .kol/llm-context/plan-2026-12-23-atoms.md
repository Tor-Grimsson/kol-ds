# Plan — The atoms of the rebuilt library

**Raised:** 2026-12-23, him, on the old library's review page (`n48kE2bJtrFjl7wxst30xH` `3925:10`), its Atoms rows (`3925:15`). Points verbatim: P1 "listing a bunch of components, atoms row asks about things like pill, avatar, badge, checkbox etc. because atom is next i feel like we should solve this first, I would like a suggestion on each of these?" P2 "for me its not neccessary to import everythign to this file" P3 "close this plan and open a new plan for atoms work"
**Status:** W1 ruled, 2.0 and 3.1 done, 2.1 done but for one row — 2026-12-23. Open before the cut, his: the eight kept atoms that exist twice on the old Atoms page (a newer master and a "Held:" one); `DocsToc`, kept on the page and built from the trashed `DocsTocRow`; the empty `SpecimenFontCard` section (`3856:685`, its master already in `_stash`). Then W4 (his hand) and W5.
**Shape:** W › phase › list.
**Files:** the rebuild `pkH8n7uJB7rIZltD92GtFk`. Old `n48kE2bJtrFjl7wxst30xH`. Util `l0tvnukIzRz2TzVCfmJhav`.
**Laws carried:** the code is the truth (kol-component `src/atoms`, kolbox, dark and light); his yes before any Figma edit; the KOL Figma law; only the 167 variables and the styles in `docs/operations/10-figma/08-variables.md`, no new one without his yes; nothing is deleted from the old file; he publishes; one Figma agent at a time, in the background.
**How a phase closes:** on its measurable acceptance line. One look and one audit when the plan closes.
**Comes from:** `plan-2026-12-23-library-rebuild.md`, split by step. Before it: `plan-2026-12-23-style-pages.md`, closed.

## W1 — The 20 asks on the review page (P1) — ruled 2026-12-23

### 1.1 — Keep or trash, each row
- Ruled by him 2026-12-23 on my list: "I would keep IconLoader since thats what code uses. add that to keep list." The rest stands as listed (my reading: he changed one row and no other). Keep 9, trash 11.
- Keep, a live atom in kol-component: 10 Avatar, 11 Badge, 12 Checkbox, 13 Divider, 14 IconLoader, 15 Kbd, 16 Progress, 18 Switch, 19 Textarea.
- Trash, retired in code: 01 Pill (Badge took its uses).
- Trash, no component by that name in the code: 02 SizeChip, 03 ThemeTile, 04 Delta, 05 ValueField, 06 SectionFooter, 17 DocsTocRow.
- Trash, the brand side (kol-branding's; util holds SpecimenSample and SpecimenRampRow): 07 SpecimenSample, 08 SpecimenFontCard, 09 SpecimenRampRow.
- Trash, a showcase page part: 20 Example.
- **Acceptance:** 20 of 20 rows carry his keep or trash.

## W2 — The old library, cleaned before the cut

### 2.0 — The archive — ✅ done 2026-12-23, by him
- He duplicated the old library.

### 2.1 — The review rows and the trash — built 2026-12-23 (20 of 20 rows ticked; 10 of 11 masters on `_trash` in `_Atoms trashed 2026-12-23` `4027:211192`, each renamed with `_`; Atoms page 68 masters to 58)
- On the review page (`3925:15`) the keep or trash box of each of the 20 rows is ticked as ruled.
- The 11 trashed masters move from the Atoms page to `_trash`. Nothing is deleted, and nothing else on the Atoms page moves.
- **Acceptance:** 20 of 20 rows with exactly one box ticked, 9 keep and 11 trash; 11 masters on `_trash`, 0 of them left on the Atoms page; the count of other masters on the Atoms page unchanged.

## W3 — The pages in the new file

### 3.1 — Library and Atoms — ✅ built 2026-12-23 (10 pages; Library `25:10`, Atoms `25:11`)
- `➤　Library` and `　　↳　Atoms` added above `➤　Styles`, the Atoms page set up as page setup says, empty.
- **Acceptance:** 10 pages, names and order read by script: Cover, divider, Library, Atoms, Styles, Colors, Typography, Effects, divider, `_trash`.

## W4 — The cut, his hand

### 4.1 — Atoms move
- He cuts what is on the old Atoms page, pastes it on the new one and publishes both files (an agent cannot move nodes between files).
- **Acceptance:** 0 masters left on the old Atoms page; an instance of a moved atom in fxr's file (`uaSKxmR49yOgWg9c3fTwpi`) still links, now to the new file.

## W5 — The atoms on the new variables

### 5.1 — Rebind
- Every binding on the pasted atoms goes to the new file's variables and styles. A value with no new variable becomes a plain value on the master, listed for him; tone and icon size become properties.
- **Acceptance:** 0 bindings to a variable or style of the old file; 0 unlinked instances; each master's width and height within 1px of what it was in the old file.

## W6 — The file follows the showcase (his yes 2026-12-23)

Raised by him: "how aligned is or will be is the figma file to the showcase ?" on the Avatar page's `parts:` (Avatar, AvatarGroup, AccountMenu). Ruled: yes to one Figma section per showcase page.

### 6.1 — Sections and pages by the showcase
- The map is `apps/showcase/src/catalog.js` (groups and their pages) and each page's `parts:` in `apps/showcase/src/content/<page>.md`.
- One Figma section per showcase page, named as the page, holding exactly the masters its `parts:` lists. A showcase group is a Figma page: Atoms, Molecules, Organisms, Charts, Files, Workbox, then the `later` groups (Alignment, Bezier, Canvas, Color, Stroke, Functions, Analog, Time, Foundry, Phone).
- A master in the file that no showcase page lists is listed for him, never moved by guess.
- **Acceptance:** by script, every section on a library page has a showcase page of the same name; the masters in it equal that page's `parts:` that exist in the file; 0 masters on a library page outside such a section, bar the ones listed for him.
