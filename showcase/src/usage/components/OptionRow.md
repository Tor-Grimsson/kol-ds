# OptionRow

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Real-world usages found:** 9 across 6 files in 1 apps
- **Weighted inbound:** 19★ across 6 edges — 1×4★ · 5×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 3 | `kol-fxr/src/editor/ui/HomeRail.jsx` |
| 3 | 2 | `kol-fxr/src/editor/shell/properties/Styles.jsx` |
| 3 | 1 | `kol-fxr/src/editor/labs/Params.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/windows/WindowLayerEffects.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/windows/WindowMediaPicker.jsx` |
| 3 | 1 | `kol-fxr/src/editor/ui/PopoverPaint.jsx` |

## Import

```jsx
import { OptionRow } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/shell/properties/Styles.jsx`:

```jsx
<OptionRow as="button" size="xs" onClick={onApply} aria-pressed={on} selected={on} className="min-w-0 flex-1"
        leading={kind === 'text'
          ? <span className="w-4 shrink-0 text-center" style={{ fontFamily: familyCssFor(style.value), fontWeight: style.value.weight }}>Ag</span>
          : swatch(style, palette)}
        label={style.name} hint={kind === 'text' ? textMeta(style.value) : undefined} />
```

From `kol-fxr/src/editor/shell/properties/Styles.jsx`:

```jsx
<OptionRow key={s.id} as="button" size="xs" onClick={() => setEdit({ kind, id: s.id })} data-style-row={s.name} label={s.name}
          leading={kind === 'text' ? <span className="w-4 shrink-0 text-center" style={{ fontFamily: familyCssFor(s.value), fontWeight: s.value.weight }}>Ag</span> : swatch(s, palette)} />
```

From `kol-fxr/src/editor/shell/windows/WindowLayerEffects.jsx`:

```jsx
<OptionRow key={id} size="xs" height={24} role="option" aria-selected={active} active={active} onClick={() => setSel(id)} data-effect-row={r.def.id} className="shrink-0"
                  leadingLabelled leading={(
                    <span onClick={(ev) => ev.stopPropagation()} className="inline-flex">
                      <ToggleCheckbox variant="kolbox" aria-label={`${r.def.label} on`} checked={on} onChange={() => toggle(r)} />
```

From `kol-fxr/src/editor/ui/HomeRail.jsx`:

```jsx
<OptionRow key={f.id} as="button" size="lg" data-search-filter={f.id} onClick={() => setMenu(f.id)} hint={f.hint}
              label={<Tag ref={(el) => { chips.current[f.id] = el }} variant="tertiary" hash={false}>{f.label}{f.value && <span className="text-muted">{f.value}</span>}</Tag>} />
```

From `kol-fxr/src/editor/ui/HomeRail.jsx`:

```jsx
<OptionRow key={f.id} as="button" size="lg" data-search-file onClick={() => { run(search); onClose(); f.onOpen?.() }} label={f.name}
              leading={<IconFrame {...kindTile(f.kind)} />
```
