# Avatar

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-atlas` `used-by/kol-fxr` `used-by/kol-website`
- **Origin:** `kol-fxr/src/editor/ui/HomeRail.jsx#L128-L141`
- **Real-world usages found:** 8 across 3 files in 3 apps
- **Weighted inbound:** 11★ across 3 edges — 2×4★ · 1×3★
- **Used in:** kol-atlas, kol-fxr, kol-website
- **Drawn by:** AccountMenu, AppHub, AuthorLine, HomePhone, HomeRail, MobileNotification, MobileSettingsRow, ModalHeader, ScreenActivity, ScreenFile, ScreenLogIn, ScreenMirror and 3 more, which reach kol-branding, kol-chess, kol-foundry, kol-hq, kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 4 | `kol-atlas/apps/workspace/src/components/brandguide/AnotherCreation.jsx` |
| 4 | 3 | `kol-fxr/src/editor/mobile/screens/DevMobile.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/content/AuthorLine.jsx` |

## Import

```jsx
import { Avatar } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-website/apps/web/src/components/content/AuthorLine.jsx`:

```jsx
<Avatar initial={glyph} src={image} alt={name ? `${name}` : ''} size={size} />
```

From `kol-atlas/apps/workspace/src/components/brandguide/AnotherCreation.jsx`:

```jsx
<Avatar bg="#FCFBFB" polarity="dark" />
```

From `kol-fxr/src/editor/mobile/screens/DevMobile.jsx`:

```jsx
<Avatar size="xs" initial="A" />
```

From `kol-atlas/apps/workspace/src/components/brandguide/AnotherCreation.jsx`:

```jsx
<Avatar bg="#F2E5CB" polarity="dark" />
```

From `kol-atlas/apps/workspace/src/components/brandguide/AnotherCreation.jsx`:

```jsx
<Avatar bg="#750E20" polarity="light" />
```
