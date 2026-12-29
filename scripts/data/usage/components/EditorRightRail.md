# EditorRightRail

- **Package:** `@kolkrabbi/kol-shell`
- **Category:** flat
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-foundry` `used-by/kol-fxr`
- **Real-world usages found:** 2 across 2 files in 2 apps
- **Weighted inbound:** 6★ across 2 edges: 2×3★
- **Used in:** kol-foundry, kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx` |
| 3 | 1 | `kol-fxr/src/editor/ui/RightRail.jsx` |

## Import

```jsx
import { EditorRightRail } from '@kolkrabbi/kol-shell'
```

## Real usage

From `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx`:

```jsx
<EditorRightRail variant="labs" title={inMotion ? 'Properties' : inEditor ? 'Glyph' : 'Parameters'} meta={target ? `${target} ${unicode(target)}` : '1000 UPM'}
      {...(inMotion && { tabs: [{ value: 'design', label: 'Design' }, { value: 'animate', label: 'Animate' }], tab: propTab, onTab: setPropTab })}>
      {inEditor ? editorRows : inMotion && propTab === 'animate' ? animateRows : <>{!inMotion && drawnRow}{paramGroups}{!inMotion && actionRows}</>
```

From `kol-fxr/src/editor/ui/RightRail.jsx`:

```jsx
<EditorRightRail {...props} />
```
