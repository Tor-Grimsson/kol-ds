# Avatar

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-chess` `used-by/kol-fxr` `used-by/kol-website`
- **Origin:** `kol-fxr/src/editor/ui/HomeRail.jsx#L128-L141`
- **Real-world usages found:** 7 across 4 files in 3 apps
- **Weighted inbound:** 13★ across 4 edges: 1×4★ · 3×3★
- **Used in:** kol-chess, kol-fxr, kol-website
- **Drawn by:** AccountMenu, AppHub, AvatarGroup, HomePhone, HomeRail, MenuList, MobileNotification, MobileSettingsRow, ModalHeader, ScreenActivity, ScreenFile, ScreenLogIn and 4 more, which reach kol-branding, kol-foundry, kol-hq, kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 3 | `kol-fxr/src/editor/mobile/screens/DevMobile.jsx` |
| 3 | 2 | `kol-chess/src/screens/Home.jsx` |
| 3 | 1 | `kol-chess/src/chess/apparatus/ChessPlayerBar.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/content/AuthorLine.jsx` |

## Import

```jsx
import { Avatar } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-chess/src/chess/apparatus/ChessPlayerBar.jsx`:

```jsx
<Avatar initial={initial} size="md" square className="in-data-[density=phone]:h-12 in-data-[density=phone]:w-12" />
```

From `kol-website/apps/web/src/components/content/AuthorLine.jsx`:

```jsx
<Avatar initial={glyph} src={image} alt={name ? `${name}` : ''} size={size} />
```

From `kol-fxr/src/editor/mobile/screens/DevMobile.jsx`:

```jsx
<Avatar size="xs" initial="A" />
```

From `kol-chess/src/screens/Home.jsx`:

```jsx
<Avatar initial={initialsOf(PLAYER)} size="md" data-type-free />
```

From `kol-chess/src/screens/Home.jsx`:

```jsx
<Avatar initial={initialsOf(PLAYER)} size="md" />
```
