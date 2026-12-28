# ResizableGroup

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** none
- **Tags:** `used-by/kol-branding`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges: 1×3★
- **Used in:** kol-branding

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/layout/studio-layout.jsx` |

## Import

```jsx
import { ResizableGroup } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/apps/brand/src/studiolab/components/layout/studio-layout.jsx`:

```jsx
<ResizableGroup
        id={id}
        groupRef={groupRef}
        onLayoutChanged={save}
        orientation="horizontal"
        className={cn(
          "lg:h-[calc(100dvh-13rem)]! lg:min-h-[560px]",
          "max-lg:h-auto! max-lg:flex-col! max-lg:gap-6 max-lg:overflow-visible! max-lg:pb-16",
          "max-
```
