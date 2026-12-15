# AppLanding

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-fxr`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/landing/Landing.jsx` |

## Import

```jsx
import { AppLanding } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-fxr/src/landing/Landing.jsx`:

```jsx
<AppLanding {...LANDING.page} mark={mark} headerAction={{ label: 'Sign in', onClick: signIn }}
      actions={[{ label: 'Try the demo', primary: true, onClick: tryDemo, 'data-try-demo': true }, { label: 'Sign in', onClick: signIn }]}>
      {signingIn && <Suspense fallback={null}><SignIn onClose={closeSignIn} />
```
