# Plan: Games as cards, the Icons page with rails, no em dashes, and three parts from his phone pictures

**Raised:** 2026-12-27, the user, after the chess plan closed. Points verbatim:
- P1 "all the em dashes, I dont like them any more then i like the middot. lets not use those either."
- P2 "the pieces scale weirdly? vs [the references] where you clearly see the board and pieces normally."
- P3 "this is also a pretty nice games view much better then ours, ours is more like database, which is funny because we already have a database view."
- P4 "Icons page is pretty bare? why would we not use any index on left? and nothing on right? how do you even toggle keylines? and why is there a android color icon there?"
- P5 "IMG_3341 is how tabbed rows fade on right when there is more then view can hold"
- P6 "IMG_3342 is stats scope"
- P7 "the other are views, statistics 3338-33340"
- P8 "IMG_3344 is a better version of our button group I think? I want us to take a look at this and see if ours should hold a variants like this?"

**Status:** BUILT, 2026-12-27: W1 to W6 read true. Full `pnpm validate` 58 of 59 (open: `figma-sync`, `ChessResultMark` has no verdict, his file); `validate:render chess showcase` clean, 232 page views; `no-em-dashes` 0 over the whole repo (25,991 lines in 1,954 files before). Not published. Phone card ruled smaller than planned (board 112, three to a screen); the six Games filters fold into one Filter button.
**Shape:** W › phase › list. This file uses no em dash, by P1.
**References:** `~/Downloads/25desmobile/chess27/` (IMG_3338 to 3344), and the session's pictures 108 to 112 under `/private/tmp/claude-501/-Users-kolkrabbi-dev-projects-kol-ds-ui/36575baf-ba27-4219-87ca-d5122043b440/images/`. The builder opens each one before building its phase.
**Laws carried:** use what KOL ships before writing anything new; a part's look lives in kol-component and kol-theme, never in the app; Tailwind first; nothing is deleted, it moves to `_local/retired/NNN-<what>/`; a doc with a catalog entry is updated in the same change; RAIL and KOL as words.
**How a phase closes:** on its measurable acceptance line. Named gates once per W. One browser look when the plan closes (the changed screens, dark and light, 1440 and 390), then `pnpm validate:render chess showcase` once. Nothing is published; the release is his word and is outside this plan.

## Measured before planning

- Em dashes on 2026-12-27, files that hold one: 687 `.jsx`, 147 `.js`, 95 `.mjs`, 1008 `.md`, 2 `.css` under `packages`, `apps`, `docs`, `scripts` and `showcase/src`. The chess Docs pages hold 37, of which 9 are headings.
- The middot check (`scripts/validate-no-middots.mjs`) reads only `showcase/src/specimen` and skips comments.
- `packages/chess/src/apparatus/ChessHoverBoard.jsx` line 40 passes `detail="low"`, the plain shapes meant for squares under 32. His references draw the normal pieces at that size.
- `apps/chess/src/screens/Games.jsx` (133 lines) draws rows through `GameRow.jsx` and `PhoneTable`; `GameBoard` already draws a small board in the picked set.
- `TabsRow` already fades an overflowing row (`useScrollFade` in its `Overflow`). Not yet measured: whether the fade shows on the chess tab rows at 390.
- `ToggleGroup` has `primary`, `outline`, `joined`, `icons`, `multiple`. None is one lined well with a raised chip where each option takes an equal share.
- The Icons page (`apps/showcase/src/pages/IconsPage.jsx`) has no left index, an empty right rail and no keylines. The old showcase had keylines. `android` comes from `packages/icons/src/kol-icon-set-external/brands/android.svg` with `#87C527` written in.

## W1: No em dashes (P1)

### 1.1: A check that reads what is drawn

- A new gate `no-em-dashes` in `scripts/`, registered beside `no-middots`. It reads strings and JSX text in `apps/*/src`, `apps/showcase/src`, `packages/*/src`, and every `apps/*/src/docs/**/*.md`; comments are skipped in this phase.
- Every hit is rewritten by hand in plain words: a colon, a comma, or two sentences. A heading like `SELECT — choosing columns` becomes `SELECT: choosing columns`. No hyphen or en dash stands in.

**Acceptance:** `pnpm validate no-em-dashes` reads 0; a planted em dash in a chess Docs heading makes it fail; the nine headings in his picture 107 hold none.

### 1.2: The vault and the comments

- The same gate widens to `docs/**/*.md`, package READMEs and changelogs, and code comments. Rewritten the same way, file by file, by a docs agent; his quoted words keep their own punctuation and are the one exemption, marked by the quote.
- `docs/_framework/01-conventions.md` gains the rule in one line, and `~/.claude/CLAUDE.md` is his to edit: the plan ends by telling him the line to add, it does not write it.

**Acceptance:** the gate reads 0 over the wider set; `grep -rl` for the character under `packages apps docs scripts` returns only files with a quoted line of his.

## W2: The hover card's pieces (P2)

### 2.1: Normal pieces at the card's size

- `ChessHoverBoard` drops `detail="low"` and draws the picked set's own pieces. If a piece's line weight reads heavy at 16 a square, the fix is in the piece's drawing at that size (kol-chess), measured against picture 109, not a second plain set.
- The board thumbnails that use the same mode (`ChessPhone.jsx` line 55) are looked at in the same phase and take the same answer.

**Acceptance:** on the hover card at 1440, every piece is the same SVG as on the play board (same `data-piece` source, counted by a script); a pawn's SVG box is centred in its square within 1. Read 2026-12-27: 18 pieces the same SVG, box 0.01 off centre. The pawn's drawn shape sits 1.85 low because the whole set stands on one foot line, as his reference's does; left as drawn.

## W3: Games as cards (P3)

### 3.1: A game card in kol-chess

- A new part `ChessGameCard` in `packages/chess`: the last position's board at the left (128), then the speed and time control, the two players with colour chip, rating and rating change, the score with the win or loss mark, the date, and under a rule the opening, the move count and how it ended. It follows picture 110.
- Built from shipped parts (`ChessBoard`, `ChessGameCell`, `Text`, `Badge`, `Button`); no new CSS file. A Review button shows when the game has no review yet; the star is the existing one.

**Acceptance:** the card renders one of the sample games with all nine fields present (a script reads them by `data-` attribute); 0 inline colours; props documented and the `props` gate clean.

### 3.2: The Games screen uses it

- Games becomes a tab row (All, Starred, Live, Daily, Bot) over a bar with the count, the order, and a card or list switch. The one search stays where it is.
- Card is the default; list is today's rows, kept. The choice is saved in prefs. The hover card shows only in list.
- On a phone the card stacks: board on top at full width, the fields under it.

**Acceptance:** at 1440 the first screen shows at least 4 cards, each 176 high or less; the tab counts sum to the All count; the switch survives a reload; at 390 nothing is wider than the window (`phone-check` 0).

## W4: The Icons page (P4)

### 4.1: Rails, keylines, brands

- Left rail: the groups as an index with counts, a press filters to the group; it replaces the three selects under the search, which leave. The search field stays, alone.
- Right rail: the pressed icon at 96 with its name, group, cut, tags as chips, and Copy name, Copy SVG and Copy import. Empty until an icon is pressed, with one quiet line saying so.
- A Keylines switch in the page's top bar draws the 24 grid and the 18 to 20 keyline shapes behind every tile, from the same drawing the old showcase used (moved, not rewritten).
- Brand icons (the `kol-icon-set-external/brands` folder) are their own group, last in the index, and are left out of All by default. Their colours are theirs.

**Acceptance:** the left rail lists every group in `KOL_ICON_META` and the counts sum to 966 less brands; All shows 0 tiles with a hard-coded fill; Keylines on draws one overlay per tile, off draws 0; pressing a tile fills the right rail and the address holds the icon's name through a reload.

## W5: Three parts from the phone pictures

### 5.1: The tab row's fade (P5)

- Measure first: at 390, on a chess tab row wider than the window, read whether the right edge is masked. If it is, this phase closes with the number and no change.
- If it is not, the cause is fixed in `TabsRow`'s `Overflow`, not per screen.

**Acceptance:** at 390 with five tabs that overflow, the row's right edge is masked while more lies to the right, and the right fade is 0 at the end of the scroll (the mask itself stays, since it also draws the left fade). Read 2026-12-27: the last 32 fade with more to the right, 0 at the end, dark and light. No change was needed.

### 5.2: A segmented variant for the button group (P8)

- `ToggleGroup` gains `variant="segmented"`: one lined well, 4 of padding, the chosen option a raised chip, every option an equal share of the width, per IMG_3344. Sizes follow the existing ladder.
- The look is in `kol-components-molecules.css` beside the other variants; a showcase example is added; the Figma master is a later job and is noted in the catalog doc, not built here.

**Acceptance:** with three options at width 360 each option's box is 1 of 3 of the inner width within 1; the chosen one's ground differs from the well's in dark and light; `validate:render showcase` holds no new line for it.

### 5.3: The stats scope picker (P6)

- The Stats screen's speed filter becomes one row button (icon, name, chevron) that opens the choices as a list with each rating at the right: an Overlay on desktop, a bottom Rail on a phone, per IMG_3342. Built from `PhoneWindowRail`, `PhoneListRow` and the shipped Overlay.
- The chosen row carries the accent line. Choosing closes it.

**Acceptance:** the list holds one row per speed with games plus All, each rating equal to the newest rating in that speed's games; choosing Rapid changes the page's headline number to Rapid's.

### 5.4: The stats page's order (P7)

- Stats follows IMG_3338 to 3340 top to bottom: scope, the rating with its change, the range chips (7D, 30D, 90D, 1Y, All), the rating line, three small figures, the All, White, Black group (5.2's variant), the four totals with the win, draw and loss marks, then Highlights and Average opponent rating as listed cards.
- Every block is an existing part (`TopStats`, the chart parts, `ContentCard`, `RailFile`-style rows). What the data cannot give (friends rank, percentile) is left out, not faked.

**Acceptance:** at 390 the blocks stand in that order (a script reads their `data-block` names); White plus Black games equal All; the four totals sum to the games count.

## W6: Docs and the close

### 6.1: Docs caught up

- `04-compositions/08-chess-system.md` (the card, the hover board), the toggle group's catalog page, `02-icons` (keylines, brands group), the chess app pages, and changelogs for kol-chess, kol-component, kol-theme and the showcase.

**Acceptance:** gates `homes vault-links frontmatter headings metadata props no-em-dashes` clean.

### 6.2: The close

- One look per the header. Pictures he is pointed to go to `_local/screenshots/` from 1007; working pictures to `_local/retired/406-repo-snapshot-2026-12-27/555-games-icons-dashes/`.

**Acceptance:** `validate:render chess showcase` clean; the three phone tools 0.

## Running it as a goal

| Box | Work | Agent |
|---|---|---|
| T1 | W1.1 and W2 | build |
| T2 | W3 | build |
| T3 | W4 | build |
| T4 | W5.1, 5.2 | build |
| T5 | W5.3, 5.4 (after T4) | build |
| T6 | W1.2 | docs |
| T7 | W6 | docs, then the close by the main thread |

T1 to T4 run side by side; T6 runs last of the writing so it sweeps the new docs too.

## TALK

None.

## PARKED

- ASD-STE100 as Claude's way of speaking: his word, another session. Noted in `AGENT-CONTEXT.md` under Later.
- The Figma master for the segmented variant and the game card: after the code, with the next Figma pass.
