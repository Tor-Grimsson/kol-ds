---
aka: [Select, NativeSelect, Native Select]
title: MenuDropdown
kind: control
description: Pick one value from a list.
source: packages/component/src/molecules/MenuDropdown.jsx
parts:
  - MenuDropdown
examples:
  - basic
  - scrollable
  - groups
tags:
  - domain/components
---

```jsx
import { MenuDropdown } from '@kolkrabbi/kol-component'

<MenuDropdown value={font} onChange={setFont} options={[{ value: 'grotesk', label: 'Grotesk' }, { value: 'serif', label: 'Serif' }]} />
```

Use it to pick one value for a field; the button shows it. For actions, use a Menu. For settings that tick several or pick one behind a named button, use a MenuSelect. For a long list you search, use an InputSuggest.

The looks are `primary`, `secondary`, `accent`, `outline`, `ghost` and `text`, the word and its chevron alone. `multiple` ticks several rows and the button reads the first and how many more. Several one-pick settings in one button are a Menu with a heading over each.

`{ heading }` names a group, in a list that hangs from its button and in a free one. An option's `mark` is a small node right after its name, such as a Badge.
