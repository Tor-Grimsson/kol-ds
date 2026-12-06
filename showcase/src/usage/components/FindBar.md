# FindBar

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Real-world usages found:** 2 across 2 files in 2 apps
- **Weighted inbound:** 6★ across 2 edges — 2×3★
- **Used in:** kol-fxr, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/writer/Writer.jsx` |
| 3 | 1 | `kol-website/apps/record/src/folio/FolioWrite.jsx` |

## Import

```jsx
import { FindBar } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/writer/Writer.jsx`:

```jsx
<FindBar find={find} setFind={(v) => { setFind(v); setHit(0) }} repl={repl} setRepl={setRepl} matchCase={matchCase} setMatchCase={setMatchCase}
            count={m.find.count} onPrev={m.find.prev} onNext={m.find.next} onReplace={m.find.replaceOne} onReplaceAll={m.find.replaceAll} onClose={() => setFinding(false)} />
```

From `kol-website/apps/record/src/folio/FolioWrite.jsx`:

```jsx
<FindBar find={find} setFind={(v) => { setFind(v); setHit(0) }} repl={repl} setRepl={setRepl} matchCase={matchCase} setMatchCase={setMatchCase}
        count={m.find.count} onPrev={m.find.prev} onNext={m.find.next} onReplace={m.find.replaceOne} onReplaceAll={m.find.replaceAll} onClose={() => setFinding(false)} />
```
