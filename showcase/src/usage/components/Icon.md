# Icon

- **Package:** `@kolkrabbi/kol-icons`
- **Category:** flat
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-atlas` `used-by/kol-branding` `used-by/kol-chess` `used-by/kol-foundry` `used-by/kol-fxr` `used-by/kol-hq` `used-by/kol-mirror` `used-by/kol-monitor` `used-by/kol-website`
- **Real-world usages found:** 172 across 86 files in 9 apps
- **Weighted inbound:** 281★ across 86 edges — 3×5★ · 17×4★ · 66×3★
- **Used in:** kol-atlas, kol-branding, kol-chess, kol-foundry, kol-fxr, kol-hq, kol-mirror, kol-monitor, kol-website
- **Drawn by:** ModuleAttenuator, ModuleQuadVCA, SettingsAccount

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 5 | 7 | `kol-atlas/apps/website/src/site/components/CardDrawing.jsx` |
| 5 | 4 | `kol-atlas/apps/workspace/src/components/brandguide/ac/DeckShell.jsx` |
| 5 | 3 | `kol-atlas/apps/website/src/site/docs/shell/LeftRail.jsx` |
| 4 | 8 | `kol-monitor/src/pages/dev/ModuleDesignPage.jsx` |
| 4 | 7 | `kol-atlas/apps/website/src/site/pages/Docs.jsx` |
| 4 | 6 | `kol-fxr/src/editor/pages/Home.jsx` |
| 4 | 5 | `kol-atlas/apps/website/src/site/dashboard/shell/TopRail.jsx` |
| 4 | 5 | `kol-atlas/apps/website/src/site/docs/blocks/Blocks.jsx` |
| 4 | 5 | `kol-mirror/src/components/hall-of-mirrors/RecorderUnit.jsx` |
| 4 | 4 | `kol-atlas/apps/website/src/site/dashboard/Overview.jsx` |
| 4 | 4 | `kol-atlas/apps/website/src/site/dashboard/layouts.jsx` |
| 4 | 4 | `kol-atlas/apps/website/src/site/dashboard/parts.jsx` |
| … | | _74 more_ |

## Import

```jsx
import { Icon } from '@kolkrabbi/kol-icons'
```

## Real usage

From `kol-branding/packages/kol-styleguide/src/CardLogo.jsx`:

```jsx
<Icon>/svg nodes.
 *
 *   import { CardLogo } from '@kolkrabbi/kol-styleguide'
 *   import { Asset } from '@kolkrabbi/kol-brand/svg'
 *   <CardLogo
 *     caption="Logomark"
 *     aspect="1 / 1"
 *     logo={<Asset name="kol-logomark" />
```

From `kol-monitor/src/modules/math/QuadVCAModule.jsx`:

```jsx
<Icon name="caret-down" size={8} style={{
                color: 'var(--kol-fg-24)',
                position: 'absolute', bottom: -10, left: '50%', transform: 'translateX(-50%)',
              }} />
```

From `kol-website/apps/metric/src/dashboard/CalendarIcon.jsx`:

```jsx
<Icon name="calendar"> once it ships. */
const CalendarIcon = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="4.5" width="18" height="16.5" rx="2" />
```

From `kol-atlas/apps/website/src/site/components/CardDrawing.jsx`:

```jsx
<Icon name={icon} className="text-accent-default" />
```

From `kol-foundry/tg-media/repos/typelab-ref/prototypo/app/scripts/components/account/account-manage-sub-users.components.jsx`:

```jsx
<Icon className="manage-sub-users-icon" name="sub-account-pending" />
```
