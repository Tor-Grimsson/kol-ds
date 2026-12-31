---
title: DeckSections
description: The sections a deck's right rail draws: its template, its background, its colours and the picked layer.
related: [RailAppearance, PickerFill, LabeledControl]
source: packages/component/src/organisms/DeckSections.jsx
parts:
  - DeckSections
examples:
  - basic
tags:
  - domain/components
---

```jsx
import { DeckSections } from '@kolkrabbi/kol-component'

<DeckSections ed={ed} engine={engine} />
```

`ed` is the open deck: its slide, the picked layers and the writes. `engine` reads the deck's fonts, colours and background. With one text layer picked it draws Text, with an image Image, with a shape Shape.
