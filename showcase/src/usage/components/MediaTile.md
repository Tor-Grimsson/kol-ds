# MediaTile

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Media
- **Tags:** `family/media` `used-by/kol-fxr`
- **Origin:** `kol-fxr/src/editor/shell/windows/WindowAssets.jsx#L36-L72`
- **Real-world usages found:** 3 across 3 files in 1 apps
- **Weighted inbound:** 9★ across 3 edges — 3×3★
- **Used in:** kol-fxr
- **Drawn by:** DeckScreenChrome, LineSwellSettings, MediaInspector, MediaLibrary, MediaLibraryProvider, WindowAssets, WindowLineSwell, which reach kol-atlas, kol-branding, kol-mirror, kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/labs/LineSwellLabs.jsx` |
| 3 | 1 | `kol-fxr/src/tune/LibraryPicker.jsx` |
| 3 | 1 | `kol-fxr/src/tune/TunePanel.jsx` |

## Import

```jsx
import { MediaTile } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/labs/LineSwellLabs.jsx`:

```jsx
<MediaTile variant="pick" key={p.id} aspect="3/2" nameWrap data-tile={p.id} selected={p.id === layer.presetId}
              onClick={() => p.id !== layer.presetId && updateLayer(layer.id, presetLayerPatch(p, GROUP))}
              preview={<Tile preset={p} />
```

From `kol-fxr/src/tune/LibraryPicker.jsx`:

```jsx
<MediaTile variant="pick" key={n} onClick={() => onPick(markOf(lib, n))} name={n}
                  preview={(
                    <span data-theme="light" data-theme-variant="kolbox" className="flex size-full bg-(--kol-construction-ground) p-2">
                      <img src={tileSrc(lib.svg[n])} alt="" loading="lazy" className="block h-full w-full object-contain" />
```

From `kol-fxr/src/tune/TunePanel.jsx`:

```jsx
<MediaTile variant="pick" key={it.label} aspect="3/2" aria-label={it.label} selected={value === i + 1} onClick={() => onPick(i + 1)}
            preview={<svg viewBox="0 0 1200 800" className="block h-auto w-full" style={{ background: inks.ground }} aria-hidden="true">
              <path d={it.d} transform="translate(600 400)" fill={inks.ink} />
```
