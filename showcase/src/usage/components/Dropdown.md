# Dropdown

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-atlas` `used-by/kol-branding` `used-by/kol-chess` `used-by/kol-fxr` `used-by/kol-mirror` `used-by/kol-monitor` `used-by/kol-website`
- **Real-world usages found:** 111 across 58 files in 7 apps
- **Weighted inbound:** 184★ across 58 edges — 10×4★ · 48×3★
- **Used in:** kol-atlas, kol-branding, kol-chess, kol-fxr, kol-mirror, kol-monitor, kol-website
- **Drawn by:** BrowseBar, BrowseControls, CatalogSearch, ChessSidebar, ColorPickerPopover, ControlSection, CurveEditor, DeckScreenChrome, DeckSections, DropdownStepper, EffectBody, EffectChips and 77 more, which reach kol-foundry, kol-hq

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 6 | `kol-fxr/src/editor/labs/Generative.jsx` |
| 4 | 5 | `kol-chess/src/play/PlayPage.jsx` |
| 4 | 5 | `kol-fxr/src/editor/pages/Morph.jsx` |
| 4 | 5 | `kol-mirror/src/components/hall-of-mirrors/modules/GeneratorModule.jsx` |
| 4 | 4 | `kol-fxr/src/editor/labs/Params.jsx` |
| 4 | 4 | `kol-fxr/src/editor/shell/properties/Parameters.jsx` |
| 4 | 4 | `kol-mirror/src/components/hall-of-mirrors/MasterModule.jsx` |
| 4 | 4 | `kol-monitor/src/overlays/PatchTableOverlay.jsx` |
| 4 | 3 | `kol-fxr/src/pages/DevWriteTop.jsx` |
| 4 | 3 | `kol-mirror/src/components/hall-of-mirrors/SourceUnit.jsx` |
| 3 | 2 | `kol-branding/apps/lab/src/App.jsx` |
| 3 | 2 | `kol-branding/packages/kol-deck/src/SlideInspector.jsx` |
| … | | _46 more_ |

## Import

```jsx
import { Dropdown } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-chess/src/play/NewGameDialog.jsx`:

```jsx
<Dropdown
                className="w-full"
                size="lg"
                value={draft.opponentKey}
                options={OPPONENTS.map((o) => ({ value: o.key, label: o.label }))}
                onChange={(v) => setDraft((d) => ({ ...d, opponentKey: v }))}
              />
```

From `kol-fxr/src/editor/labs/Params.jsx`:

```jsx
<Dropdown fused={false}
              className="min-w-0 flex-1"
              value={k}
              options={order.map((x) => ({ value: x, label: byKey.get(x).label + (best.includes(x) ? ' ★' : '') }))}
              onChange={(v) => { if (v === k || bound(v)) return; const s = layer[k].source; unbind(k); bind(v, s) }}
            />
```

From `kol-mirror/src/components/hall-of-mirrors/FxUnit.jsx`:

```jsx
<Dropdown
                options={[
                  { value: 'dark', label: 'Dark' },
                  { value: 'light', label: 'Light' },
                ]}
                value={rasterTheme}
                onChange={onRasterThemeChange}
              />
```

From `kol-monitor/src/pages/StagePage.jsx`:

```jsx
<Dropdown
              options={STAGE_KEYS.map(k => ({ value: k, label: stages[k].label }))}
              value={stages[stageKey] ? stageKey : undefined}
              onChange={k => navigate(`/stage/${k}`)}
              variant="grey"
            />
```

From `kol-website/apps/foundry/src/TypefacePageNext.jsx`:

```jsx
<Dropdown ariaLabel="Style" value={textStyle} onChange={(n) => setTextStyle(Number(n))}
                options={rows.map((r, i) => ({ value: i, label: `${typeface.displayName} ${r.label}` }))} />
```
