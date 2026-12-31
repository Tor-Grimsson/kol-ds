---
title: MobileHome
description: An app's Home on mobile.
related: [MobileFiles, MobileFileList, MobilePlaces, PhoneRail, PhoneScreen, ChassisHome]
source: packages/shell/src/MobileHome.jsx
parts:
  - MobileHome
examples:
  - mobile-home
tags:
  - domain/components
  - pattern/mobile-screen
  - pattern/home
---

```jsx
import { MobileHome } from '@kolkrabbi/kol-shell'

<MobileHome user={user} onAvatar={openSettings} sections={[
  { title: 'Start', presses: [{ label: 'New file', icon: 'plus', onClick: add }] },
  { title: 'Recents', files, onOpen: open, menu: rowsOf },
]} />
```

It is a frame and holds no content of its own: the app says what stands in it and in what order, and can put its own part in any place.

MobileHome is an app's first page. Start is a section of `presses`, big buttons in a stack, and a press with `menu` opens it. Recents is a section of `files`. A section with `content` is the app's own. A section of `cards` takes a picture's address as `src`, or a node of yours as `media`.
