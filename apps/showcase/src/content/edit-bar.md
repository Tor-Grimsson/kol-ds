---
title: EditBar
description: A font's glyphs in the left rail of the type screen, as a grid or a list.
related: [GlyphCell, TypeScreenChrome, RailResizeSplit]
source: packages/component/src/organisms/LeftBar.jsx
parts:
  - EditBar
examples:
  - basic
tags:
  - domain/components
---

```jsx
import { EditBar } from '@kolkrabbi/kol-component'

<EditBar list={glyphs} tiles={tiles} params={params} view={view} onView={setView} search={query} onSearch={setQuery} live={char} onPress={open} />
```

`list` is the glyphs and `tiles` their outlines by character. The head has a search and a switch between the grid and the list. `live` is the open glyph. With `layers` the glyphs share the rail's height with them.
