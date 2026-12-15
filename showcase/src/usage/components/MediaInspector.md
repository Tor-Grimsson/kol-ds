# MediaInspector

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Media
- **Tags:** `family/media` `used-by/kol-atlas` `used-by/kol-branding`
- **Real-world usages found:** 2 across 2 files in 2 apps
- **Weighted inbound:** 6★ across 2 edges — 2×3★
- **Used in:** kol-atlas, kol-branding
- **Drawn by:** AppItemMenuProvider, which reach kol-fxr, kol-mirror, kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-atlas/apps/workspace/src/components/ImageInspector.jsx` |
| 3 | 1 | `kol-branding/fixtures/media-fixture/src/FileFormats.jsx` |

## Import

```jsx
import { MediaInspector } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/fixtures/media-fixture/src/FileFormats.jsx`:

```jsx
<MediaInspector files={[look]} index={0} onClose={() => setLook(null)} onPrev={() => {}} onNext={() => {}}
          mediaUrl={(key) => client.mediaUrl(key, look.bucket)} downloadUrl={(key) => client.downloadUrl(key, look.bucket)}
          keySet={new Set(look.poster ? [look.poster] : [])} />
```

From `kol-atlas/apps/workspace/src/components/ImageInspector.jsx`:

```jsx
<MediaInspector files={files} index={index} onClose={onClose} onPrev={() => step(-1)} onNext={() => step(1)} mediaUrl={url} downloadUrl={url} showNav={files.length > 1} />
```
