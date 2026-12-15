# Graphic

- **Package:** `@kolkrabbi/kol-component`
- **Category:** graphics
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-atlas` `used-by/kol-branding`
- **Real-world usages found:** 21 across 8 files in 2 apps
- **Weighted inbound:** 26★ across 8 edges — 2×4★ · 6×3★
- **Used in:** kol-atlas, kol-branding

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 10 | `kol-atlas/apps/workspace/src/components/brandguide/AnotherCreation.jsx` |
| 4 | 3 | `kol-atlas/apps/manual/src/sections/Elements.jsx` |
| 3 | 2 | `kol-atlas/apps/manual/src/sections/Motion.jsx` |
| 3 | 2 | `kol-branding/packages/kol-styleguide/src/LayoutGuide.jsx` |
| 3 | 1 | `kol-atlas/apps/manual/src/art.jsx` |
| 3 | 1 | `kol-atlas/apps/manual/src/sections/Kit.jsx` |
| 3 | 1 | `kol-atlas/apps/manual/src/sections/Product.jsx` |
| 3 | 1 | `kol-branding/packages/kol-brand/src/svg/AssetLoader.jsx` |

## Import

```jsx
import { Graphic } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-atlas/apps/manual/src/art.jsx`:

```jsx
<Graphic size={layer.size} cover className={cx('size-full', className)}><Live />
```

From `kol-branding/packages/kol-brand/src/svg/AssetLoader.jsx`:

```jsx
<Graphic> pattern, rehomed to kol-brand for
 * the brand marks (logos, wordmark, favicons). It sits in the same folder as
 * the SVGs and globs its siblings (`./*.svg`, `?raw`), injecting the markup so
 * `currentColor` styling works. Nothing is inlined in source — the assets are
 * files, loaded.
 *
 * Name = filename without extension:
 *   kol-wordmark · kol-logomark · kol-lockup-hori · kol-lockup-vert
 *   favicon-kolkrabbi · favicon-kol-ds
 *
 *   import { Asset, ASSET_NAMES } from '@kolkrabbi/kol-brand/svg'
 *   <Asset name="kol-wordmark" className="h-6 w-auto text-fg-88" />
```

From `kol-atlas/apps/manual/src/sections/Elements.jsx`:

```jsx
<Graphic size={item.SIZE} className="md:col-span-7"><item.Component key={name} {...values} />
```

From `kol-atlas/apps/manual/src/sections/Elements.jsx`:

```jsx
<Graphic size={S.SIZE}><S.Component key={S.name} />
```

From `kol-atlas/apps/manual/src/sections/Elements.jsx`:

```jsx
<Graphic size={HERO.SIZE} cover className="size-full"><HERO.Component />
```
