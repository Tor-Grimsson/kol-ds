---
title: Avatar
description: A person or a team as a photo or initials in a disc.
source: packages/component/src/atoms/Avatar.jsx
parts:
  - Avatar
  - AvatarGroup
  - AccountMenu
examples:
  - basic
  - photo
  - dot
  - group
  - with-menu
  - phone-menu
  - upload
tags:
  - domain/components
---

```jsx
import { Avatar, AvatarGroup } from '@kolkrabbi/kol-component'

<Avatar initial="NK" src="/nora.jpg" alt="Nóra" dot />
```

Always pass `initial`. It shows when there is no photo, or when the photo does not load. `square` draws a square with the field's corners, for beside a box of the same height such as a clock.
