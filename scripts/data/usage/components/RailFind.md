# RailFind

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-fxr`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges: 1×3★
- **Used in:** kol-fxr
- **Drawn by:** DocsRail

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/ui/Find.jsx` |

## Import

```jsx
import { RailFind } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/ui/Find.jsx`:

```jsx
<RailFind {...opts} kinds={KINDS.map(([value, label]) => ({ value, label, count: count(value) }))} onChange={onChange}
      onKeyDown={onKeyDown} onClose={closeFind} lit={lit} mark={query.trim() ? pattern(opts) : null}
      hits={hits.map((h) => ({ key: h.id, pageId: h.pageId, icon: iconFor?.(h.layer), label: rowLabelForLayer(h.layer) }))}
      pages={pages} pageId={pageId} onGo={go} onPrevious={() => step(-1)} onNext={next}
      canReplace={!!hits[lit]?.inText} canReplaceAll={!!textHits.length} onReplace={replaceOne} onReplaceAll={replaceAll} />
```
