# SettingsDisclosure

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Real-world usages found:** 2 across 2 files in 1 apps
- **Weighted inbound:** 6★ across 2 edges — 2×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/editor/generate/ModalSettings.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/generate/GeneratorWindow.jsx` |

## Import

```jsx
import { SettingsDisclosure } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/generate/ModalSettings.jsx`:

```jsx
<SettingsDisclosure label="Advanced" note={`${advanced.reduce((n, g) => n + g.controls.length, 0)} more`} open={!!more[step]} onToggle={toggleAdv}>
            {advanced.map((g, i) => <Group key={`${current.key}-adv-${i}`} g={g} t={t} more={more} setMore={setMore} />
```

From `kol-fxr/src/editor/shell/generate/GeneratorWindow.jsx`:

```jsx
<SettingsDisclosure label="Advanced" note={`${advCount} more`} open={advOpen} onToggle={(v) => { ADVANCED.set(`${id}:${step}`, v); redraw((n) => n + 1) }}>
            <div className="flex flex-col">{advanced.map((g, i) => <Group key={`${current.key}-adv-${i}`} g={g} t={tm} />
```
