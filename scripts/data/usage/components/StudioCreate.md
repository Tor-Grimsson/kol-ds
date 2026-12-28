# StudioCreate

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-mirror`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges: 1×3★
- **Used in:** kol-mirror

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-mirror/src/pages/CreatePage.jsx` |

## Import

```jsx
import { StudioCreate } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-mirror/src/pages/CreatePage.jsx`:

```jsx
<StudioCreate
        header={{ title: mixerName, subtitle: mixerDescription, onTitleChange: setMixerName, onSubtitleChange: setMixerDescription }}
        parts={addable}
        partGroups={MODULE_FILTER_GROUPS}
        toCard={partCard}
        onPlace={(f) =>
```
