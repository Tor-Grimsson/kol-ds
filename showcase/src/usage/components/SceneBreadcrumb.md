# SceneBreadcrumb

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-foundry`
- **Real-world usages found:** 2 across 2 files in 1 apps
- **Weighted inbound:** 6★ across 2 edges — 2×3★
- **Used in:** kol-foundry

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-foundry/tg-tools/kol-typelab/src/lab/views/GlyphWorld.jsx` |
| 3 | 1 | `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx` |

## Import

```jsx
import { SceneBreadcrumb } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-foundry/tg-tools/kol-typelab/src/lab/views/GlyphWorld.jsx`:

```jsx
<SceneBreadcrumb icon="letter-a" name={ch} meta={`${unicode(ch)} · advance ${p.layout.lines[0]?.width ?? 0}`} />
```

From `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx`:

```jsx
<SceneBreadcrumb icon="letter-a" name={focus} meta={`${unicode(focus)} · ${targetGlyph ? `advance ${targetGlyph.advance}` : 'not drawn yet'}`} />
```
