---
component: ChassisEditor frame wiring, HomeRail account, PhoneWindowRail picker, ButtonGroup, SpecList, Badge, ProportionBar, LeftRail
source: kol-chess/src/screens/Frame.jsx, ChessHomeRail.jsx, Home.jsx, Analysis.jsx, kol-chess/src/play/NewGame.jsx, kol-chess/src/stats/StatsPage.jsx
staged: 2026-12-31
status: draft
deps: [CommandOverlay, HubSettingsRail, HomeRail, AccountMenu, WindowSignIn, PhoneWindowRail, PhoneListRow, ButtonGroup, ToggleGroup, BrowserTopBar, SpecList, HomeSections, LeftRail, RailHeader, ProportionBar, Badge, MarkdownBody, CatalogSearch]
---

# ChassisGapsFromChess

From a kol-chess session, 2026-12-31.

## Purpose

The user asked how much of kol-chess's chassis is written by hand, chess parts left out. Two agents read every file on kol-component 0.492.0, kol-shell 0.198.0 and kol-framework 0.99.0. What KOL already ships was swapped in there the same day. What is left is below: code an app writes because KOL has no part for it. Each item can ship alone. Line numbers are kol-chess's on 2026-12-31. Nothing here was tried in KOL; the replacements were read in the installed source.

## Written again in every Chassis app

| # | What | In kol-chess | Also in |
|---|---|---|---|
| 1 | The frame's keys: ⌘K opens the search, `S` the shortcuts. `CommandOverlay`'s doc says the key "is yours to bind"; `HubSettingsRail onOpen` already owns ⌘, | `src/screens/Frame.jsx`, the `down` handler | kol-monitor's and kol-vdr's `AppFrame.jsx` |
| 2 | A screen's rows in the main menu (`useScreenMenus`) | `src/screens/Frame.jsx` | kol-monitor's `AppFrame.jsx`, word for word |
| 3 | The account's wiring: the chip and its menu on `HomeRail`, `WindowSignIn`, the Account tab, and the connection file | `src/screens/ChessHomeRail.jsx` (`useAccountChip`), `src/screens/Frame.jsx`, `src/lib/account.js` (94 lines) | kol-vdr's `src/chassis/AppFrame.jsx`, `Home.jsx`, `src/app/account.js`, a near copy. `31-sign-in.md` names the parts; nothing ships the wiring |
| 4 | Back and Forward from the browser's history for `BrowserTopBar`. Here Forward is never dimmed | `src/screens/HomeTopBar.jsx` | kol-vdr's `src/chassis/trail.js` |

## Parts KOL has no form of

| # | What | In kol-chess | Nearest KOL part and what it lacks |
|---|---|---|---|
| 5 | A picker on mobile: a press that opens `PhoneWindowRail` with `PhoneListRow`s, and a pick closes it. 3 copies | `src/stats/StatsScope.jsx`, `src/database/DatabaseHome.jsx`, `src/screens/FilterPhone.jsx` | kol-shell's `MobileFilterPress` has the body, but it is not exported and is fixed to a filter icon |
| 6 | Pick-one tiles in titled groups, three across, with arrow keys. 2 copies, neither has the keys | `src/play/NewGame.jsx` (the time controls), `src/chess/apparatus/ChessPhone.jsx` (`ChessTimeGrid`) | `ToggleGroup` is one row or one column; `RadioGroup` is a list |
| 7 | The account's avatar opening the account menu on mobile | `src/screens/Home.jsx` (`PhoneAccount`) | `AccountMenu` takes flat `items` and has a small trigger; `MobileHome` takes one press |
| 8 | A row of equal-width icon buttons | `src/screens/Analysis.jsx`, the playback row | `ButtonGroup columns={5}` leaves each `iconOnly` Button 32 wide in its column. Tried 2026-12-31: five buttons of 32 in a row of 361 |
| 9 | A list of label and value where some rows take a press | `src/screens/Home.jsx`, the Stats card | `SpecList` has no press; `PhoneValueRow` has one and is mobile only |
| 10 | A picture card that takes a node, not an image address | `src/screens/Home.jsx`, Your games | the cards inside `HomeSections` take `src` only |
| 11 | The file's name in `LeftRail`'s head | `src/screens/Analysis.jsx`: `-my-px -ml-1.5` and `[&>button]:px-[5px]!` on a `ButtonSplit` | `RailHeader file` draws it, but `LeftRail` hands `file` on as `title` |
| 12 | A joined thin `ProportionBar` | `src/stats/StatsPage.jsx`: `gap-0! overflow-hidden rounded-full` | the thin bar has a fixed 3 gap |
| 13 | `Badge` as a dot, and as an icon alone | `src/engine/ReviewPanel.jsx` (`size-2 rounded-full bg-current! p-0`), `src/chess/apparatus/ChessResultMark.jsx` (`size-5 p-0!`) | no such form |
| 14 | The mobile type sizes | `src/chess/apparatus/ChessPhone.jsx`, `ChessMoveStrip.jsx` copy the constants | they are private to kol-shell's `PhoneScreen.jsx` |
| 15 | A router's link in `MarkdownBody` | `src/screens/Docs.jsx` copies the `LINK` class string | no `linkComponent` prop |
| 16 | Load more near a list's end, as a hook | `src/screens/Games.jsx`, `src/screens/Analysis.jsx` | `CatalogSearch` has it inside; `MenuDropdown` has no paging |
| 17 | The database's read-only mobile page | `src/database/DatabaseHome.jsx`, 30 lines of KOL parts | belongs in kol-database |
| 18 | `chess-bishop-solid` | the bishop is Home's icon; lit in `PhoneNav` it stays an outline | kol-icons has `chess-pawn-solid` and no solid bishop |

## Recreation notes

Items 1 to 4 are the worth: about 130 lines here, the same again in each app on the Chassis. One hook or one frame part for each ends the copies. Items 5 and 6 are the two with several copies in one app. The rest are a prop or a variant each.

## Definition of done

- [x] Each item is built, or refused with its reason
- [x] The receipt returns to kol-chess with the version, and names the items that shipped

## ✅ RESOLUTION: 2026-12-31, kol-component 0.493.0, kol-shell 0.199.0, kol-dashboards 0.35.0, kol-framework 0.100.0, kol-icons 0.92.0

Shipped, by item:
- 1, 2: `useFrameKeys({ onSearch, onShortcuts })`, `FrameContext`, `useFrame()`, `useScreenMenus(rows)` (kol-shell). Shift+S no longer opens the shortcuts.
- 3: `useAccount(client, { onSettings })` (kol-shell): the chip and menu, the sign-in window, the Account tab. The connection file `account.js` stays in each app: the copies differ in server, storage key and refresh. The menu's settings icon is the gear.
- 4: `useBrowserNav()` (kol-shell): `{ back?, forward? }` for `BrowserTopBar nav`. Call it once in the frame.
- 5: `MobilePicker` (kol-shell): `icon`, `label`, `options`, `value`, `onPick`, or `groups`. Rows have no value at the right, so `StatsScope`'s rating is not covered.
- 6: `ToggleGroup columns` and `groups [{ title, options }]`, with arrow keys. No icon in a group title and no accent outline on the picked tile.
- 7: `AccountMenu phone` and `groups`.
- 8: `ButtonGroup columns`: an `iconOnly` button fills its column. Five at 361 wide are 65.8 each; the gap of 8 stays.
- 9: `SpecList` items take `onPress`.
- 10: `HomeSections` cards take `media`.
- 11: `LeftRail file` takes `RailHeader`'s `file` object.
- 12: `ProportionBar joined` (kol-dashboards).
- 13: `Badge dot` and `Badge iconOnly`.
- 14: `PHONE_TYPE` (kol-shell).
- 15: `MarkdownBody linkComponent` (kol-framework).
- 16: `useLoadMore(ref, { count, more, onMore, near })` (kol-component). `MenuDropdown` gives no place for its `ref`, so `Analysis.jsx`'s paged menu is not covered.
- 18: `chess-bishop-solid` (kol-icons).

Not shipped: 17, the database's read-only mobile page, belongs to kol-database.

**Remainder here:** none. In kol-chess: bump the five packages and swap.
