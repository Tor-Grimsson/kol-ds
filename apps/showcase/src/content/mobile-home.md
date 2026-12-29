---
title: MobileHome
description: The whole screens an app is made of on mobile.
related: [PhoneRail, PhoneScreen, CatalogHome]
source: packages/shell/src/MobileHome.jsx
parts:
  - MobileHome
  - MobileFiles
  - MobileFileList
  - MobileBrowse
  - MobileWork
  - MobileTools
  - MobileStart
examples:
  - mobile-home
  - mobile-files
  - mobile-browse-files
  - mobile-browse-numbers
  - mobile-work
  - mobile-work-tools
  - mobile-start
tags:
  - domain/components
---

```jsx
import { MobileHome } from '@kolkrabbi/kol-shell'

<MobileHome user={user} onAvatar={openSettings} sections={[
  { title: 'Start', presses: [{ label: 'New file', icon: 'plus', onClick: add }] },
  { title: 'Recents', files, onOpen: open, menu: rowsOf },
]} />
```

Five screens. Each is a frame and holds no content of its own: the app says what stands in it and in what order, and can put its own part in any place.

MobileHome is an app's first page. Start is a section of `presses`, big buttons in a stack, and a press with `menu` opens it. Recents is a section of `files`. A section with `content` is the app's own.

MobileFiles is tabs over MobileFileList, the rows Recents has. A row's dots and a long press open the same menu.

MobileBrowse looks through one place: the app's name, the place as a split button and Settings in one row, the search under it, then a row of the app's buttons or the list's own row.

MobileWork is where one thing is made. The picture fills the screen behind the controls and starts below the top row. With `zoom` KOL moves it; without, the app moves its own and says so with `moved`. The controls stand in a `rail`, or as `tools` in a bar.

MobileStart is a name, two big buttons and the files in a rail. It keeps the open folder, the search and the look itself.
