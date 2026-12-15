# ActionButton

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-branding` `used-by/kol-mirror` `used-by/kol-monitor`
- **Real-world usages found:** 4 across 3 files in 3 apps
- **Weighted inbound:** 9★ across 3 edges — 3×3★
- **Used in:** kol-branding, kol-mirror, kol-monitor
- **Drawn by:** AppItemMenuProvider, CatalogPage, CopyButton, MediaInspector, MediaLibrary, MediaLibraryProvider, StudioCreate, StudioCreateAction, which reach kol-atlas, kol-chess, kol-fxr, kol-hq, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-branding/packages/kol-deck/src/DeckEditor.jsx` |
| 3 | 1 | `kol-mirror/src/components/hall-of-mirrors/PatchTableOverlay.jsx` |
| 3 | 1 | `kol-monitor/src/overlays/PatchTableOverlay.jsx` |

## Import

```jsx
import { ActionButton } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/packages/kol-deck/src/DeckEditor.jsx`:

```jsx
<ActionButton chrome="inline" size="sm" icon="copy" label="Duplicate slide" onAction={() => duplicateSlideAt(i)} />
```

From `kol-mirror/src/components/hall-of-mirrors/PatchTableOverlay.jsx`:

```jsx
<ActionButton chrome="inline" size="sm" icon="x" confirmIcon="x" label={`Remove ${fromLabel(c.from)} to ${toLabel(c.to)}`} onAction={() => onApply(removeCable(patch, c))} />
```

From `kol-monitor/src/overlays/PatchTableOverlay.jsx`:

```jsx
<ActionButton chrome="inline" size="sm" icon="x" confirmIcon="x" label="Remove cable" onAction={() => removeConnection(c.toModuleId, c.toPort)} />
```

From `kol-branding/packages/kol-deck/src/DeckEditor.jsx`:

```jsx
<ActionButton chrome="inline" size="sm" icon="trash" confirmIcon="check" label="Remove" confirmLabel="Removed" onAction={() => remove(i)} />
```
