---
aka: [Calendar, Date Picker]
title: DatePicker
description: A button that opens a month to pick a date from, a list of choices, or both.
was: [MenuDatePicker]
related: [Schedule]
source: packages/component/src/organisms/DatePicker.jsx
parts:
  - DatePicker
  - Calendar
examples:
  - basic
  - range
  - presets
  - choices
  - compare
  - calendar
  - limits
  - disabled-days
tags:
  - domain/components
---

```jsx
import { DatePicker } from '@kolkrabbi/kol-component'

<DatePicker date={date} onDate={setDate} />
```

The button shows the picked date. The month inside is a Calendar, which also stands alone: arrow keys move between days and Enter picks one. To show a month of events, use Schedule.
