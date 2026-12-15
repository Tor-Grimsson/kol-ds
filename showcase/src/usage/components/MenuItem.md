# MenuItem

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-atlas` `used-by/kol-branding` `used-by/kol-chess` `used-by/kol-monitor` `used-by/kol-website`
- **Real-world usages found:** 8 across 6 files in 5 apps
- **Weighted inbound:** 19★ across 6 edges — 1×4★ · 5×3★
- **Used in:** kol-atlas, kol-branding, kol-chess, kol-monitor, kol-website
- **Drawn by:** MediaInspector, MediaLibrary, MediaLibraryProvider, MenuDivider, MenuDropdownDivider, MenuDropdownItem, MenuDropdownNest, MenuFlyout, MenuRow, ModuleOscilloscope, which reach kol-foundry, kol-fxr, kol-hq, kol-mirror

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 3 | `kol-website/apps/foundry/src-a/TypefacePageNext.jsx` |
| 3 | 1 | `kol-atlas/apps/workspace/src/components/Tabs.jsx` |
| 3 | 1 | `kol-branding/apps/workspace/src/components/Tabs.jsx` |
| 3 | 1 | `kol-chess/src/database/QueryConsole.jsx` |
| 3 | 1 | `kol-monitor/src/modules/display/OscilloscopeModule.jsx` |
| 3 | 1 | `kol-website/apps/foundry/src/TypefacePageNext.jsx` |

## Import

```jsx
import { MenuItem } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-atlas/apps/workspace/src/components/Tabs.jsx`:

```jsx
<MenuItem label={label} align={align} buttonClassName={`${tabClass(on)} !h-auto !rounded-none !px-0 !text-sm !tracking-normal [font-family:var(--ws-body)] gap-1.5`} panelClassName="min-w-[200px] border border-ws-line py-1 shadow-[0_8px_24px_rgba(0,0,0,.25)]">
```

From `kol-monitor/src/modules/display/OscilloscopeModule.jsx`:

```jsx
<MenuItem label={label} size="xs" caret={false} buttonClassName="uppercase" panelStyle={{ maxHeight: 320, overflowY: 'auto' }}>
```

From `kol-website/apps/foundry/src/TypefacePageNext.jsx`:

```jsx
<MenuItem label={label} to={to} className="hover:opacity-60" />
```

From `kol-chess/src/database/QueryConsole.jsx`:

```jsx
<MenuItem label="Columns">
```

From `kol-website/apps/foundry/src-a/TypefacePageNext.jsx`:

```jsx
<MenuItem label={label} to={to} className="block py-[7.5px] text-[44px] leading-[44px] tracking-[-0.02em]" />
```
