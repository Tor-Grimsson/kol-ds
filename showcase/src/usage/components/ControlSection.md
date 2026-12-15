# ControlSection

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-fxr`
- **Real-world usages found:** 79 across 22 files in 1 apps
- **Weighted inbound:** 77★ across 22 edges — 11×4★ · 11×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 10 | `kol-fxr/src/editor/shell/Properties.jsx` |
| 4 | 8 | `kol-fxr/src/editor/labs/Generative.jsx` |
| 4 | 8 | `kol-fxr/src/editor/modes/pattern/RuleRow.jsx` |
| 4 | 7 | `kol-fxr/src/editor/shell/properties/Parameters.jsx` |
| 4 | 6 | `kol-fxr/src/editor/labs/Params.jsx` |
| 4 | 6 | `kol-fxr/src/editor/shell/properties/Canvas.jsx` |
| 4 | 5 | `kol-fxr/src/editor/labs/Parts.jsx` |
| 4 | 5 | `kol-fxr/src/editor/pages/Morph.jsx` |
| 4 | 5 | `kol-fxr/src/typelab/RailSections.jsx` |
| 4 | 4 | `kol-fxr/src/editor/shell/properties/Pattern.jsx` |
| 4 | 3 | `kol-fxr/src/tune/TunePanel.jsx` |
| 3 | 2 | `kol-fxr/src/editor/labs/Generate.jsx` |
| … | | _10 more_ |

## Import

```jsx
import { ControlSection } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/labs/Generate.jsx`:

```jsx
<ControlSection variant="editor">
        <LabeledControl horizontal label="Style">
          <Dropdown fused={false} className="min-w-0 flex-1" value={style.id} options={LISTED_STYLES.map((s) => ({ value: s.id, label: s.label }))} onChange={pickStyle} />
```

From `kol-fxr/src/editor/labs/Generate.jsx`:

```jsx
<ControlSection variant="editor">
        <ButtonGroup layout="wrap">
          <Button tone="accent" className="flex-1" onClick={roll}>Randomize</Button>
          <Button onClick={reset}>Reset</Button>
        </ButtonGroup>
      </ControlSection>
    </>
```

From `kol-fxr/src/editor/labs/Generative.jsx`:

```jsx
<ControlSection variant="editor">
          {looks && (
            <LabeledControl horizontal label={mixedLabel('Look', mixedLook)}>
              <Dropdown fused={false} className="min-w-0 flex-1" value={layer._lookPreset ?? 'custom'} options={motionOpts(Object.keys(looks).map((n) => ({ id: n, label: n })), layer._lookPreset)} onChange={(n) => edit.patch({ _lookPreset: n, ...(looks[n] ?? {}) })} />
```

From `kol-fxr/src/editor/labs/Generative.jsx`:

```jsx
<ControlSection variant="editor">
          {/* the roll's seed, as an effect page draws it (plan 77 1.22): a roll is replayed by typing its seed back */}
          {allScopeParams(schema, layer).length >= SEED_MIN_PARAMS && (
            <LabeledControl horizontal label="Seed"><CommitInput value={seed.value} aria-label="Seed" onCommit={(v) => { const n = Number(v); if (Number.isFinite(n)) seed.commit(n >>> 0) }} />
```

From `kol-fxr/src/editor/labs/Generative.jsx`:

```jsx
<ControlSection variant="editor">
            <ButtonGroup layout="grid">
              <Button tone="primary" onClick={() => updateLayer(layer.id, fitBounds(layer))}>Fit</Button>
              <Button tone="primary" onClick={() => resetScope(scopes.find((s) => s.id === 'View')?.params ?? [])}>Reset</Button>
            </ButtonGroup>
          </ControlSection>
        )}
        <ParatypeExplore layer={layer} patch={edit.patch} />
```
