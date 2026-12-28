# StudioDetail

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-mirror`
- **Real-world usages found:** 5 across 2 files in 1 apps
- **Weighted inbound:** 8★ across 2 edges: 1×5★ · 1×3★
- **Used in:** kol-mirror

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 5 | 3 | `kol-mirror/src/pages/PatchDetailPage.jsx` |
| 3 | 2 | `kol-mirror/src/pages/ModuleDetailPage.jsx` |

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

From `kol-mirror/src/pages/PatchDetailPage.jsx`:

```jsx
<StudioDetail
      back={{ onClick: goBack }}
      title={registry.name}
      subtitle={`${registry.kind}: ${registry.group}`}
      description={registry.detail}
      sections={registry.tags?.length ? [{ label: 'Tags', text: registry.tags.join(', ') }] : []}
      preview={<div className="border border-fg-08 overflow-hidden" style={{ width: '100%', aspectRatio: '16 / 10', borderRadius: 4 }}><PatchOutput entry={registry} />
```

From `kol-mirror/src/pages/ModuleDetailPage.jsx`:

```jsx
<StudioDetail notFound={{ title: 'Module not found', subtitle: id }} />
```

From `kol-mirror/src/pages/PatchDetailPage.jsx`:

```jsx
<StudioDetail notFound={{ title: 'Patch not found', subtitle: id }} />
```

From `kol-mirror/src/pages/ModuleDetailPage.jsx`:

```jsx
<StudioDetail
      back={{ onClick: goBack }}
      title={name}
      subtitle={entry?.group ? `${kind}: ${entry.group}` : kind}
      description={doc?.role || entry?.detail}
      sections={rows.length ? [{ label: 'Controls', rows }] : []}
      /* the front: the real unit, as Create draws it; a preview above it where the repo has one */
      preview={(
        <div className="flex flex-col" style={{ gap: 12 }}>
          {entry?.preview && (
            <div className="border border-fg-08 overflow-hidden" style={{ width: 320, height: 240, borderRadius: 4 }}>
              <ModuleMedia src={entry.preview} contain={front?.kind === 'desk'} />
```
