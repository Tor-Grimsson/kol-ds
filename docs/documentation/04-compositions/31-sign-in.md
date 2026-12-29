---
title: Sign-in
type: reference
status: active
created: 2026-12-15
updated: 2026-12-29
description: One sign-in for every app
aliases:
  - sign in
  - sign out
  - locked app
  - account connection
covers:
  - the account connection every app hands its shell
  - which look when, a locked app or an open one
  - the behaviour every sign-in and sign-out keeps
  - the checklist an app's server passes
sources:
  - packages/shell/src/connection.js
  - packages/shell/src/SignInPage.jsx
  - packages/shell/src/WindowSignIn.jsx
  - packages/shell/src/AccountForm.jsx
  - packages/media-client/src/index.js
tags:
  - domain/compositions
  - domain/app-shell
related:
  - "[[16-app-anatomy|App anatomy]]"
  - "[[29-chassis|Chassis]]"
---

# Sign-in

Every app signs in the same way. It hands its shell one account connection, shows one of two looks, and keeps one behaviour. Each app still owns its passwords and sessions on its own server; the server passes the checklist at the end.

## The connection

```js
{ session(), signIn(values), signOut(), signInUrl(next) }
```

| Call | Answers | Rule |
|---|---|---|
| `session()` | `{ signedIn, name?, email?, picture? }` | signed out is an answer, never a throw |
| `signIn(values)` | anything; the shell reads `session()` after | `values` are the form's: `{ password }`, or `{ email, password }`. A throw's `message` shows in the form |
| `signOut()` | anything | awaits the server; throws when the server did not sign out |
| `signInUrl(next)` | a URL | the app's sign-in page, returning to `next` |

The typedef is `AccountConnection` in kol-shell's `connection.js`. kol-media-client's client (0.8.0) is one: `signIn` takes the form's values, a bare string still being a password, and `signOut` throws `HTTP <status>` on a non-OK answer.

## Looks

| The app | The look | Part |
|---|---|---|
| Locked: nothing shows until you are in (record, Atlas) | the app redirects to its sign-in page | `SignInPage` |
| Open: it works signed out, signing in adds to it (media, fxr) | a window over the app | `WindowSignIn` |

Never `modal.prompt` for a password: it is a one-line box with no field type, no password manager and no place for an error. `AppClassic`'s library sync still asks with `modal.prompt`; it moves to `WindowSignIn`.

## The parts

| Part | Package | What it does |
|---|---|---|
| `SignInPage` | kol-shell | The whole screen on the app's ground, `AccountForm` in its middle. Props: `connection`, `allow` (origins), `fallback` (default `/`), the form's `title`, `fields`, `okLabel`, `footer`; a password field by default. Reads `?next=`, signs in through `connection.signIn(values)`, shows errors in the form, then goes to `safeNext(next, allow, fallback)` |
| `WindowSignIn` | kol-shell | The sign-in window: the same form data in a movable dialog, on mobile a rail from the foot, as tall as its form. A field with `type: 'password'` is a password input, with the eye that shows what was typed |
| `useSession(connection)` | kol-shell | `{ session, error, signIn, signOut, lapse, refresh }`. `session` is null until the first read answers |
| `safeNext(next, allow, fallback)` | kol-shell | `next` when it is a same-origin path (`/x`, never `//x`) or a URL on this page's origin or one in `allow`; else `fallback` |

```jsx
import { SignInPage, WindowSignIn, useSession } from '@kolkrabbi/kol-shell'
import { createMediaClient } from '@kolkrabbi/kol-media-client'

const connection = createMediaClient({ buckets: true })

<SignInPage connection={connection} allow={['https://record.kolkrabbi.io']} />

const { session, error, signIn, signOut, lapse } = useSession(connection)
<WindowSignIn title="Sign in" fields={[{ id: 'password', placeholder: 'Password', type: 'password' }]} okLabel="Sign in" onSubmit={signIn} onClose={close} />
```

## The behaviour

| Moment | What happens |
|---|---|
| Sign in | `signIn(values)` throws for the form to show; on success the page returns to `next` when `safeNext` allows it, else `fallback` |
| Sign out | `signOut()` awaits the server. On failure it sets `error`, keeps the session and answers false; the app shows `error` and does not reload |
| A session lapses mid-use | when a request answers signed out, the app calls `lapse()`: the page goes to `signInUrl(location.href)` and comes back after |
| `next` | only a same-origin path or an allowed origin; anything else goes to `fallback` |

## Server checklist

Each app owns its passwords and sessions. Its server passes all five:

1. The login route answers a preflight (`OPTIONS`) for callers on another origin.
2. CORS is credentialed and names exact origins (`Access-Control-Allow-Credentials: true`, never `*` with a cookie).
3. The session cookie is `Secure; SameSite=None` on the shared domain.
4. `next` is checked against the allowlist on the server too.
5. Sign-out works from another origin: the DELETE (or POST) passes the preflight and answers non-OK when it did not sign out.

## Related

- [[16-app-anatomy|App anatomy]]: `signIn` on the Hub.
- [[29-chassis|Chassis]]: where the window opens in an app with a Home.
