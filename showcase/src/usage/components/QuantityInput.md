# QuantityInput

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Real-world usages found:** 2 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-fxr/src/writer/Rich.jsx` |

## Import

```jsx
import { QuantityInput } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/writer/Rich.jsx`:

```jsx
<QuantityInput variant="kolbox" ariaLabel={`${label || ''} ${sub || ''}`.trim()} downLabel={`Less ${label || sub}`} upLabel={`More ${label || sub}`}
      value={+value || 0} min={0} max={999} step={step} unit={unit} onChange={(n) => onChange(String(+n.toFixed(2)))} className="ml-auto w-40" />
```

From `kol-fxr/src/writer/Rich.jsx`:

```jsx
<QuantityInput variant="kolbox" ariaLabel="Image width" downLabel="Narrower" upLabel="Wider" value={Math.round(shown.getBoundingClientRect().width / scale)} min={40} max={2000} step={10} unit="px" onChange={(n) => onImage((el) => setWide(el, n))} className="min-w-0 flex-1" />
```
