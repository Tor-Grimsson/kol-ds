# Toggle

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Family:** none
- **Tags:** `used-by/kol-branding` `used-by/kol-chess` `used-by/kol-fxr` `used-by/kol-website`
- **Real-world usages found:** 10 across 8 files in 4 apps
- **Weighted inbound:** 25★ across 8 edges: 1×4★ · 7×3★
- **Used in:** kol-branding, kol-chess, kol-fxr, kol-website
- **Drawn by:** AppItemMenuProvider, CatalogLibrary, CatalogPage, ColorInputRow, ContentCard, DeckScreenChrome, FileTable, FindBar, FolderCard, LayerRow, MediaInspector, PageControls and 19 more, which reach kol-foundry, kol-hq, kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 3 | `kol-branding/apps/lab/src/IconBrowser.jsx` |
| 3 | 1 | `kol-chess/src/chess/apparatus/ChessGameCardFull.jsx` |
| 3 | 1 | `kol-chess/src/chess/apparatus/SetupPanel.jsx` |
| 3 | 1 | `kol-fxr/src/editor/labs/Generative.jsx` |
| 3 | 1 | `kol-fxr/src/editor/labs/Rolls.jsx` |
| 3 | 1 | `kol-fxr/src/pages/DevType.jsx` |
| 3 | 1 | `kol-fxr/src/typelab/LayersPanel.jsx` |
| 3 | 1 | `kol-website/apps/cli/src/versions/a/pages.jsx` |

## Import

```jsx
import { Toggle } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/labs/Generative.jsx`:

```jsx
<Toggle key={p.key} variant="ghost" pressed={!keep.has(p.key)} aria-label={`Roll ${p.label}`} onChange={() => toggleKeep(p.key)}>{p.label}</Toggle>
                ))}
              </ButtonGroup>
            </LabeledControl>
          )}
          </>
```

From `kol-branding/apps/lab/src/IconBrowser.jsx`:

```jsx
<Toggle icon="grid" label="Guide" title="Keyline guide" pressed={guide} onChange={setGuide} size="md" />
```

From `kol-chess/src/chess/apparatus/ChessGameCardFull.jsx`:

```jsx
<Toggle variant="plain" icon="star" iconOn="star-solid" label="Star" title={starred ? 'Unstar' : 'Star'} color="starred" size="sm" pressed={starred} onChange={onStar} data-field="star" />
```

From `kol-website/apps/cli/src/versions/a/pages.jsx`:

```jsx
<Toggle name="invert" label="invert" on={inv} onClick={() => setInv((v) => !v)} />
```

From `kol-fxr/src/pages/DevType.jsx`:

```jsx
<Toggle pressed={playing} onChange={setPlaying} data-play>{playing ? 'Pause' : 'Play'}</Toggle>
      </div>
      <div className="relative min-w-0 flex-1 bg-(--kol-kolbox-canvas)">
        <Canvas layout={layout} params={params} view={LAYERS} tool="select" mode="generate" caret={0} edited={-1} sel={null}
          fit={{ l: 24, r: 24 }} onSelect={() => {}} onEdit={() => {}} />
```
