# MediaViewer

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Media
- **Tags:** `family/media` `used-by/kol-branding` `used-by/kol-website`
- **Real-world usages found:** 2 across 2 files in 2 apps
- **Weighted inbound:** 6★ across 2 edges: 2×3★
- **Used in:** kol-branding, kol-website
- **Drawn by:** ColumnBrowser, DocumentIndex, MediaInspector, MediaLibrary, MediaLibraryProvider, which reach kol-fxr, kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-branding/apps/brand/src/document/DocumentLibrary.jsx` |
| 3 | 1 | `kol-website/apps/record/src/components/DashboardMedia.jsx` |

## Import

```jsx
import { MediaViewer } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/apps/brand/src/document/DocumentLibrary.jsx`:

```jsx
<MediaViewer variant="window" files={look.files} index={look.index} onIndex={(index) => setLook({ ...look, index })} onClose={() => setLook(null)} urlOf={urlOf} />
```

From `kol-website/apps/record/src/components/DashboardMedia.jsx`:

```jsx
<MediaViewer variant="window" files={[{ key: url.split('?')[0], url }]} index={0} onIndex={() => {}} onClose={onClose} />
```
