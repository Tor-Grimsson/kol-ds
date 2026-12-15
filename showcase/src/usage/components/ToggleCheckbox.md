# ToggleCheckbox

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-branding` `used-by/kol-fxr` `used-by/kol-website`
- **Real-world usages found:** 10 across 9 files in 3 apps
- **Weighted inbound:** 27★ across 9 edges — 9×3★
- **Used in:** kol-branding, kol-fxr, kol-website
- **Drawn by:** CollectionTable, Dialog, IndexRow, KineticPanel, MediaInspector, ModalDialog, ModalProvider, RecordManager, TaskCard, TaskRow, WindowBatchExport, WindowLayerEffects and 1 more, which reach kol-atlas, kol-foundry, kol-hq, kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-branding/packages/kol-styleguide/src/IconBrowser.jsx` |
| 3 | 1 | `kol-branding/packages/kol-resume/src/components/KitOptions.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/properties/Canvas.jsx` |
| 3 | 1 | `kol-website/apps/foundry/src/shop/CartPanel.jsx` |
| 3 | 1 | `kol-website/apps/foundry/src-a/shop/CartPanel.jsx` |
| 3 | 1 | `kol-website/apps/foundry/src-c/shop/CartPanel.jsx` |
| 3 | 1 | `kol-website/apps/record/src/components/DashboardCapture.jsx` |
| 3 | 1 | `kol-website/apps/record/src/components/DashboardCard.jsx` |
| 3 | 1 | `kol-website/apps/record/src/components/DashboardTasks.jsx` |

## Import

```jsx
import { ToggleCheckbox } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-website/apps/record/src/components/DashboardCapture.jsx`:

```jsx
<ToggleCheckbox
                  checked={false}
                  onChange={() => closeTask(t.id, t.content)}
                  title="Complete → Done"
                  className="flex-1 min-w-0"
                  label={<span className="kol-sans-body-03 text-body normal-case tracking-normal">{t.content}{t.due && <span className="kol-mono-10 text-meta ml-2">{t.due}</span>}</span>}
                />
```

From `kol-branding/packages/kol-resume/src/components/KitOptions.jsx`:

```jsx
<ToggleCheckbox key={p.id} checked={pages.includes(p.id)} onChange={() => togglePage(p.id)} label={`${String(i + 1).padStart(2, '0')}  ${p.label}`} />
```

From `kol-fxr/src/editor/shell/properties/Canvas.jsx`:

```jsx
<ToggleCheckbox checked={f.clip !== false} onChange={() => set('clip', f.clip === false)} aria-label="Clip content" />
```

From `kol-website/apps/record/src/components/DashboardCard.jsx`:

```jsx
<ToggleCheckbox
                  checked={!!t.done}
                  onChange={() => toggleTask(i)}
                  label={<span className={`kol-sans-body-03 normal-case tracking-normal ${t.done ? 'text-meta line-through' : 'text-body'}`}>{t.text}{t.due && <span className="kol-mono-10 text-meta ml-2">{t.due}</span>}</span>}
                />
```

From `kol-website/apps/record/src/components/DashboardTasks.jsx`:

```jsx
<ToggleCheckbox
        checked={!!item.done}
        onChange={onToggle}
        className="flex-1 min-w-0"
        label={<span className={`kol-sans-body-03 normal-case tracking-normal ${item.done ? 'text-meta line-through' : 'text-body'}`}>{item.text}</span>}
      />
```
