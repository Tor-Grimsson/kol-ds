# Plan: KOL's tables, to the references

**Raised:** 2026-12-29, his look at vcap's tables and the showcase's props table. Points verbatim: "really we didnt trim padding on simple? this has always been the reference since day one" (MiniMax's API page), "read also shadcn, which has also been a reference, and look, trimmed", "then they make a footer", "hover row", "then they have data table, which seems to be closed in a container and has other stuff", "both are in the figma ref probably I sent", "so lets stop having bad tables. here we dont even respect line heights", "research and plan".
**Status:** built and published 2026-12-29 (kol-theme 0.316.0, kol-component 0.476.0). Open: nothing in the loop. Choices made while building are under "Choices made".
**Shape:** W › phase › list.
**Laws carried:** one table, one set of cell rules; no second table part beside `Table` for the same job. A change of look is named CHANGE OF LOOK in the changelog. Version, changelog and the shipped-packages row go with the package change. Nothing is deleted. Tailwind first; cell rules live in kol-theme where they are now.
**How a phase closes:** on its measurable acceptance line, read from the showcase's Table page. One browser look when W4 closes, in dark, beside shadcn's page, with one picture for him in `_local/screenshots/`. The repo's full validate runs once, before the publish.

## What the research found

| | KOL `Table` before | shadcn `table.tsx` | MiniMax's page | `ref-des-tols` (Table `25:58178`, Data Table `25:73563`) |
|---|---|---|---|---|
| Cell padding | 12 by 16, every cell, every look | 8 all round; head 40 high | none at the outer edges | head 8 at the sides, body 8 all round; head 40, body row 37 with its rule |
| Text at the left edge | 16 in from the rule's end | 8 in | on the rule's end | 8 in |
| Row hover | none | a fill at half strength | none | `#262626`, full strength |
| Selected row | none | a fill | none | not drawn |
| Footer | a line over it, bold, no fill | a line over it, bold, a fill at half strength | none | `#262626`, full strength, 14/500 |
| Caption | for screen readers only | shown under the table, quiet, 16 below | none | 14/400 `#a3a3a3`, centred, 16 below |
| Rows | top aligned, 13 text, line height 1.5 | middle aligned, 14 text | middle aligned | middle, 14 text on a line of 20 |
| Code in a cell | a chip taller than the line, so wrapped lines sit unevenly | none shown | a chip inside the line | none shown |
| Sort in the header | yes, `sortable` | in the data table only | none | in the data table; box 1 line, corner 8, 16 to the rows over and under |

- shadcn's data table is not a second table. It is the same table inside a box (`overflow-hidden rounded-md border`), a row above it (a filter field at the left, a Columns menu at the right) and a row below it (the count of picked rows at the left, Previous and Next at the right). It adds a checkbox column, a sort button in a header and a three-dot menu at the end of a row.
- KOL already has the pieces: `Table` (sort, footer, `onOpen`), `Pagination`, `Checkbox`, `SearchInput`, `MenuDropdown`. `CollectionTable` is a record editor built on `Table` and stays as it is.
- `Table` is used with `simple` 30 times over four repos (18 here, 9 in kol-branding, 2 in kol-mirror, 1 in kol-website) and with the default look in the rest. `list`, `catalog` and `files` are other drawings and are not in this plan.
- A table written in markdown is already this `Table` in `simple` (`MarkdownTable` in kol-framework), so every docs page follows W1 and W2 with no work of its own.
- The Figma reference is his file `ref-des-tols` (`NzEN7gwu5UyjipXiItWzXs`), named in `docs/documentation/06-research/14-reference-file.md`. Its shadcn page is node `24:44714`; Table and Data Table are in it. Phase 0.1 reads them.

## W0: The references

### 0.1 The Figma reference

- Read shadcn's Table and Data Table frames in `ref-des-tols`, under node `24:44714`: cell padding, head and row heights, text sizes, the hover, picked and footer fills, the box, the two rows round the data table.
- Where the file and shadcn's source differ, the file wins, and the number in W1 to W3 is corrected before that phase is built.
- The two frames are added to `14-reference-file.md` with their node ids.
- **Closes when:** both frames are listed in `14-reference-file.md` with node ids, and the table under "What the research found" has a column of the file's numbers.

## W1: The cell

One cause for the padding, the line heights and the chips: every cell carries one fixed box, and nothing in it knows the line.

### 1.1 The outer edges of `simple`

- In `simple` the first column has no padding at its left and the last none at its right. Text starts and ends on the ends of the rules, as on MiniMax's page.
- The default look keeps its padding, since it has a line round it.
- CHANGE OF LOOK for the 30 `simple` tables.
- **Closes when:** in a `simple` table the left of the first cell's text and the left end of the row's rule are the same x, and the same at the right for a right-aligned last column.

### 1.2 Padding between cells

- Cells are 8 top and bottom and 8 at each side between columns, as shadcn's; the head is 40 high. `compact` stays the smaller step.
- CHANGE OF LOOK for every `default` and `simple` table.
- **Closes when:** the head measures 40 and a one-line row measures 8, its line, 8 and its rule (the file: 37 on a line of 20, not 40).

### 1.3 The line

- A cell's text keeps one line height whatever is in it. A code chip in a cell is no taller than the line, so a wrapped cell's lines are evenly spaced.
- Text stands in the middle of its row, as the file draws it.
- **Closes when:** in the showcase's props table, wrapped lines in a cell with chips are apart by the cell's line height, to the pixel, and a chip is no taller than the line.

### 1.4 A column at the right

- A column takes `align: 'right'` for its head and its cells, for amounts.
- **Closes when:** the Amount column of the showcase's example has its head and every cell ending on the same x.

## W2: The row

### 2.1 Hover

- A row lights under the pointer with the theme's hover fill. In `simple` the fill reaches 8 past the text at each side, so the text does not sit on the fill's edge.
- **Closes when:** a hovered row's background is the hover fill and a row at rest has none, in both looks.

### 2.2 Picked

- A row takes a picked state (`selected: (row) => boolean`) with the theme's selected fill, and `aria-selected`.
- **Closes when:** a picked row measures the selected fill and reads `aria-selected="true"`.

### 2.3 The footer and the caption

- The footer row gets the fill shadcn gives it, under its line. CHANGE OF LOOK for tables with a footer.
- `caption` can be shown under the table, quiet and centred, 16 below, with `captionSide="bottom"`. Left out, it stays for screen readers only, as now.
- **Closes when:** the footer row measures a fill, and a shown caption sits 16 under the last row.

## W3: The data table

### 3.1 `Table` in a box, with a row above and a row below

- `Table` takes two slots, `toolbar` and `foot`. With either, it draws shadcn's shape: the row above, the table in its box, the row below.
- No new part and no new package: the rows hold KOL's own `SearchInput`, `MenuDropdown`, `Button` and `Pagination`.
- **Closes when:** the showcase's data table example has the three stacked regions and its box has the line and the corner of the default look.

### 3.2 Picking rows

- `selection` and `onSelection` add a checkbox column at the left: one in the head for all rows on the page, one a row. The count ("0 of 5 rows picked") is given to `foot` by the page.
- **Closes when:** a press on the head's checkbox picks every row shown, and the count in the example follows.

### 3.3 A menu at the end of a row

- A column of `type: 'actions'` draws a three-dot button that opens a `MenuDropdown` with the items the page gives for that row.
- **Closes when:** a press on the button opens a menu, a second press closes it, and the button shows no fill of its own while the menu is open.

### 3.4 Hiding columns and filtering

- `hidden` (a list of accessors) leaves columns out; the Columns menu in the example sets it. Filtering stays the page's: it gives `rows` already filtered.
- **Closes when:** unticking a column in the example's menu takes it out of the table and ticking brings it back.

## W4: Every table follows

### 4.1 The showcase

- The Table page shows, in order: the plain table, the footer, a hovered and a picked row, the caption, a right-aligned column, and the data table. Its props table is itself the proof of 1.3.
- `docs/documentation` gets the table's page updated in the same change.
- **Closes when:** each of the six examples is on the page with its Usage code.

### 4.2 vcap

- vcap's four tables drop the settings I added (the fixed name width and the no-wrap columns) and take the table as it then is.
- The api section becomes a `Table`: the call, what it returns, notes. Its words are the page's own.
- **Closes when:** no `Table` in `apps/vcap` carries a `style` on a column, and the api section is a `Table` of 6 rows.

### 4.3 The other repos

- After the publish, kol-branding, kol-mirror and kol-website are opened on a page with a `simple` table each and looked at once.
- **Closes when:** one picture a repo is in `_local/tmp/` and none shows text cut or a column collapsed.

## W5: Out

### 5.1 The publish

- kol-component and kol-theme, one version each, the changes of look named. On his yes, with the repo's full validate run once before it.
- **Closes when:** npm lists both versions and the four repos have them.

## Choices made

- The file won over shadcn's source where they differ: a body row is 37 with its rule, not 40; hover and footer fills are at full strength; text is in the middle of a row. KOL's numbers: head 40, cells 8 round, a row of 8 + the line + 8 + the rule (33 at `sm`, 35 at `md`).
- `simple` follows MiniMax at its outer edges, as his words: text on the rules' ends. A row's fill reaches 8 past the text, drawn by the first and last cells; the wrapper takes 8 of padding and gives 8 back as margin, so nothing moves.
- The lines between columns and the head's fill are gone from the `default` look, as neither reference has them. `default` is now the box (1 line, corner 8), `simple` the same table without it.
- Hover and footer take `--kol-ui-field`, a picked row `--kol-ui-field-strong`. The file draws no picked row, so that one is KOL's.
- `compact` is a head of 32 and cells of 4 by 8.
- The data table is `Table` with `toolbar` and `foot`: three stacked rows 16 apart, the table in the `default` box. The row menu is `Menu` with `MenuTrigger`, the checkbox is `Checkbox`. The showcase's example was already hand built from the same parts and is now on the props.
- The six examples: plain, a footer, a picked row, a caption, a column at the right, the data table.
- vcap's api table has two columns, the call and its notes. "What it returns" would have been my words, and the notes already say it.
- The three pictures are in `_local/tmp/598-tables-other-repos/`: kol-branding's lab (`/lab/n1-names`), kol-website's metric dashboard, kol-mirror's Workbench rail. The website's `web` app draws no table on any workshop page, so metric stands for that repo. The versions went into six repos, kol-fxr, kol-chess and kol-monitor included.
- kol-terminal 0.11.1 (the border lights on Tab only) is not in this publish: he questioned it and has not looked since.
- The full validate ran once before the publish. The table's gates are clean. Six gates fail on things that were there before: em dashes in vcap's copy and the extension's comments, vcap's built options page read by the mobile-size gate, kol-shell's three old names mounted nowhere, and nine long first sentences in kol-shell's header comments.

## The loop

In this order. A line is ticked when its "Closes when" is true. A line that cannot close is noted here with what stopped it, and the loop goes on to the next.

- [x] 0.1 The Figma reference
- [x] 1.1 The outer edges of `simple`
- [x] 1.2 Padding between cells
- [x] 1.3 The line
- [x] 1.4 A column at the right
- [x] 2.1 Hover
- [x] 2.2 Picked
- [x] 2.3 The footer and the caption
- [x] 3.1 `Table` in a box, with a row above and a row below
- [x] 3.2 Picking rows
- [x] 3.3 A menu at the end of a row
- [x] 3.4 Hiding columns and filtering
- [x] 4.1 The showcase
- [x] 4.2 vcap, with its api section as a table
- [x] 5.1 The publish
- [x] 4.3 The other repos

What the loop owes Figma goes into `figma-owed.md` as it is made, and is built by `plan-2026-12-29-figma-owed.md`, W5.

## Not in this plan

- The `list`, `catalog` and `files` looks, `FileTable`, `PatchTable` and `CollectionTable`.
- TanStack Table. KOL's table sorts already and the page owns its data.
