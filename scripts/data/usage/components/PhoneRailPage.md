# PhoneRailPage

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** none
- **Tags:** `used-by/kol-monitor`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges: 1×3★
- **Used in:** kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-monitor/src/pages/PatchPage.jsx` |

## Import

```jsx
import { PhoneRailPage } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-monitor/src/pages/PatchPage.jsx`:

```jsx
<PhoneRailPage title={saved ? 'My files' : 'Library'} onClose={() => setChoosing(false)}><div className="-mx-(--kol-phone-margin)"><MobileFileList files={list.map((f) => rowOf(f, saved ? f.fileType : shippedType(f)))} onOpen={(r) => go(r.file)} />
```
