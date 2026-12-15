# TiltBento

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-website`
- **Real-world usages found:** 7 across 1 files in 1 apps
- **Weighted inbound:** 5★ across 1 edges — 1×5★
- **Used in:** kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 5 | 7 | `kol-website/apps/web/src/components/sections/home/HomeHighlights.jsx` |

## Import

```jsx
import { TiltBento } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-website/apps/web/src/components/sections/home/HomeHighlights.jsx`:

```jsx
<TiltBento
               className="flex-1 self-stretch rounded flex border border-fg-08 justify-end items-start gap-2 overflow-hidden"
               src={`${hlsBase}/hl-malmromur/hls/master.m3u8`}
               poster={`${hlsBase}/hl-malmromur/hl-malromur-still.jpg`}
               title={<>Málrómur</>
```

From `kol-website/apps/web/src/components/sections/home/HomeHighlights.jsx`:

```jsx
<TiltBento
               className="flex-1 self-stretch rounded flex border border-fg-08 justify-start items-end gap-2 overflow-hidden"
               src={`${hlsBase}/hl-radial/hls/master.m3u8`}
               poster={`${hlsBase}/hl-radial/radial-dial-still.png`}
               title={<>Radial Dial</>
```

From `kol-website/apps/web/src/components/sections/home/HomeHighlights.jsx`:

```jsx
<TiltBento
                  className="w-full md:h-[640px] rounded flex border border-fg-08 justify-start items-end gap-2 overflow-hidden"
                  src={`${imgBase}/hl-chess/hl-chess-1200.jpg`}
                  imageClassName="object-cover object-center"
                  title={<>Chess Analysis</>
```

From `kol-website/apps/web/src/components/sections/home/HomeHighlights.jsx`:

```jsx
<TiltBento
                     className="w-full h-full rounded inline-flex border border-fg-08 justify-start items-start gap-2 overflow-hidden"
                     src={`${hlsBase}/hl-trollatunga/hls/master.m3u8`}
                     poster={`${hlsBase}/hl-trollatunga/trollatunga-still-wide.jpg`}
                     title={<>Visuals</>
```

From `kol-website/apps/web/src/components/sections/home/HomeHighlights.jsx`:

```jsx
<TiltBento
                     className="w-full h-full rounded inline-flex border border-fg-08 justify-start items-end gap-2 overflow-hidden"
                     src={`${imgBase}/hl-analytics/hl-analytics-1200.jpg`}
                     title={<>Analytics Dashboard</>
```
