---
title: Text
description: A line of words in one of KOL's text styles.
related: [LabeledControl, Divider]
source: packages/component/src/atoms/Text.jsx
parts:
  - Text
examples:
  - basic
  - ink
tags:
  - domain/components
---

```jsx
import { Text } from '@kolkrabbi/kol-component'

<Text as="p" variant="help" ink="meta">Saved a minute ago.</Text>
```

Use it for words that no other part draws: a status, a help line, a group's label. `variant` says what the words are and `ink` how strong they are. A control's label is its LabeledControl's.
