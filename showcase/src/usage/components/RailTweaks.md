# RailTweaks

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-fxr`
- **Real-world usages found:** 4 across 3 files in 1 apps
- **Weighted inbound:** 9★ across 3 edges — 3×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-fxr/src/tune/TunePanel.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/lineSwell/LineSwellSettings.jsx` |
| 3 | 1 | `kol-fxr/src/tune/WindowExportFrame.jsx` |

## Import

```jsx
import { RailTweaks } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/tune/TunePanel.jsx`:

```jsx
<RailTweaks spec={TUNER_PANEL} keys={advanced ? null : SIMPLE} values={shownBoard(advanced ? shownTuner(values) : values)} labels={BOARD_LABELS}
        onChange={(k, x) => (k === 'reset' ? onReset() : onChange(k, keptBoard(k, x)))} />
```

From `kol-fxr/src/editor/shell/lineSwell/LineSwellSettings.jsx`:

```jsx
<RailTweaks spec={spec} values={values} onChange={(name, v) => sheetAction(form, values, name, v, onChange, onValues, slotStore)} labels={labelsOf(spec)} labelWidth={LABEL_W} />
```

From `kol-fxr/src/tune/TunePanel.jsx`:

```jsx
<RailTweaks spec={SYSTEM_PANEL} values={shownBoard(values)} onChange={(k, x) => (k === 'library' ? onLibrary?.() : k === 'reset' ? onReset?.() : onChange(k, keptBoard(k, x)))} help={systemHelp} labels={BOARD_LABELS} />
```

From `kol-fxr/src/tune/WindowExportFrame.jsx`:

```jsx
<RailTweaks {...p} />
```
