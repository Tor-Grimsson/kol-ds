# StudioDetail

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Real-world usages found:** 6 across 4 files in 2 apps
- **Weighted inbound:** 12★ across 4 edges — 4×3★
- **Used in:** kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-mirror/src/pages/ModuleDetailPage.jsx` |
| 3 | 2 | `kol-mirror/src/pages/PatchDetailPage.jsx` |
| 3 | 1 | `kol-monitor/src/pages/ModuleDetailPage.jsx` |
| 3 | 1 | `kol-monitor/src/pages/PatchDetailPage.jsx` |

## Import

```jsx
import { StudioDetail } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-mirror/src/pages/PatchDetailPage.jsx`:

```jsx
<StudioDetail
      back={{ onClick: goBack }}
      title={registry.name}
      subtitle={`${registry.kind} — ${registry.group}`}
      description={registry.detail}
      sections={registry.tags?.length ? [{ label: 'Tags', text: registry.tags.join(', ') }] : []}
      preview={<div className="border border-fg-08 overflow-hidden" style={{ width: '100%', aspectRatio: '16 / 10', borderRadius: 4 }}><PatchOutput entry={registry} />
```

From `kol-monitor/src/pages/ModuleDetailPage.jsx`:

```jsx
<StudioDetail notFound={{ title: 'Module not found', subtitle: moduleType }} />
```

From `kol-mirror/src/pages/ModuleDetailPage.jsx`:

```jsx
<StudioDetail notFound={{ title: 'Module not found', subtitle: id }} />
```

From `kol-mirror/src/pages/PatchDetailPage.jsx`:

```jsx
<StudioDetail notFound={{ title: 'Patch not found', subtitle: id }} />
```

From `kol-monitor/src/pages/PatchDetailPage.jsx`:

```jsx
<StudioDetail notFound={{ title: 'Patch not found', subtitle: patchName }} />
```
