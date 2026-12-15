# RailRow

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Docs
- **Tags:** `family/docs` `used-by/kol-mirror` `used-by/kol-monitor` `used-by/kol-website`
- **Real-world usages found:** 15 across 6 files in 3 apps
- **Weighted inbound:** 19★ across 6 edges — 1×4★ · 5×3★
- **Used in:** kol-mirror, kol-monitor, kol-website
- **Drawn by:** ExhibitSidebar, RightRail, ShellRail, ShellRailModeContext, ShellSidebar, TagModeOverlay, which reach kol-atlas, kol-fxr, kol-hq

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 6 | `kol-website/apps/web/src/components/workshop/shell/RightRail.jsx` |
| 3 | 2 | `kol-mirror/src/components/hall-of-mirrors/PatchTableOverlay.jsx` |
| 3 | 2 | `kol-monitor/src/overlays/PatchTableOverlay.jsx` |
| 3 | 2 | `kol-website/apps/web/src/components/workshop/shell/ShellRail.jsx` |
| 3 | 2 | `kol-website/apps/web/src/components/workshop/tags/TagModeOverlay.jsx` |
| 3 | 1 | `kol-monitor/src/rack/ModuloSidebar.jsx` |

## Import

```jsx
import { RailRow } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-mirror/src/components/hall-of-mirrors/PatchTableOverlay.jsx`:

```jsx
<RailRow label="From" align="fill" labelWidth="auto">
            <div className="flex w-full gap-2"><Dropdown className="flex-1 min-w-0" options={fromOptions} value={pick.from} onChange={(v) => setPick({ from: v, to: '' })} ariaLabel="From" />
```

From `kol-monitor/src/overlays/PatchTableOverlay.jsx`:

```jsx
<RailRow label="From" align="fill" labelWidth={48}>
            <div className="flex w-full gap-2">
              <Dropdown size="sm" className="flex-1" options={placeholder('From module').concat(modules)} value={pick.from} onChange={pickFrom} ariaLabel="From module" />
```

From `kol-website/apps/web/src/components/workshop/shell/RightRail.jsx`:

```jsx
<RailRow
                  key={`own-${tag}`}
                  onClick={() => onTagClick?.(tag)}
                  /* the hash wears the tag's namespace color (W17), the same hue its chip and graph node wear */
                  icon={IconComponent ? <span className="inline-flex" style={{ color: hueOf(tag) }}><IconComponent name="hash-02" size={14} />
```

From `kol-mirror/src/components/hall-of-mirrors/PatchTableOverlay.jsx`:

```jsx
<RailRow label="To" align="fill" labelWidth="auto">
            <div className="flex w-full gap-2"><Dropdown className="flex-1 min-w-0" options={toOptions} value={pick.to} onChange={(to) => setPick((p) => ({ ...p, to }))} ariaLabel="To" />
```

From `kol-monitor/src/overlays/PatchTableOverlay.jsx`:

```jsx
<RailRow label="To" align="fill" labelWidth={48}>
            <div className="flex w-full gap-2">
              <Dropdown size="sm" className="flex-1" options={placeholder('To module').concat(modules)} value={pick.to} onChange={pickTo} ariaLabel="To module" />
```
