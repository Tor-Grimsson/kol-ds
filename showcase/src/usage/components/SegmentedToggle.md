# SegmentedToggle

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-atlas` `used-by/kol-branding` `used-by/kol-mirror` `used-by/kol-monitor` `used-by/kol-website`
- **Origin:** `kol-fxr/src/editor/morph/MorphTab.jsx#L41-L72`
- **Real-world usages found:** 8 across 6 files in 5 apps
- **Weighted inbound:** 18★ across 6 edges — 6×3★
- **Used in:** kol-atlas, kol-branding, kol-mirror, kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-atlas/apps/workspace/src/components/lockup/LiveLockup.jsx` |
| 3 | 2 | `kol-monitor/src/pages/dev/TabStyles.jsx` |
| 3 | 1 | `kol-atlas/apps/workspace/src/App.jsx` |
| 3 | 1 | `kol-branding/apps/workspace/src/App.jsx` |
| 3 | 1 | `kol-mirror/src/components/mirror/MobileStudio.jsx` |
| 3 | 1 | `kol-website/apps/record/src/components/DashboardMetrics.jsx` |

## Import

```jsx
import { SegmentedToggle } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-mirror/src/components/mirror/MobileStudio.jsx`:

```jsx
<SegmentedToggle
                value={hall.id}
                onChange={(id) => state.selectHall(id)}
                options={HALLS.map((h) => ({ value: h.id, label: h.label }))}
                size="sm"
                className="w-full"
              />
```

From `kol-atlas/apps/workspace/src/App.jsx`:

```jsx
<SegmentedToggle className="mt-4" size="sm" ariaLabel="Language" value={shown.lang} onChange={setLang} options={langs.map((t) => ({ value: t.lang, label: t.label }))} />
```

From `kol-monitor/src/pages/dev/TabStyles.jsx`:

```jsx
<SegmentedToggle options={OPTIONS} value={v} onChange={setV} size="sm" ariaLabel="Sheet" />
```

From `kol-website/apps/record/src/components/DashboardMetrics.jsx`:

```jsx
<SegmentedToggle value={range} onChange={setRange} options={RANGES.map((r) => ({ value: r, label: `${r}d` }))} />
```

From `kol-atlas/apps/workspace/src/components/lockup/LiveLockup.jsx`:

```jsx
<SegmentedToggle size="sm" value={s.variant} onChange={(v) => set({ variant: v })} options={VARIANTS} />
```
