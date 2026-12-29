---
aka: [AspectRatio, Aspect Ratio]
title: Media
description: Plays a video or a sound with a tight bar, and shows any file in a Quick Look window.
was: [MediaPlayer]
related: [Files, Carousel]
source: packages/component/src/molecules/MediaPlayer.jsx
parts:
  - MediaPlayer
  - PlaybackBar
  - QuickLookFrame
  - MediaViewer
examples:
  - basic
  - quick-look
  - quick-look-files
  - docked
  - audio
  - playback-bar
  - tiles
tags:
  - domain/components
---

```jsx
import { MediaPlayer } from '@kolkrabbi/kol-component'

<MediaPlayer src="/clip.mp4" poster="/clip.jpg" />
```

It opens paused and never plays on its own. Press the video to play or pause it. The bar is drawn after QuickTime's: the buttons close together, the timeline taking the rest.

Give it a `frame` and it plays in a Quick Look window. MediaViewer with `variant="window"` opens that window over a list of files, a picture, a video, a sound or a page, and steps through them.

Every kind of file it can show, with a sample of each, is on [File types](/products/media#file-types).
