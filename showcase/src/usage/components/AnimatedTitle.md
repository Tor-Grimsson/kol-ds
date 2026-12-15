# AnimatedTitle

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-website`
- **Origin:** `kol-monorepo/apps/web/src/components/animation/AnimatedTitle.jsx#L1-L75`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-website/apps/web/src/components/sections/home/HomeAbout.jsx` |

## Import

```jsx
import { AnimatedTitle } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-website/apps/web/src/components/sections/home/HomeAbout.jsx`:

```jsx
<AnimatedTitle
          title="Design studio & Atelier based in Reykjavík"
          /* `animatedTitle` is load-bearing, not decoration (2026-08-31): the type
           * lives in `styles/animations.css` as `.animatedTitle .animatedWord`, a
           * DESCENDANT selector. The DS AnimatedTitle puts `.animatedWord` on each
           * word but the container only ever gets `containerClass` — without this
           * the rule never matches and every word fell back to ui-sans-serif at
           * 16px, unstyled. */
          containerClass="animatedTitle mb-5 text-center text-auto"
        />
```
