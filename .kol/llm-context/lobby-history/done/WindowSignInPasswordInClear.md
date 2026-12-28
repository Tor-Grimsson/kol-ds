# WindowSignInPasswordInClear — `WindowSignIn` draws a password field as plain text

**Staged:** 2026-12-26, from a kol-monitor session (plan 22, the whole app on the Chassis)

---

## The problem, in one case

kol-shell 0.181.0, `src/WindowSignIn.jsx`. A field handed as `{ id: 'password', placeholder: 'Password', type: 'password' }` is drawn with no `type` at all:

```jsx
const Field = f.type === 'password' ? Input : Input
<Field … {...(f.type === 'password' ? {} : { type: f.type ?? 'text' })} />
```

Both arms of the first line are `Input`, and the second line drops `type` exactly when it is `password`. The rendered element is `<input>` with no type, so what is typed shows in clear and the browser offers no password manager. Seen in kol-monitor's sign-in window on 2026-12-26: `document.querySelector('input[type="password"]')` finds nothing while the window is open.

## The fix

Pass `type="password"` through, or use the password input the first line was meant to pick.

## Definition of done

- [x] a `type: 'password'` field in `WindowSignIn` renders `input[type="password"]`
- [x] the version returned to kol-monitor

## ✅ RESOLUTION — 2026-12-26

**kol-shell 0.182.0**, on npm.

A field with `type: 'password'` is `input[type="password"]` with its eye. Read in a browser with the window open, in dark and light.

The published tarball was unpacked once and matches the source.
