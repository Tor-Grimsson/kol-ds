# NavRow

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Real-world usages found:** 23 across 15 files in 1 apps
- **Weighted inbound:** 47★ across 15 edges — 2×4★ · 13×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 4 | `kol-fxr/src/editor/labs/Effect.jsx` |
| 4 | 3 | `kol-fxr/src/docs/Rails.jsx` |
| 3 | 2 | `kol-fxr/src/editor/shell/windows/WindowMediaPicker.jsx` |
| 3 | 2 | `kol-fxr/src/tune/TunerScreen.jsx` |
| 3 | 2 | `kol-fxr/src/typelab/LeftBar.jsx` |
| 3 | 1 | `kol-fxr/src/deck/DeckScreen.jsx` |
| 3 | 1 | `kol-fxr/src/editor/morphScreen/StepPicker.jsx` |
| 3 | 1 | `kol-fxr/src/editor/pages/Morph.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/windows/WindowAssets.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/windows/WindowHistory.jsx` |
| 3 | 1 | `kol-fxr/src/editor/ui/Find.jsx` |
| 3 | 1 | `kol-fxr/src/editor/ui/HomeRail.jsx` |
| … | | _3 more_ |

## Import

```jsx
import { NavRow } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/deck/DeckScreen.jsx`:

```jsx
<NavRow key={`sec-${r.id}`} size="xs" icon={r.folded ? 'chevron-right' : 'chevron-down'} label={r.name} aria-expanded={!r.folded}
            onClick={() => fold(r.id)} onDoubleClick={() => renameSection(r.at)} data-section={r.name} />
```

From `kol-fxr/src/docs/Rails.jsx`:

```jsx
<NavRow icon={g.icon} label={g.title} count={pages.length} aria-expanded={isOpen} onClick={() => setShut({ ...shut, [g.slug]: isOpen })}
                      trailing={<Icon name={isOpen ? 'chevron-down' : 'chevron-right'} />
```

From `kol-fxr/src/docs/Rails.jsx`:

```jsx
<NavRow size="md" icon="text-align-left" label="On this page" aria-expanded={open} onClick={() => setOpen(!open)}
          trailing={<>{now && <span className="min-w-0 max-w-1/2 truncate text-muted">{now.label}</span>}<Icon name={open ? 'chevron-down' : 'chevron-right'} />
```

From `kol-fxr/src/editor/morphScreen/StepPicker.jsx`:

```jsx
<NavRow size="xs"
                  key={r.id}
                  icon={r.icon}
                  label={r.label}
                  selected={i === hi}
                  onClick={() => onSelect(r)}
                  trailing={r.hint && <span className="shrink-0 truncate font-mono text-meta text-muted">{r.hint}</span>}
                />
```

From `kol-fxr/src/editor/shell/windows/WindowAssets.jsx`:

```jsx
<NavRow size="xs" key={v} onClick={() => insertLogo(v)} data-logo={v}
                label={<span className="flex items-center gap-2">{logo(v, 'h-4 w-6 shrink-0')}<span className="truncate font-mono text-value">{v}</span></span>} />
```
