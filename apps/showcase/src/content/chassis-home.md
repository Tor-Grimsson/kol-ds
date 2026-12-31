---
title: ChassisHome
description: An app's first screen: a rail of places beside a list of its files.
related: [ChassisEditor, HomeRail, FilesList, MobileHome, Rating]
was: [CatalogHome]
source: packages/shell/src/ChassisHome.jsx
parts:
  - ChassisHome
examples:
  - whole
  - photos
tags:
  - domain/components
  - pattern/home
---

```jsx
import { BrowserTopBar, ChassisHome } from '@kolkrabbi/kol-shell'

<ChassisHome sidebar={rail} topBar={<BrowserTopBar crumbs={['Recents']} actions={create} />}
  controls={{ filters, sort }} columns={columns} cards={files} />
```

The example is one Home with every region filled. Copy it whole and change what is in each region, never where the regions are.

| Region | KOL part | What never goes in |
|---|---|---|
| Rail | `HomeRail` | A second rail beside it, a control that changes the page |
| Top bar | `BrowserTopBar` | Filters, settings, a search of everything |
| List row | `controls`, with `lead` at its left | A search field, a create button |
| Files | `cards`, their columns in `columns` | A setting |

A place that is a list over the files, such as Recents, Drafts or Trash, has no `title`: its name stands in the top bar, and the row of filters stands over the list. Inside a folder, pass the folder's name as `title`: it is drawn large, with the filters at its right. `listTop` sets the row by hand.

Home starts as a list and draws the grid and list switch itself. `view="grid"` starts it as a grid. What a person picks is kept in the browser under `viewKey`, the app's name unless set, and wins the next time.

On the grid a cover fills a 16 by 9 place. `fit="contain"` shows the whole picture with 8 round it, and `coverRatio` is the shape of the place. A card's `foot` is a row of controls 24 high under its name; the list does not draw it.
