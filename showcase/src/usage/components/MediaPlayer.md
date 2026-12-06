# MediaPlayer

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Real-world usages found:** 2 across 2 files in 2 apps
- **Weighted inbound:** 6★ across 2 edges — 2×3★
- **Used in:** kol-fxr, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/writer/Media.jsx` |
| 3 | 1 | `kol-website/apps/record/src/folio/Media.jsx` |

## Import

```jsx
import { MediaPlayer } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/writer/Media.jsx`:

```jsx
<MediaPlayer variant={kind} src={href} ext={href.split(/[?#]/)[0].split('.').pop()} preload={kind === 'video' ? 'metadata' : 'none'} className={kind === 'video' ? 'w-full overflow-hidden rounded-lg' : 'w-full'} />
```

From `kol-website/apps/record/src/folio/Media.jsx`:

```jsx
<MediaPlayer variant={kind} src={href} ext={href.split(/[?#]/)[0].split('.').pop()} preload={kind === 'video' ? 'metadata' : 'none'} className={kind === 'video' ? 'w-full overflow-hidden rounded-[8px]' : 'w-full'} />
```
