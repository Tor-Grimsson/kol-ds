# ButtonSplit

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-chess` `used-by/kol-fxr`
- **Origin:** `kol-theme 0.299.0 kol-components-molecules.css:1853-1854`
- **Real-world usages found:** 4 across 3 files in 2 apps
- **Weighted inbound:** 9★ across 3 edges: 3×3★
- **Used in:** kol-chess, kol-fxr
- **Drawn by:** DeckScreenChrome, PaletteGenerator, Transport, TypeScreenChrome, WindowOutput

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-fxr/src/fx/FxScreen.jsx` |
| 3 | 1 | `kol-chess/src/screens/Analysis.jsx` |
| 3 | 1 | `kol-fxr/src/editor/pages/Editor.jsx` |

## Import

```jsx
import { ButtonSplit } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-chess/src/screens/Analysis.jsx`:

```jsx
<ButtonSplit variant="ghost" menuLabel="File menu" aria-expanded={fileOpen}
              onClick={() => setFileOpen((o) => !o)} onMenu={() => setFileOpen((o) => !o)}
              className="min-w-0 shrink! [&>button]:px-[5px]! [&>button:first-child]:min-w-0 [&>button:first-child]:overflow-hidden">
              <span className="truncate">{name}</span>
            </ButtonSplit>
          </span>
        )}
        place={game?.month}
        sections={[]}
      />
```

From `kol-fxr/src/editor/pages/Editor.jsx`:

```jsx
<ButtonSplit variant="ghost" menuLabel="File menu" menuOpen={fileOpen} aria-expanded={fileOpen}
            onClick={() =>
```

From `kol-fxr/src/fx/FxScreen.jsx`:

```jsx
<ButtonSplit variant="ghost" menuLabel="Record options" aria-expanded={menu === 'record'} onClick={() => record()} onMenu={() => setMenu((m) => (m === 'record' ? null : 'record'))}>
                <span className="flex items-center gap-1.5"><IconLoader name="video" size={16} />
```

From `kol-fxr/src/fx/FxScreen.jsx`:

```jsx
<ButtonSplit variant="ghost" menuLabel="File menu" aria-expanded={menu === 'file'} onClick={() => setMenu((m) => (m === 'file' ? null : 'file'))} onMenu={() => setMenu((m) => (m === 'file' ? null : 'file'))}
            className={`min-w-0 [&>button]:px-[5px]! [&>button:first-child]:min-w-0 ${menu === 'file' ? 'is-open' : ''}`}>
            <span className="truncate" data-fx-name>{file.name}</span>
          </ButtonSplit>
        </span>
      )}
      subtitle={<span role="status" className="flex items-center gap-1" data-fx-saved>{failed ? 'Not saved' : saved != null ? <><IconLoader name="check" size={14} />
```
