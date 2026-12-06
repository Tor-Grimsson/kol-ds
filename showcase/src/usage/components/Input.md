# Input

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Real-world usages found:** 166 across 108 files in 7 apps
- **Weighted inbound:** 334★ across 108 edges — 10×4★ · 98×3★
- **Used in:** kol-atlas, kol-branding, kol-foundry, kol-fxr, kol-mirror, kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 10 | `kol-branding/packages/kol-deck/src/SlideInspector.jsx` |
| 4 | 9 | `kol-foundry/tools/kol-typelab/src/pages/Workspace.jsx` |
| 4 | 4 | `kol-branding/apps/studio/src/components/brand-dna/ai-key-panel.jsx` |
| 4 | 3 | `kol-atlas/apps/website/src/site/pages/Login.jsx` |
| 4 | 3 | `kol-atlas/apps/workspace/src/components/lockup/LiveLockup.jsx` |
| 4 | 3 | `kol-fxr/src/editor/generate/settingsParts.jsx` |
| 4 | 3 | `kol-fxr/src/editor/shell/export/WindowExport.jsx` |
| 4 | 3 | `kol-fxr/src/typelab/FontWindow.jsx` |
| 4 | 3 | `kol-fxr/src/writer/EditorChrome.jsx` |
| 4 | 3 | `kol-website/apps/metric/src/dashboard/Dashboard.jsx` |
| 3 | 2 | `kol-branding/apps/studio/src/components/accessibility/targets-panel.jsx` |
| 3 | 2 | `kol-branding/apps/studio/src/components/export/token-settings.jsx` |
| … | | _96 more_ |

## Import

```jsx
import { Input } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-atlas/apps/workspace/login/Login.jsx`:

```jsx
<Input type="password" autoComplete="current-password" autoFocus placeholder="Password" aria-label="Password" size="md"
          value={password} onChange={(e) => setPassword(e.target.value)} className="w-full" />
```

From `kol-branding/apps/studio/src/components/accessibility/targets-panel.jsx`:

```jsx
<Input
              value={target.label}
              aria-label="Target label"
              onChange={(event) => patch(target.id, { label: event.target.value })}
              className="h-8 text-xs"
            />
```

From `kol-foundry/tools/kol-typelab/src/pages/Workspace.jsx`:

```jsx
<Input variant="float" size="sm" className="w-full" type="number" min={1} max={60} value={motion.duration} data-duration
            onChange={(e) => { const n = Number(e.target.value); if (n >= 1 && n <= 60) setMotion((m) => ({ ...(m || newMotion()), duration: n })) }} />
```

From `kol-fxr/src/docs/Rails.jsx`:

```jsx
<Input variant="kolbox" size="md" iconLeft="search" readOnly placeholder="Search the docs" aria-label="Search the docs" aria-keyshortcuts="Meta+K"
      onClick={onSearch} onKeyDown={(e) => e.key === 'Enter' && onSearch()} slotRight={<Kbd size="sm">⌘K</Kbd>} className={className} />
```

From `kol-website/apps/metric/src/dashboard/Dashboard.jsx`:

```jsx
<Input variant="outline" size="sm" className="flex-1 min-w-0" aria-label={FILTER_LABEL[r.key]} value={r.value}
                    placeholder={`Select ${FILTER_LABEL[r.key].toLowerCase()}`} onChange={(e) => set(i, { value: e.target.value })} />
```
