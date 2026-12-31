---
title: HomeRail
description: The rail outside a document: a search, the places, the starred files and the account.
related: [ChassisHome, LeftRail, RailSwitcher, NavRow, MobilePlaces]
source: packages/component/src/organisms/HomeRail.jsx
parts:
  - HomeRail
examples:
  - basic
tags:
  - domain/components
---

```jsx
import { HomeRail } from '@kolkrabbi/kol-component'

<HomeRail title="Home" query={query} onQueryChange={setQuery} items={places} account={{ name: 'Ada Berg', initial: 'A' }} />
```

The places are `items`, and `groups` are titled lists under them. A row's `count` stands at its right and is hidden while its `action` button shows. `starred` is the Starred group; `null` draws none. With `homeMenu` the title opens a menu. `account` is the chip at the foot.
