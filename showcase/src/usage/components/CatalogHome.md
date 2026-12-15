# CatalogHome

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-fxr`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/pages/Home.jsx` |

## Import

```jsx
import { CatalogHome } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-fxr/src/editor/pages/Home.jsx`:

```jsx
<CatalogHome
      sidebar={!railHidden && (
        /* KOL's HomeRail and SearchPopover (ticket MediaKolboxDrawFromKol); fxr's own is in
           _local/retired/098-kolbox-css-before-media-kolbox/ */
        <HomeRail
          mark={MARK}
          headAction={{ icon: 'bell', label: 'Inbox' }}
          dro
```
