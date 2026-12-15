# StudioDetail

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-mirror` `used-by/kol-monitor`
- **Real-world usages found:** 9 across 4 files in 2 apps
- **Weighted inbound:** 14★ across 4 edges — 1×5★ · 3×3★
- **Used in:** kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 5 | 3 | `kol-mirror/src/pages/PatchDetailPage.jsx` |
| 3 | 2 | `kol-mirror/src/pages/ModuleDetailPage.jsx` |
| 3 | 2 | `kol-monitor/src/pages/ModuleDetailPage.jsx` |
| 3 | 2 | `kol-monitor/src/pages/PatchDetailPage.jsx` |

## Import

```jsx
import { StudioDetail } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-mirror/src/pages/PatchDetailPage.jsx`:

```jsx
<StudioDetail
        back={{ onClick: goBack }}
        title={preset.name}
        subtitle={`${channels.length} ${channels.length === 1 ? 'channel' : 'channels'}`}
        description={preset.description}
        sections={[
          { label: 'Channels', rows: channels.map((c, i) =>
```

From `kol-monitor/src/pages/ModuleDetailPage.jsx`:

```jsx
<StudioDetail
      back={{ onClick: goBack }}
      title={mod.label}
      subtitle={`${mod.hp}HP — ${mod.u}U — ${cap(mod.category)}`}
      description={mod.description || 'No description yet.'}
      sections={[
        ...(mod.controls ? [{ label: 'Controls', rows: mod.controls.map((c) =>
```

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

From `kol-monitor/src/pages/PatchDetailPage.jsx`:

```jsx
<StudioDetail
      back={{ onClick: goBack }}
      title={titleOf(patchName)}
      subtitle={`${moduleCount} modules, ${connCount} connections`}
      description={patch.description || ''}
      sections={[
        { label: 'Specifications', rows: [{ label: `Modules: ${moduleCount}` }, { label: `Connections:
```

From `kol-mirror/src/pages/ModuleDetailPage.jsx`:

```jsx
<StudioDetail notFound={{ title: 'Module not found', subtitle: id }} />
```
