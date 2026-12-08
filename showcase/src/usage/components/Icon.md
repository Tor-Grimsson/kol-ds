# Icon

- **Package:** `@kolkrabbi/kol-icons`
- **Category:** flat
- **Real-world usages found:** 278 across 132 files in 9 apps
- **Weighted inbound:** 433★ across 132 edges — 3×5★ · 31×4★ · 98×3★
- **Used in:** kol-atlas, kol-branding, kol-chess, kol-foundry, kol-fxr, kol-hq, kol-mirror, kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 5 | 4 | `kol-atlas/apps/workspace/src/components/brandguide/ac/DeckShell.jsx` |
| 5 | 3 | `kol-atlas/apps/website/src/site/dashboard/shell/LeftRail.jsx` |
| 5 | 3 | `kol-atlas/apps/website/src/site/docs/shell/LeftRail.jsx` |
| 4 | 10 | `kol-website/apps/record/src/folio/FolioWrite.jsx` |
| 4 | 8 | `kol-monitor/src/pages/dev/ModuleDesignPage.jsx` |
| 4 | 7 | `kol-atlas/apps/website/src/site/pages/Docs.jsx` |
| 4 | 7 | `kol-website/apps/record/src/folio/EditorChrome.jsx` |
| 4 | 6 | `kol-fxr/src/editor/shell/windows/WindowMediaPicker.jsx` |
| 4 | 5 | `kol-atlas/apps/website/src/site/dashboard/shell/TopRail.jsx` |
| 4 | 5 | `kol-atlas/apps/website/src/site/docs/blocks/Blocks.jsx` |
| 4 | 5 | `kol-fxr/src/editor/pages/Home.jsx` |
| 4 | 5 | `kol-fxr/src/editor/randomiser/RailRandomiser.jsx` |
| … | | _120 more_ |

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

From `kol-fxr/src/monitor/modules/math/QuadVCAModule.jsx`:

```jsx
<Icon name="caret-down" size={8} style={{
                color: 'var(--kol-fg-24)',
                position: 'absolute', bottom: -10, left: '50%', transform: 'translateX(-50%)',
              }} />
```

From `kol-monitor/src/modules/math/QuadVCAModule.jsx`:

```jsx
<Icon name="caret-right" size={8} style={{
                  color: 'var(--kol-fg-24)',
                  position: 'absolute', right: -14, top: '50%', transform: 'translateY(-50%)',
                }} />
```

From `kol-atlas/apps/website/src/site/components/FeatureList.jsx`:

```jsx
<Icon name={it.icon} size={22} className="mt-0.5 text-ink-body transition-colors group-hover:text-accent-default group-focus-visible:text-accent-default" />
```

From `kol-foundry/tg-media/repos/typelab-ref/prototypo/app/scripts/components/account/account-manage-sub-users.components.jsx`:

```jsx
<Icon className="manage-sub-users-icon" name="sub-account-pending" />
```
