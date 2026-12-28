# MenuItem

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-branding` `used-by/kol-website`
- **Real-world usages found:** 5 across 3 files in 2 apps
- **Weighted inbound:** 10★ across 3 edges: 1×4★ · 2×3★
- **Used in:** kol-branding, kol-website
- **Drawn by:** MediaInspector, MediaLibrary, MediaLibraryProvider, ModuleOscilloscope, which reach kol-fxr, kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 3 | `kol-website/apps/foundry/src-a/TypefacePageNext.jsx` |
| 3 | 1 | `kol-branding/apps/workspace/src/components/Tabs.jsx` |
| 3 | 1 | `kol-website/apps/foundry/src/TypefacePageNext.jsx` |

## Import

```jsx
import { MenuItem } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/apps/workspace/src/components/Tabs.jsx`:

```jsx
<MenuItem label={label} align={align} buttonClassName={`${tabClass(on)} !h-auto !rounded-none !px-0 !text-sm !tracking-normal [font-family:var(--ws-body)] gap-1.5`} panelClassName="min-w-[200px] border border-ws-line py-1 shadow-[0_8px_24px_rgba(0,0,0,.25)]">
```

From `kol-website/apps/foundry/src/TypefacePageNext.jsx`:

```jsx
<MenuItem label={label} to={to} className="hover:opacity-60" />
```

From `kol-website/apps/foundry/src-a/TypefacePageNext.jsx`:

```jsx
<MenuItem label={label} to={to} className="block py-[7.5px] text-[44px] leading-[44px] tracking-[-0.02em]" />
```

From `kol-website/apps/foundry/src-a/TypefacePageNext.jsx`:

```jsx
<MenuItem label={label} to={to} className="block text-[18px] leading-[18px] tracking-[-0.02em]" />
```
