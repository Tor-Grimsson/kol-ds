# ThemeToggle

- **Package:** `@kolkrabbi/kol-framework`
- **Category:** framework
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-atlas` `used-by/kol-branding` `used-by/kol-chess` `used-by/kol-mirror` `used-by/kol-monitor` `used-by/kol-website`
- **Origin:** `kol-framework/src/ThemeToggle.jsx#L47-L166 · kol-framework/src/theme.js#L12-L54`
- **Real-world usages found:** 11 across 11 files in 6 apps
- **Weighted inbound:** 33★ across 11 edges — 11×3★
- **Used in:** kol-atlas, kol-branding, kol-chess, kol-mirror, kol-monitor, kol-website
- **Drawn by:** HubSettingsRail, ShellHeader, SideNav, TakeoverMenu, which reach kol-fxr, kol-hq

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-atlas/apps/workspace/src/components/Header.jsx` |
| 3 | 1 | `kol-atlas/apps/workspace/src/components/Shell.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/stationery/App.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/layout/app-shell.jsx` |
| 3 | 1 | `kol-branding/apps/workspace/src/components/Header.jsx` |
| 3 | 1 | `kol-branding/apps/workspace/src/components/Shell.jsx` |
| 3 | 1 | `kol-chess/src/SettingsPage.jsx` |
| 3 | 1 | `kol-mirror/src/components/mirror/StudioRail.jsx` |
| 3 | 1 | `kol-monitor/src/pages/StagePage.jsx` |
| 3 | 1 | `kol-website/apps/foundry/src-c/components/layout/website/TakeoverMenu.jsx` |
| 3 | 1 | `kol-website/apps/record/src/brand/pages/IconsGallery.jsx` |

## Import

```jsx
import { ThemeToggle } from '@kolkrabbi/kol-framework'
```

## Real usage

From `kol-atlas/apps/workspace/src/components/Header.jsx`:

```jsx
<ThemeToggle label={false} className="mt-1 shrink-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 focus-within:opacity-100 [@media(hover:none)]:opacity-100 max-md:hidden" />
```

From `kol-branding/apps/brand/src/stationery/App.jsx`:

```jsx
<ThemeToggle fill="none" label={false} size="sm" />
```

From `kol-chess/src/SettingsPage.jsx`:

```jsx
<ThemeToggle variant="button" fill="subtle" size="sm" label={false} />
```

From `kol-website/apps/record/src/brand/pages/IconsGallery.jsx`:

```jsx
<ThemeToggle variant="button" tone="sunken" size="sm" label={false} fill="subtle" />
```

From `kol-mirror/src/components/mirror/StudioRail.jsx`:

```jsx
<ThemeToggle label={false} />
```
