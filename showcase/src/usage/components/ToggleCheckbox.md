# ToggleCheckbox

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Real-world usages found:** 13 across 11 files in 3 apps
- **Weighted inbound:** 33★ across 11 edges — 11×3★
- **Used in:** kol-branding, kol-fxr, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-branding/packages/kol-styleguide/src/IconBrowser.jsx` |
| 3 | 2 | `kol-fxr/src/editor/shell/windows/WindowLayerEffects.jsx` |
| 3 | 1 | `kol-branding/packages/kol-resume/src/components/KitOptions.jsx` |
| 3 | 1 | `kol-fxr/src/editor/compose/inspectors/KineticPanel.jsx` |
| 3 | 1 | `kol-fxr/src/editor/labs/Kinetic.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/properties/Canvas.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/windows/WindowBatchExport.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/windows/WindowSaveAs.jsx` |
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

From `kol-fxr/src/editor/compose/inspectors/KineticPanel.jsx`:

```jsx
<ToggleCheckbox checked={marked.includes(ins.id)} onChange={() => onMark(ins.id)} />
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
