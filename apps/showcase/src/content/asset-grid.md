---
title: AssetGrid
description: A grid of pictures, or of tiles to pick from.
related: [Output, SwatchStack, Files]
source: packages/component/src/molecules/AssetGrid.jsx
parts:
  - AssetGrid
  - MediaTile
examples:
  - tiles
  - columns
  - search
tags:
  - domain/components
---

```jsx
import { AssetGrid } from '@kolkrabbi/kol-component'

<AssetGrid cols={2} aspect="3/2" value={picked} onPick={(tile) => setPicked(tile.id)}
  tiles={[{ id: 'dawn', label: 'Dawn', preview: <img src={dawn} alt="" /> }]} />
```

With `tiles` it draws the tiles for you, in two, three or four columns that stay the same at every width. `search` puts a field over them, a tile's `group` a heading, and `before` with `after` split its picture in two. With your own `children` the columns fall to two and then one on a narrow screen.
