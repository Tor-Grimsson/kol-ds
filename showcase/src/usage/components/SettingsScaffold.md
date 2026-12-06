# SettingsScaffold

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Real-world usages found:** 2 across 2 files in 2 apps
- **Weighted inbound:** 6★ across 2 edges — 2×3★
- **Used in:** kol-chess, kol-foundry

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-chess/src/SettingsPage.jsx` |
| 3 | 1 | `kol-foundry/tools/kol-kerner/src/pages/Settings.jsx` |

## Import

```jsx
import { SettingsScaffold } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-chess/src/SettingsPage.jsx`:

```jsx
<SettingsScaffold
      tabs={TABS}
      defaultTab="settings"
      header={{ voice: 'mono', size: 'sm' }}
      themeToggle={<ThemeToggle variant="button" fill="subtle" size="sm" label={false} />
```

From `kol-foundry/tools/kol-kerner/src/pages/Settings.jsx`:

```jsx
<SettingsScaffold themeToggle={<ThemeToggle />
```
