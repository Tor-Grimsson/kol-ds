---
aka: [Landing page, Signed-out page, Home page, Hero]
title: AppLanding
description: An app's signed-out page, in four variants. Window (A) is shown first.
related: [CatalogHome, SignInPage, TerminalWindow, SectionSplit]
source: packages/shell/src/AppLanding.jsx
parts:
  - AppLanding
examples:
  - window
  - stage
  - sentence
  - split
tags:
  - domain/components
---

```jsx
import { AppLanding } from '@kolkrabbi/kol-shell'

<AppLanding variant="stage" name="Harbour" mark={mark} title="Maps of the coast, drawn from the tide." lede={lede}
  headerAction={{ label: 'Sign in', onClick: signIn }} actions={[{ label: 'Try the demo', primary: true, onClick: demo }]}
  stage={<Piece />} footer="Made by Kolkrabbi." />
```

Use Stage (B) for most apps. Window (A) is for work that is best seen large, Sentence (C) for an app that makes several things at once, and Split (D) for an app that has to show its screens.

Window, Stage and Sentence are one screen and nothing scrolls. The title takes the largest step of the type ramp that leaves room for everything, and the piece keeps a third of the height or more.

`stage` is the piece: one node that fills its box and answers the mouse, a finger and the keys itself. A terminal program goes in as `<TerminalWindow program={program} frameless />`.

`command` puts a command with a copy button in place of the action.
