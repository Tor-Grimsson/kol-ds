# Checkbox

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Family:** none
- **Tags:** `used-by/kol-branding` `used-by/kol-fxr` `used-by/kol-website`
- **Real-world usages found:** 9 across 8 files in 3 apps
- **Weighted inbound:** 24★ across 8 edges: 8×3★
- **Used in:** kol-branding, kol-fxr, kol-website
- **Drawn by:** CollectionTable, KineticPanel, MediaInspector, ModalDialog, ModalProvider, Questionnaire, TaskCard, WindowBatchExport, WindowLayerEffects, WindowSaveAs, which reach kol-chess, kol-foundry, kol-hq, kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-branding/apps/lab/src/IconBrowser.jsx` |
| 3 | 1 | `kol-branding/packages/kol-resume/src/components/KitOptions.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/properties/Canvas.jsx` |
| 3 | 1 | `kol-website/apps/foundry/src/shop/CartPanel.jsx` |
| 3 | 1 | `kol-website/apps/foundry/src-a/shop/CartPanel.jsx` |
| 3 | 1 | `kol-website/apps/foundry/src-c/shop/CartPanel.jsx` |
| 3 | 1 | `kol-website/apps/record/src/components/DashboardCapture.jsx` |
| 3 | 1 | `kol-website/apps/record/src/components/DashboardCard.jsx` |

## Import

```jsx
import { Checkbox } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-website/apps/record/src/components/DashboardCapture.jsx`:

```jsx
<Checkbox
                  checked={false}
                  onChange={() => closeTask(t.id, t.content)}
                  title="Complete → Done"
                  className="flex-1 min-w-0"
                  label={<span className="kol-sans-body-03 text-body normal-case tracking-normal">{t.content}{t.due && <span className="kol-mono-10 text-meta ml-2">{t.due}</span>}</span>}
                />
```

From `kol-branding/apps/lab/src/IconBrowser.jsx`:

```jsx
<Checkbox variant="media" checked={selected} onChange={() => {}} onClick={(e) => { e.preventDefault(); e.stopPropagation(); onPick(item.name, e) }} aria-label={`Select ${item.name}`} />
```

From `kol-fxr/src/editor/shell/properties/Canvas.jsx`:

```jsx
<Checkbox checked={f.clip !== false} onChange={() => set('clip', f.clip === false)} aria-label="Clip content" />
```

From `kol-website/apps/record/src/components/DashboardCard.jsx`:

```jsx
<Checkbox
                  checked={!!t.done}
                  onChange={() => toggleTask(i)}
                  label={<span className={`kol-sans-body-03 normal-case tracking-normal ${t.done ? 'text-meta line-through' : 'text-body'}`}>{t.text}{t.due && <span className="kol-mono-10 text-meta ml-2">{t.due}</span>}</span>}
                />
```

From `kol-branding/apps/lab/src/IconBrowser.jsx`:

```jsx
<Checkbox label="All shown" checked={allShown} onChange={(on) => setSelected(on ? [...new Set([...selected, ...visible])] : selected.filter((n) => !visibleSet.has(n)))} />
```
