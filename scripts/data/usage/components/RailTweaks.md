# RailTweaks

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-fxr`
- **Real-world usages found:** 7 across 6 files in 1 apps
- **Weighted inbound:** 18★ across 6 edges: 6×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-fxr/src/tune/TunePanel.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/lineSwell/LineSwellSettings.jsx` |
| 3 | 1 | `kol-fxr/src/lyr/LyrExport.jsx` |
| 3 | 1 | `kol-fxr/src/tune/MoveStage.jsx` |
| 3 | 1 | `kol-fxr/src/tune/Rules.jsx` |
| 3 | 1 | `kol-fxr/src/tune/WindowExportFrame.jsx` |

## Import

```jsx
import { RailTweaks } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/tune/Rules.jsx`:

```jsx
<RailTweaks spec={CRITERIA_SPEC} values={crit} labels={CRITERIA_LABELS} help={CRITERIA_HELP}
        onChange={(k, v) => store.set((t) => ({ gen: { ...t.gen, criteria: { ...CRITERIA_START, ...t.gen.criteria, [k]: k === 'harmony' ? v : +v }, ...(k === 'harmony' || k === 'tolerance' ? { rules: { ...(t.gen.rules ?? EMPTY), [k]: k === 'harmony' ? v : +v } } : {}) } }))} />
```

From `kol-fxr/src/tune/TunePanel.jsx`:

```jsx
<RailTweaks spec={TUNER_PANEL} keys={keys} values={shownBoard(advanced ? shownTuner(values) : values)} labels={TUNER_LABELS}
        onChange={(k, x) => (k === 'reset' ? onReset() : onChange(k, keptBoard(k, x)))} />
```

From `kol-fxr/src/editor/shell/lineSwell/LineSwellSettings.jsx`:

```jsx
<RailTweaks spec={spec} values={values} onChange={(name, v) => sheetAction(form, values, name, v, onChange, onValues, slotStore)} labels={labelsOf(spec)} labelWidth={LABEL_W} />
```

From `kol-fxr/src/tune/MoveStage.jsx`:

```jsx
<RailTweaks spec={MOVE_SPEC} values={{ moveTo: 0, moveSeconds: 4, ...s.gen }} labels={MOVE_LABELS} help={MOVE_HELP} onChange={(k, v) => store.set((x) => ({ gen: { ...x.gen, [k]: +v } }))} />
```

From `kol-fxr/src/tune/TunePanel.jsx`:

```jsx
<RailTweaks spec={SYSTEM_PANEL} keys={shape ? SYSTEM_SHAPE : ruled ? SYSTEM_RULED : null} values={shownBoard(systemShown(values))} onChange={(k, x) => (k === 'library' ? onLibrary?.() : k === 'reset' ? onReset?.() : onChange(k, keptBoard(k, x)))} help={systemHelp} labels={SYSTEM_LABELS} />
```
