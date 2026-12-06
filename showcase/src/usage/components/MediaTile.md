# MediaTile

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Real-world usages found:** 11 across 8 files in 1 apps
- **Weighted inbound:** 24★ across 8 edges — 8×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-fxr/src/deck/DeckScreen.jsx` |
| 3 | 2 | `kol-fxr/src/editor/shell/windows/WindowAssets.jsx` |
| 3 | 2 | `kol-fxr/src/editor/shell/windows/WindowMediaPicker.jsx` |
| 3 | 1 | `kol-fxr/src/editor/labs/LineSwellLabs.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/lineSwell/LineSwellSettings.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/lineSwell/WindowLineSwell.jsx` |
| 3 | 1 | `kol-fxr/src/tune/LibraryPicker.jsx` |
| 3 | 1 | `kol-fxr/src/tune/TunePanel.jsx` |

## Import

```jsx
import { MediaTile } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/deck/DeckScreen.jsx`:

```jsx
<MediaTile variant="pick" aspect="16/9" aria-label={`Slide ${r.at + 1}`} aria-current={r.at === active || undefined} onClick={() => go(r.at)}
              onContextMenu={(e) => { e.preventDefault(); setCtx({ i: r.at, x: e.clientX, y: e.clientY }) }}
              className="min-w-0 flex-1 p-0!" data-slide-thumb={r.at} preview={<SlideThumb doc={deck.slides[r.at].doc} />
```

From `kol-fxr/src/deck/DeckScreen.jsx`:

```jsx
<MediaTile variant="pick" key={s.id} aspect="16/9" aria-label={`Slide ${i + 1}`} selected={i === active} onClick={() => { go(i); setView('slide') }} data-grid-tile={i}
                      preview={<SlideThumb doc={s.doc} />
```

From `kol-fxr/src/editor/labs/LineSwellLabs.jsx`:

```jsx
<MediaTile variant="pick" key={p.id} aspect="3/2" nameWrap data-tile={p.id} selected={p.id === layer.presetId}
              onClick={() => p.id !== layer.presetId && updateLayer(layer.id, presetLayerPatch(p, GROUP))}
              preview={<Tile preset={p} />
```

From `kol-fxr/src/editor/shell/lineSwell/LineSwellSettings.jsx`:

```jsx
<MediaTile variant="pick" key={p.id} aspect="3/2" nameWrap data-preset={p.id} selected={p === current} onClick={() => { onValues(p.values); setPicking(false) }}
                  preview={<LineSwellPicture form={form} values={p.values} />
```

From `kol-fxr/src/editor/shell/lineSwell/WindowLineSwell.jsx`:

```jsx
<MediaTile variant="pick" key={t.id} aspect="3/2" data-tile={t.id} onClick={() => onPick(t)}
                  preview={<LineSwellPicture form={t.form} values={t.values} />
```
