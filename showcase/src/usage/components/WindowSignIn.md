# WindowSignIn

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-fxr` `used-by/kol-website`
- **Real-world usages found:** 2 across 2 files in 2 apps
- **Weighted inbound:** 6★ across 2 edges — 2×3★
- **Used in:** kol-fxr, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/app/SettingsHost.jsx` |
| 3 | 1 | `kol-website/apps/media/src/App.jsx` |

## Import

```jsx
import { WindowSignIn } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-website/apps/media/src/App.jsx`:

```jsx
<WindowSignIn title="Sign in" okLabel="Sign in" onClose={() => setAsking(false)}
          fields={[{ id: 'password', placeholder: 'Password', type: 'password', autoComplete: 'current-password' }]}
          onSubmit={async (values) => { await signIn(values); setAsking(false); }} />
```

From `kol-fxr/src/editor/app/SettingsHost.jsx`:

```jsx
<WindowSignIn onClose={close} start={open.side} />
```
