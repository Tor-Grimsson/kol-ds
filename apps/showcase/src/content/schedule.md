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
  - press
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

Schedule is one card, with its bar in it. Day and Week are an hour grid with what lasts all day over it, and Month has a line between its days and weeks. Today is lit on its number, and weekends are a step off the card.

Every view draws the same events. A dated event without a time lasts the whole day; one with a time sits on its hour, and two at the same time stand side by side. One that runs over several days is a bar, and is listed with its dates under the week.

A line crosses today at the time now. Pass `now` to set the time yourself. The hours run from 07:00 to 19:00, and further when an event or the time now is outside them.

When the calendar is the whole page, set `page`: the ground and the margins come with it.

The arrows move a day, a week, a month or a year, by the view. To pick one date in a small box, use DatePicker.
