# Dropdown

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Real-world usages found:** 181 across 87 files in 7 apps
- **Weighted inbound:** 284★ across 87 edges — 23×4★ · 64×3★
- **Used in:** kol-atlas, kol-branding, kol-chess, kol-fxr, kol-mirror, kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 6 | `kol-fxr/src/editor/labs/Generative.jsx` |
| 4 | 5 | `kol-chess/src/play/PlayPage.jsx` |
| 4 | 5 | `kol-fxr/src/editor/pages/Morph.jsx` |
| 4 | 5 | `kol-fxr/src/editor/shell/generate/GeneratorWindow.jsx` |
| 4 | 5 | `kol-fxr/src/editor/ui/PopoverPaint.jsx` |
| 4 | 5 | `kol-fxr/src/monitor/rack/RailRack.jsx` |
| 4 | 5 | `kol-fxr/src/writer/Writer.jsx` |
| 4 | 5 | `kol-mirror/src/components/hall-of-mirrors/modules/GeneratorModule.jsx` |
| 4 | 4 | `kol-fxr/src/deck/DeckSections.jsx` |
| 4 | 4 | `kol-fxr/src/editor/generate/ModalSettings.jsx` |
| 4 | 4 | `kol-fxr/src/editor/labs/Params.jsx` |
| 4 | 4 | `kol-fxr/src/editor/pages/Home.jsx` |
| … | | _75 more_ |

## Import

```jsx
import { Dropdown } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/packages/kol-styleguide/src/PrintStudio.jsx`:

```jsx
<Dropdown size="sm" value={layout} onChange={setLayout} ariaLabel="Layout"
            options={[{ value: 'document', label: 'Document' }, ...templates.map((t) => ({ value: t.id, label: t.label }))]} />
```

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

From `kol-fxr/src/deck/DeckScreen.jsx`:

```jsx
<Dropdown variant="kolbox" tone="grey" ariaLabel="Zoom" value={`${Math.round(z * 100)}%`}
      menu={(m) => <MenuZoom {...m} zoom={z} onZoom={zoomSet} rows={zoomRows} under select />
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
