---
aka: [Sign in, Login page, Locked app]
title: SignInPage
description: A locked app's sign-in page. The form stands in a window on a sunken ground.
related: [AppLanding, ModalShell]
source: packages/shell/src/SignInPage.jsx
parts:
  - SignInPage
examples:
  - basic
  - picture
tags:
  - domain/components
---

```jsx
import { SignInPage } from '@kolkrabbi/kol-shell'

<SignInPage connection={connection} allow={['https://record.kolkrabbi.io']} />
```

| Prop | Default | What it does |
|---|---|---|
| `connection` | | The account connection; the page calls `signIn(values)` |
| `allow` | `[]` | The origins `?next=` may return to, beside the page's own |
| `fallback` | `/` | Where to go with no valid `next` |
| `title` | `Sign in` | The window's title |
| `fields` | a password | `[{ id, placeholder, type?, autoComplete? }]` |
| `okLabel` | `Sign in` | The button |
| `footer` | | `{ text, link, href?, onPress? }`, a line under the fields |
| `picture` | | The host's own picture for the ground, a URL. Without it the ground draws dots |

The ground is `--kol-surface-sunken`, darker at its edges. The window is `ModalShell`, still, 360 wide, and as wide as a phone lets it be. An open app uses `WindowSignIn`.
