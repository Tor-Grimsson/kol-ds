# EmptyState

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-fxr`
- **Real-world usages found:** 3 across 1 files in 1 apps
- **Weighted inbound:** 4★ across 1 edges: 1×4★
- **Used in:** kol-fxr
- **Drawn by:** HomePhone, MobileSettingsRow, ScreenActivity, ScreenFile, ScreenLogIn, ScreenMirror, ScreenSearch, ScreenSettings, which reach kol-chess

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 3 | `kol-fxr/src/editor/mobile/screens/DevMobile.jsx` |

## Import

```jsx
import { EmptyState } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/mobile/screens/DevMobile.jsx`:

```jsx
<EmptyState size="phone-sm" icon="folder" title="No files found" description={['Could not find any files associated', 'with this project.']} />
```

From `kol-fxr/src/editor/mobile/screens/DevMobile.jsx`:

```jsx
<EmptyState size="phone" icon="cursor-click" title="Select a frame or component" description={['Click a top-level frame or component on', 'computer to get started.']} />
```

From `kol-fxr/src/editor/mobile/screens/DevMobile.jsx`:

```jsx
<EmptyState size="phone" title="No comments in this page" description={['Give feedback, ask a question, or just', 'leave a note of appreciation. Tap and', 'hold anywhere in the file to leave a', 'comment.']} className="mt-[270px]" />
```
