# StudioCreate

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-mirror` `used-by/kol-monitor`
- **Real-world usages found:** 2 across 2 files in 2 apps
- **Weighted inbound:** 6★ across 2 edges — 2×3★
- **Used in:** kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-mirror/src/pages/CreatePage.jsx` |
| 3 | 1 | `kol-monitor/src/pages/CreatePage.jsx` |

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

From `kol-monitor/src/pages/CreatePage.jsx`:

```jsx
<StudioCreate
        header={{ title: caseName, subtitle: caseDescription, onTitleChange: setCaseName, onSubtitleChange: setCaseDescription }}
        parts={modules}
        partGroups={MODULE_FILTER_GROUPS}
        toCard={partCard}
        onPlace={(f) =>
```
