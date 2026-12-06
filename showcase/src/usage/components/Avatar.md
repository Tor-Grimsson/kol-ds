# Avatar

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Real-world usages found:** 13 across 9 files in 3 apps
- **Weighted inbound:** 28★ across 9 edges — 1×4★ · 8×3★
- **Used in:** kol-atlas, kol-fxr, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 4 | `kol-atlas/apps/workspace/src/components/brandguide/AnotherCreation.jsx` |
| 3 | 2 | `kol-fxr/src/editor/ui/HomeRail.jsx` |
| 3 | 1 | `kol-fxr/src/editor/mobile/MobileNotification.jsx` |
| 3 | 1 | `kol-fxr/src/editor/mobile/MobilePlanRow.jsx` |
| 3 | 1 | `kol-fxr/src/editor/mobile/MobileProfileRow.jsx` |
| 3 | 1 | `kol-fxr/src/editor/mobile/screens/DevMobile.jsx` |
| 3 | 1 | `kol-fxr/src/editor/mobile/screens/HomePhone.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/windows/Profile.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/content/AuthorLine.jsx` |

## Import

```jsx
import { Avatar } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/mobile/MobileNotification.jsx`:

```jsx
<Avatar size="xs" initial={initial} src={picture ?? undefined} />
```

From `kol-website/apps/web/src/components/content/AuthorLine.jsx`:

```jsx
<Avatar initial={glyph} src={image} alt={name ? `${name}` : ''} size={size} />
```

From `kol-atlas/apps/workspace/src/components/brandguide/AnotherCreation.jsx`:

```jsx
<Avatar bg="#FCFBFB" polarity="dark" />
```

From `kol-fxr/src/editor/mobile/screens/HomePhone.jsx`:

```jsx
<Avatar size="xs" initial={initial} src={user?.picture ?? undefined} />
```

From `kol-fxr/src/editor/shell/windows/Profile.jsx`:

```jsx
<Avatar size="sm" initial="" src={account.avatar} alt={account.name} removeLabel="Remove picture" onRemove={() => run(() => updateAccount({ avatar: null }))} />
```
