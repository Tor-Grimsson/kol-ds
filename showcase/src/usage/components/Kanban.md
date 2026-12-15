# Kanban

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Workbox
- **Tags:** `family/workbox` `used-by/kol-website`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-website/apps/record/src/components/DashboardCapture.jsx` |

## Import

```jsx
import { Kanban } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-website/apps/record/src/components/DashboardCapture.jsx`:

```jsx
<Kanban
        columns={COLUMNS}
        cards={kanban}
        onMove={onMove}
        externalType={INBOX_TYPE}
        onExternalDrop={onExternalDrop}
        renderCard={(c) => (
          <>
            {c.media && <MediaThumb url={c.media} onOpen={setViewer} />
```
