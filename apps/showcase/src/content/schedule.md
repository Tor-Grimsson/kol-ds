---
title: Schedule
description: One calendar with four views, day, week, month and timeline, and a switch between them.
was: [CalendarDay, CalendarWeek, CalendarMonth, CalendarTimeline]
related: [DatePicker]
source: packages/component/src/organisms/Schedule.jsx
parts:
  - Schedule
examples:
  - day
  - week
  - month
  - timeline
  - open-a-day
  - running
  - views
  - switch
tags:
  - domain/components
---

```jsx
import { Schedule } from '@kolkrabbi/kol-component'

<Schedule
  today="2026-12-16"
  events={[
    { label: 'Spring catalogue', start: '2026-12-01', end: '2026-12-23' },
    { label: 'Printer', start: '2026-12-16T14:00', end: '2026-12-16T15:00' },
  ]}
/>
```

Every view draws the same events. A dated event without a time lasts the whole day; one with a time sits on its hour in the day view. One that runs over several days is a bar in the month and the timeline, and runs under the week.

The arrows move a day, a week, a month or a year, by the view. To pick one date in a small box, use DatePicker.
