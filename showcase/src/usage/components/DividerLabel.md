# DividerLabel

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Real-world usages found:** 9 across 3 files in 1 apps
- **Weighted inbound:** 10★ across 3 edges — 1×4★ · 2×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 6 | `kol-fxr/src/editor/shell/properties/Typography.jsx` |
| 3 | 2 | `kol-fxr/src/editor/shell/Properties.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/lineSwell/WindowLineSwell.jsx` |

## Import

```jsx
import { DividerLabel } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/shell/Properties.jsx`:

```jsx
<DividerLabel>{fxHeading(r)}</DividerLabel>}
                <EffectRow rowRef={openFx?.key === r.key ? fxRowRef : undefined} icon={r.icon} label={r.label} on={r.on} lit={open === `fx:${r.key}`}
                  onOpen={() => openShared(r)}
                  onEye={() => eyeAll(r)} onRemove={() => { if (open === `fx:${r.key}`) setOpen(null); removeAll(r) }} />
```

From `kol-fxr/src/editor/shell/lineSwell/WindowLineSwell.jsx`:

```jsx
<DividerLabel>{g.group}</DividerLabel>
            <div className="grid grid-cols-2 gap-2">
              {g.items.map((t) => (
                <MediaTile variant="pick" key={t.id} aspect="3/2" data-tile={t.id} onClick={() => onPick(t)}
                  preview={<LineSwellPicture form={t.form} values={t.values} />
```

From `kol-fxr/src/editor/shell/properties/Typography.jsx`:

```jsx
<DividerLabel>Indentation</DividerLabel>
      <Row label="Hanging punctuation"><OffOn on={!!layer.hangPunctuation} onChange={(v) => set('hangPunctuation', v)} />
```

From `kol-fxr/src/editor/shell/properties/Typography.jsx`:

```jsx
<DividerLabel>Letter case</DividerLabel>
      <Row label="Case">
        <TabsRow variant="kolbox" className="w-full min-w-0 [&_button]:px-0" tabs={caseTabs(feats)} value={layer.case ?? 'original'} onChange={(v) => set('case', v)} />
```

From `kol-fxr/src/editor/shell/Properties.jsx`:

```jsx
<DividerLabel>{fxHeading(r)}</DividerLabel>}
                <EffectRow
                  rowRef={openFx?.key === r.key ? fxRowRef : undefined}
                  icon={r.icon}
                  label={r.label}
                  on={r.on}
                  lit={open === `fx:${r.key}`}
                  onOpen={() => openRow(r)}
                  onEye={() => fxEye(r)}
                  onRemove={() => { if (open === `fx:${r.key}`) close(); fxRemove(r) }}
                  onMenu={r.kind === 'content' && r.type === 'tune' ? (e) => { tuneMenuAt.current = pointAnchor(e.clientX, e.clientY); tuneMenuRow.current = r.key; setOpen('tune-row') } : undefined}
                />
```
