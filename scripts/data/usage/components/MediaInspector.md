# MediaInspector

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Media
- **Tags:** `family/media` `used-by/kol-branding`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges: 1×3★
- **Used in:** kol-branding
- **Drawn by:** AppItemMenuProvider, which reach kol-mirror

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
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
