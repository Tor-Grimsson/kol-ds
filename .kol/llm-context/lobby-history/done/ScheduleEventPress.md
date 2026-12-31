---
component: ScheduleEventPress
source: kol-hq/apps/social/src/screens/Calendar.jsx#L44
staged: 2026-12-30
status: draft
deps: [Schedule, ScheduleMonth, ScheduleHours, ScheduleTimeline, ButtonBase]
---

# ScheduleEventPress

## Purpose
A day in `Schedule` can be pressed. An event cannot. kol-hq's social app draws its planned posts as events, and a post on the calendar leads nowhere: the only ways to it are a second grid under the calendar and the browser's address bar. That is a dead end in the main part of the screen.

## What happens today
Source: `packages/component/src/organisms/Schedule.jsx` and `organisms/schedule/`, the same files as the installed `kol-component@0.476.0`.

- An event is `{ label, start, end?, time?, meta?, emphasis? }` (`Schedule.jsx#L61`). No id, no press.
- The one press is `onSelect(date)`: every day of the month and every day's head in the week (`Schedule.jsx#L70`, `schedule/ScheduleMonth.jsx#L35-L36`, `schedule/ScheduleHours.jsx#L41-L42`).
- In the month an event's bar is a `span` with `pointer-events-none` (`schedule/ScheduleMonth.jsx#L40`). In the hours it is a plain `span` (`schedule/ScheduleHours.jsx#L87`).
- The timeline is given rows of `{ label, start, end, emphasis }` only (`Schedule.jsx#L51`), so the event it came from is lost before it is drawn.

Social: `apps/social/src/screens/Calendar.jsx#L44` passes each planned post as `{ label, start, meta, emphasis }` and has no way to open it. The grid under it (`Calendar.jsx#L46`) is the way round.

## Props
| prop | type | default | controls |
|---|---|---|---|
| `onEvent` | Function | unset | `(event) => void`, with the event as the caller gave it. Set, every event in all four views is a button |
| `events[].id` | string | unset | carried through untouched, so the caller knows which one was pressed |
| `events[].href` | string | unset | to weigh: the event is a link, for an app that opens it by address |

## The case that fails today
```jsx
<Schedule views={['week', 'month']} events={posts.map((p) => ({ id: p.id, label: p.title, start: p.day }))}
  onEvent={(e) => go(`/post/${e.id}`)} />
```

`onEvent` falls into `...rest` and reaches the views, which do not read it. Nothing on an event answers a press or the keyboard.

## Variants
None. With `onEvent` unset the events are drawn as now.

## States & interactions
- Pressable event: `ButtonBase`, hover and focus as the day cells have (`--kol-press-hover-bg`, the focus ring inset).
- With `onSelect` and `onEvent` both set, a press on an event calls `onEvent` only. The bar stands over the day's button, so it must take the pointer and stop the day's press.
- Reached by Tab in date order, named by its label and its day.

## Recreation notes
- `readEvent` (`utilities/calendarDates.js`) should keep the source event, so each view hands back what it was given.
- The rows under the week (`running`) are the same events and should press the same way.

## ✅ RESOLUTION — 2026-12-31 · kol-component@0.477.0

Schedule takes onEvent: every event in all four views is a button, and so are its rows under the week. A press hands back the event as given, with its id, and does not call onSelect. href on an event is not built. In the week, Tab goes in date order inside each region (all-day row, hours, rows under the week), not across them.

**Remainder here:** none — kol-hq bump kol-component to 0.477.0; pass onEvent and drop the grid under the calendar.

