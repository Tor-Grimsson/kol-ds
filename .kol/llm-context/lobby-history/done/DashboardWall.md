# DashboardWall: Folio's dashboard as one screen for a big monitor

**Staged:** 2026-12-17
**From:** kol-website
**About:** `packages/kol-folio/src/FolioDashboard.jsx`
**The user on the design:** "totes love it", and to build it here, not in record.

![Dark](../_assets/DashboardWall-dark.png)
![Light](../_assets/DashboardWall-light.png)
![Laptop](../_assets/DashboardWall-laptop.png)

The picture as a working page: `lobby/_assets/DashboardWall.html`, open the file. `T` light or dark, `K` Kolbox, `B` quiet or busy day, `F` full screen. All content in it is made up.

## What we were thinking
The dashboard is on a big monitor all day. He wants it much nicer, more functional and more accessible, and was open to any layout. Today it is lanes, a week strip and tabs at desk size, and most of a 2560 screen is empty. The new one is read from across the room: what is on now, what is next, and whether the sites are fine, with no tabs and no scrolling.

## The layout
- **Today, left:** clock, date, and the day's meetings on an hour line with a mark at now. What is over goes quiet.
- **Now, middle:** the Working tasks in large type with full titles, then the next five with where they come from. Done is one quiet line. With nothing in Working, Next takes the space.
- **Pulse, right:** visitors for 7 days against the 7 before, per app, and the last deploy of each project. A failed one says so.
- **Foot:** the week as seven columns, and active projects with their progress.
- One unit scales everything, so it fits 2560×1440 and 1440×900 without scrolling. Under 900 wide it becomes one column.
- Capture, Projects, Calendar, Metrics and Links stay as pages behind it, one key or click away.

## What it must do
1. **Everything from the keyboard.** `N` adds, arrows move between tasks, `Enter` opens, `Space` ticks, `[` and `]` move a task a column. Add, edit, size, move and delete every kind of item. Delete can be undone for 10 seconds.
2. **Accessible.** Real headings and lists, a name on every control, a visible focus ring, changes announced politely, 24px targets, reduced motion respected.
3. **Wall mode** on `F` and on the host's word: full screen, the Mac kept awake, the pointer hidden after a few seconds, dimmed in the evening, and the layout shifted a few pixels every few minutes so nothing burns in.
4. **Late data.** Each block can be marked late and keeps its last numbers. "Sign in" is its own state, never an empty board.

## Data
Nothing is fetched in the package, as now. Record already has all of it:
- Board, events and save state: as `FolioDashboard` gets them today, plus an event's `end` and a task's `source`.
- Pulse: `{ week: { visitors, before }, today, online, apps: [{ label, visitors, before }], deploys: [{ project, source, state, created }] }`.
- The actions are callbacks: add, edit, move, remove, toggle. A task's change is given as what it becomes, never "the other way", since record may run it again when two screens save at once.

## Done when
- No scrolling at 2560×1440 and 1440×900, smallest text 18px on the big one, no title cut.
- axe finds 0 issues in light and dark. Body text is at least 7:1, all other text 4.5:1. Nothing is cut at 200% zoom.
- A script does every action with the keyboard alone, and the callbacks match.
- 30 minutes in wall mode without the display sleeping, and the layout has shifted.
- The demo shows it on made-up content.

## Resolution
Closed 2026-12-17 (plan-2026-12-16-small-kol-code 6.4), kol-dashboards, kol-theme and kol-folio Unreleased. `DashboardWall` (`packages/dashboards/src/wall/`) draws the approved page from KOL tokens (`.kol-dash-wall-*` in kol-theme), and `FolioDashboard wall` draws it as the board, its tabs with an `element` the pages behind it (1 to 9). Changes come as `(kind, next, prev)`, what the item becomes: `onAdd`, `onEdit`, `onMove` (a task's `lane`, an event's `date`, a project's `index`), `onToggle` (a task's `done`) and `onRemove` once the ten seconds to undo are over. `late` and `signedOut` per block. Measured in the Folio demo, light and dark: no scroll at 2560 by 1440 and 1440 by 900, smallest text 19.3 px on the big one, nothing cut; axe 0; body text at least 13.7 to 1, other text at least 5.25 to 1; nothing cut at 200 %. A keyboard script does every action and its 36 checks match the callbacks; wall mode over 30 faked minutes keeps one screen wake lock held, hides the pointer after 3 s, dims after 20:00 and has shifted 10 times. For record: a task has no size, so `-` and `=` size only events and projects.
