---
component: FolioDashboard
source: kol-ds-ui/apps/folio/src/fixture/dashboard.jsx#L1-L59 (layout) · kol-website/apps/record/src/pages/Dashboard.jsx (the copy on real data)
staged: 2026-12-15
status: closed
deps: [TopControlsBar, KanbanColumn, TaskCard, ProjectCard, PeriodNav, CalendarWeek, FooterStrip]
---

# FolioDashboard — ship the Folio dashboard so record passes data, not a copy

## Purpose
The dashboard in Folio's fixture (`apps/folio/src/fixture/dashboard.jsx`) is the layout the user wants record to match 1:1. It ships in no package, so kol-website copied it into `apps/record/src/pages/Dashboard.jsx` (2026-12-15) on record's real board. Two hand-built copies drift. The user: *"I just need things to stay in sync so I dont have to diff 2 fucking versiions, I have to trust that 1:1 match."* Ship it as one component; the fixture and record both render it, the fixture with sample data.

## Anatomy
```
root (flex col gap-6 p-6, data-workbox-board)
├── TopControlsBar   document capsule (name, save status) · tabs · primary action
├── tasks view (when the tab is the board's own)
│   ├── grid: one KanbanColumn per lane (TaskCard size sm rows) + ProjectCard 320 wide
│   ├── PeriodNav + CalendarWeek (events, running)
│   └── FooterStrip (open count · legend)
└── host tab body (any other tab: the host's element)
```

## Variants
None (single form). Lane count comes from data (the fixture has 3, record has 4).

## Props
| prop | type | default | controls |
|------|------|---------|----------|
| `name` | string | — | the capsule's name (`Studio / Dashboard`) |
| `status` | `{ label, icon }` | — | the capsule's save state (record: Saved, Loading, Not saved) |
| `lanes` | `[{ id, title, tasks: [{ id, title, date?, chip?, done, group? }] }]` | — | the board; record sends 4 (Lobby, Backlog, Working, Done) with its Brief, Todo and Other items folded in |
| `onToggle` | `(laneId, taskId) => void` | — | a row's checkbox |
| `project` | ProjectCard props | — | the lead project; none, no card |
| `week` · `onWeek` | Date · `(Date) => void` | this week | PeriodNav prev, next, today |
| `events` · `running` | CalendarWeek's | `[]` | the week |
| `footer` | `{ start, end }` | — | FooterStrip |
| `tabs` | `[{ value, label, icon, element? }]` | Tasks, Projects, Calendar | a tab with `element` draws the host's body under the bar (record: Capture, Projects, Calendar, Metrics, Links) |
| `tab` · `onTab` | string · fn | `'tasks'` | controlled or not |
| `action` | `{ label, onPress }` | — | New task |

## Styling
Exactly the fixture's: root `flex flex-col gap-6 p-6`; the grid `grid grid-cols-[1fr_1fr_1fr_320px] gap-4 items-start`, which has to take the lane count (record uses `grid-cols-[repeat(4,minmax(0,1fr))_320px]`); the calendar block `flex flex-col gap-4`. Everything else is the parts' own. Drop on recreation: record's fetches, its board shape and the `/api/*` calls; they stay record's and arrive as props.

## States & interactions
The row toggle, the tab switch, PeriodNav's three buttons, ProjectCard's action, the bar's action. Empty lanes show their title and 0. No project: the grid keeps its lanes.

## Dependencies
kol-shell `TopControlsBar`, `PeriodNav`, `FooterStrip`; kol-dashboards `KanbanColumn`, `TaskCard`, `ProjectCard`; kol-component `CalendarWeek`. All shipped; only the composition is new.

## Recreation notes
Organism, in kol-dashboards or kol-folio (yours). Data and actions in, nothing fetched. The fixture renders it with its sample data so the DS app and record are one component by construction. Name it as you like; say the name in the resolution.

## Definition of done
- [x] One exported component; `apps/folio/src/fixture/dashboard.jsx` renders it with sample data and draws nothing of its own.
- [x] Four lanes from data lay out in the grid with the project card beside them.
- [x] A host tab with an `element` draws under the same bar.
- [x] Published, with the version in the resolution.

## Remainder at kol-website once it ships
Bump; `apps/record/src/pages/Dashboard.jsx` keeps the board load and save and passes the props; its layout JSX retires.

## Resolution — 🟢 closed 2026-12-15

**kol-folio 0.11.0.** `FolioDashboard`, imported from `@kolkrabbi/kol-folio/dashboard` (a subpath, so the main entry does not need kol-dashboards; it is an optional peer, `>=0.24.0`). Props as the ticket's table, plus `menuItems` (the capsule's menu) and `today`. `status` is `{ label, icon }`; `lanes[].tasks[]` carry `done` and `chip`; `onToggle(laneId, taskId)`. The grid is `repeat(<lane count>, minmax(0, 1fr))` with `320px` added when `project` is given. `week` and `tab` are controlled when passed, otherwise kept inside; PeriodNav moves the week by seven days, Today goes back to `today`. A tab with `element` (a node or a component) draws it under the bar in place of the board.

`apps/folio/src/fixture/dashboard.jsx` now holds only the sample data and renders the component. Not checked in a browser (no gates, on his word).

For record:

```jsx
import FolioDashboard from '@kolkrabbi/kol-folio/dashboard'

<FolioDashboard name="Studio / Dashboard" status={{ label: 'Saved', icon: 'check' }}
  lanes={lanes} onToggle={(laneId, taskId) => …} project={…} today={new Date()}
  events={…} running={…} footer={{ start: `${open} open tasks`, end: ['Briefs', 'Todos', 'Other'] }}
  tabs={[{ value: 'tasks', label: 'Tasks', icon: 'checklist' }, { value: 'capture', label: 'Capture', icon: '…', element: Capture }, …]}
  action={{ label: 'New task', onPress: … }} />
```
