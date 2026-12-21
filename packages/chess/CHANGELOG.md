# @kolkrabbi/kol-chess

## 0.20.0 — 2026-12-21

- Its search fields are `<Input type="search">`.
- Needs the kol-component and kol-theme released with it.

## 0.19.2 — 2026-12-19

- VariationTree's remove is `variant="danger"`, Button's name for the red look again.
- The move you are on is a secondary Button with `aria-current`; edit mode is a Toggle; the buttons that open something use `aria-expanded`.
- Needs kol-component >=0.459.0 and kol-theme >=0.300.0.

## 0.19.1 — 2026-12-16

- Its search field is `SearchInput` and its labels are `Badge`s. Needs kol-component 0.456.0 and kol-theme 0.297.0.

## 0.19.0 — 2026-12-14

- Playback plays to the end: the auto-play timer re-arms after every move (it stepped once and stopped, on the live site too). The board selects no text. `GamePaste` takes `trigger={false}` and `anchor`, so a menu row can open it with no button (plan-2026-12-14-chess-home-dashboard W5, W6).

## 0.18.0 — 2026-12-14

- `BOARD_THEMES` exported beside `ChessBoard`, so an app can offer the board colours as a setting (plan-2026-12-14-database-on-fxr W7).

> Started 2026-08-14 at 0.6.0 — earlier versions shipped without entries (that history
> lives in the repo's session logs). From here every publish adds an entry, and
> breaking or global-surface changes are flagged **BREAKING**.

## 0.17.1 — 2026-12-13

- PlaybackControls names `tone="primary"` where it wrote its alias `grey`; the same paint (plan-2026-12-13-checks-that-see W3).

## 0.17.0 — 2026-12-13

- ChessEval and ChessReviewSummary drop their own label (and the `label` prop): whatever holds them, a tab or a window heading, names them. The score and the accuracy sit right in the header.

## 0.16.0 — 2026-12-13

- PiecePalette tiles wear the board's light square, so black pieces read in every Style and mode (they vanished on Kolbox dark). ChessSidebar and GameArchiveTable meta read with commas, not middots.

- `GamePaste` takes `open` and `onOpenChange`: the caller can hold its popover open, as a command does (plan-2026-12-13-chess-ui-match 8.4).
- `ChessBoard` asks for the promotion piece: a pawn to the last rank opens queen, rook, bishop and knight over the board (a click outside cancels) and `onMove` gets the pick as `promotion` (was always a queen) (plan-2026-12-13-chess-ui-match 3.3).
- `ChessSidebar` takes `tabs` (`[{ id, label, content }]`) and `tab`: the analysis column, board setup, piece palette, game picker, one pane per tab, playback and the board's keys (3.1). `ChessBoardWithSidebar` takes the same two and draws the playable board with that column (3.2). Without `tabs` both are as before.
- Five new parts (4.1): `ChessEval` (score, depth, bar and engine lines), `ChessOpeningStrip` (ECO, name and book status), `ChessReviewSummary` (accuracy and move-class counts), `ChessClock` and `ChessAutopsyRow` (one move of an opening's most-played road). Each draws what it is given; engines and lookups stay with the app.
- `ChessEval` and `ChessReviewSummary` take `label={null}`: the header label hides, for a window whose heading already names the part (plan-2026-12-13-chess-ui-match 6.1).
- `ChessAutopsyRow` fits a Rail's width: the better move sits on its own line under the move, the move truncates, and the row needs no horizontal scroll (6.1). `NotationPanel`'s move columns shrink with their column, so a decorated move (a review badge) stays inside it (6.1).
- `ChessHero` draws its chart lines in the chart palette (`--kol-palette-yellow`, `--kol-palette-orange`) in place of typed colours (6.1).

## 0.15.0 — 2026-12-13

- `GamePaste`: paste a PGN or a chess.com URL of your own game and load it (from kol-chess's PasteGame, rebuilt in apps/chess).

## 0.14.1 — 2026-12-13

- Comments out: every comment the no-comments rule does not allow is gone (`docs/operations/11-development-rules/01-no-comments.md`); the code is unchanged.

## 0.14.0 — 2026-12-13

- **Coordinates take the board theme** (plan-2026-12-13-tracker-to-green 1.1): a coordinate is set in the other square's colour of the board theme, in place of white and a typed green. On the default green-white board, the light squares' labels go from `#166534` to the theme's `#0a682a`.

## 0.13.0 — 2026-12-13

- **Look:** View report the one action of its surface asks for the colour with `tone="accent"`, as `tone="primary"` is the grey fill again (kol-theme 0.277.0, plan-2026-12-13-tones-mean-one-thing W2.1).

## 0.12.1 — 2026-11-12

- The play / pause control names `play-solid` / `pause-solid`, so it keeps the filled glyph (kol-icons 0.69.0); jump to start and end now draw the triangle-and-bar `skip-start` / `skip-end`. Peer `@kolkrabbi/kol-icons` >=0.69.0.

## 0.12.0 — 2026-11-08

- **The game-archive overlay draws its panel through kol-component's `ModalShell`** (`bordered`, plan-2026-11-08-modal-system 1.1), where it drew its own rounded surface. Content and behaviour unchanged. Peer `@kolkrabbi/kol-component` >=0.356.0.

## 0.11.0 — 2026-11-08

- Renders `IconLoader` (kol-icons' `Icon`, renamed; `Icon` is its deprecated alias). Peer `@kolkrabbi/kol-icons` >=0.68.0.

## 0.10.2 — 2026-10-29

- **Contexts are made once** (WebsiteFrameContextStillSplit, kol-website): every `createContext` is created on a global key, `globalThis[Symbol.for('@kolkrabbi/<pkg>/<Name>')] ??= createContext(…)`. On Vite 5 a barrel's re-exports carry `?v=` and the package's inner imports do not, so a context module loaded twice and a provider and its hook held two contexts (kolkrabbi.io's `/work`). A second copy now hands back the first one's context. `validate-relative-imports` refuses a bare `createContext(`. No behaviour change.

## 0.10.1 — 2026-10-28

- **Relative imports name their file** (WebsiteFrameDuplicateModules, kol-website): every `./x` import now carries its extension. Vite serves raw source by the URL it was imported with, so `./Ctx` and `./Ctx.jsx` were two modules in dev and a provider and its hook held two contexts. `validate-relative-imports` keeps it from coming back. No behaviour change.

## 0.10.0 — 2026-08-31

- **`ChessBoard dests` — legality from outside.** `Map<from, to[]>` (a plain
  object works too), the shape chessops' `chessgroundDests()` already returns.
  Supply it and the board stops asking chess.js anything: these squares can be
  picked up, those are their targets. Omit it and nothing changes.
- This is what made Chess960 and the variants unreachable in PRINCIPLE rather
  than merely unimplemented — the board was renderer AND rules engine, so no
  prop, wrapper or CSS could reach the decision, and chess.js has no castling in
  a 960 position and no variant rules to offer.
- **Supplied legality wins outright** — not merged with chess.js, not checked
  against it. A variant's rules are not a superset of standard chess, so a board
  consulting both would emit moves neither engine agreed to.
- `canPick` follows it: with `dests` the authority is "does this square have
  targets", because a variant may allow a piece the side-to-move test would
  refuse and chess.js's own turn is not a safe proxy in a 960 position.
- **The engine is NOT swapped.** chess.js stays the default so every current
  consumer is untouched; a consumer that wants chessops supplies dests FROM
  chessops rather than this package taking the dependency for everyone. That
  makes the engine swap a later choice instead of a precondition.
  (ChessBoardInputAndVariantSeam §3, kol-chess)

## 0.9.0 — 2026-08-31

- **`ChessBoard interactive` takes three gestures, not one.** It had a single
  input — `onClick` on a bare `<div>` — so there was no drag (the primary
  gesture on lichess and chess.com, and near-only on a phone) and no keyboard
  or screen-reader access at all.
  - **Drag** on pointer events, not HTML5 drag-and-drop: `dragstart`/`drop`
    never fire on touch, so an HTML5 version would have added drag for exactly
    the devices that already worked. One path for mouse, touch and pen, with
    `setPointerCapture` so the release still lands when the finger leaves the
    square it started on, and `touch-action: none` so the scroller cannot
    steal the gesture.
  - **A square is a control**: `role="button"`, a tab stop, `aria-label`
    ("e2, white pawn" / "e4, empty, legal move"), `aria-pressed` carrying the
    selection the class already showed, and Enter/Space running the move.
  - Tap-to-move is unchanged, and all three gestures commit through the same
    `legalTargets` map — one legality lookup on the component, not two.
- ⚠️ **The click after a selecting press does not fire**, which is why a press
  on your own piece is authoritative here. Measured in Chromium: the press
  re-renders the square, React replaces the node the mousedown landed on, and
  a browser with no common ancestor for mousedown and mouseup drops the click
  entirely. Nothing on this board may depend on that click arriving.
- Not changed: `onSquareClick` (edit mode) still bypasses selection, and now
  the drag too — `interactive` is false there, so no press ever arms.
- Still open: the board is its own rules engine, so legality cannot be supplied
  from outside and Chess960 and the variants remain unreachable. That is the
  `dests` seam, and it is a design call, not a bug.

## 0.7.0 — 2026-08-26

- **BREAKING — the DS tier is a peer, not a dependency.** kol-component · kol-icons · kol-theme move from
  `dependencies` to `peerDependencies` with a `>=` floor (>=0.68.1 · >=0.18.0 · >=0.51.0).
  A 0.x caret in `dependencies` had pnpm nesting a private, stale copy of the tier
  under this package — a consumer bumped to kol-component 0.68.1 was still rendering
  this package's imports from the pinned line, so no DS fix since could reach those
  surfaces. The consumer now supplies ONE copy; the floor is the version this
  package's named imports were walked against. Same shape as kol-dashboards and
  kol-shell. Consumers: install the tier yourself and drop any `pnpm.overrides`
  forcing one copy.
