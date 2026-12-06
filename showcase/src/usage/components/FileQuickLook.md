# FileQuickLook

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Real-world usages found:** 5 across 5 files in 3 apps
- **Weighted inbound:** 15★ across 5 edges — 5×3★
- **Used in:** kol-branding, kol-foundry, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-branding/packages/kol-styleguide/src/DocumentLibrary.jsx` |
| 3 | 1 | `kol-foundry/tools/kol-kerner/src/pages/Foundry.jsx` |
| 3 | 1 | `kol-website/apps/record/src/components/DashboardMedia.jsx` |
| 3 | 1 | `kol-website/apps/record/src/folio/FolioDocument.jsx` |
| 3 | 1 | `kol-website/apps/record/src/pages/Bucket.jsx` |

## Import

```jsx
import { FileQuickLook } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/packages/kol-styleguide/src/DocumentLibrary.jsx`:

```jsx
<FileQuickLook files={look.files} index={look.index} onIndex={(index) => setLook({ ...look, index })} onClose={() => setLook(null)} urlOf={urlOf} />
```

From `kol-foundry/tools/kol-kerner/src/pages/Foundry.jsx`:

```jsx
<FileQuickLook files={files} index={Math.min(index, files.length - 1)} onIndex={setIndex} onClose={close} />
```

From `kol-website/apps/record/src/components/DashboardMedia.jsx`:

```jsx
<FileQuickLook files={[{ key: url.split('?')[0], url }]} index={0} onIndex={() => {}} onClose={onClose} />
```

From `kol-website/apps/record/src/folio/FolioDocument.jsx`:

```jsx
<FileQuickLook files={book.originals} index={open} onIndex={setOpen} onClose={() => setOpen(null)} urlOf={urlOf} />
```

From `kol-website/apps/record/src/pages/Bucket.jsx`:

```jsx
<FileQuickLook files={files} index={open} onIndex={setOpen} onClose={() => setOpen(null)} urlOf={(f) => bucketUrl(f.key)} />
```
