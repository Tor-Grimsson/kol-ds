---
title: RailTweaks
description: A list of settings drawn as rows in a rail, from data.
related: [LabeledControl, ControlGroup, Output, Rail]
source: packages/component/src/organisms/RailTweaks.jsx
parts:
  - RailTweaks
  - ParamBindDot
examples:
  - basic
  - tabs
  - keyframes
  - gradient
  - color-opacity
  - picture
  - no-line
tags:
  - domain/components
---

```jsx
import { RailTweaks } from '@kolkrabbi/kol-component'

<RailTweaks spec={{ Size: { section: 'Shape', editor: 'range', min: 0, max: 100, default: 40 } }}
  values={values} onChange={(key, value) => setValues({ ...values, [key]: value })} />
```

Each setting names its section and its `editor`: `range`, `int`, `text`, `boolean`, `enum`, `color`, `button`, `shape`, `picture`, `point`, `transform` or `gradient`. You keep the values.

An `enum` of two to four options with short names is a choice in the row, and one with more or longer names is a select. A `range` that crosses 0 fills from 0. A `transform` is X, Y, R and A, with the value `{ x, y, radius, angle }`. A `gradient` is a list of stops, `[{ pos, color, opacity }]`, each from 0 to 1. A `color` with `opacity: true` is `{ color, opacity }`, the opacity from 0 to 100. Hand in PickerFill as `picker` and a press on a swatch opens it.

`tabs` is `[{ value, label, sections }]`, with the titles of the sections under each. A section that no tab names stays over them.

`dots` puts a motion dot before a name, with your menu of what can drive it, and the row keeps its control. `keyframes` puts a diamond at a row's end, filled where it is true, and `onKeyframe` is its press. In a narrow rail the label of a `gradient`, or of a `color` with opacity, then stands over the row. `onLock` gives each row a lock, and `resets` gives a row that was changed a button back to its default. A `picture` draws Upload with `onUpload` and Library with `onLibrary`.

`line={false}` leaves out the line over each section, for a panel in a popover's foot.
