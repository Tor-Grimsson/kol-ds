# RailSection

- **Package:** `@kolkrabbi/kol-workshop`
- **Category:** shell
- **Real-world usages found:** 5 across 4 files in 3 apps
- **Weighted inbound:** 12★ across 4 edges — 4×3★
- **Used in:** kol-mirror, kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-mirror/src/components/hall-of-mirrors/PatchTableOverlay.jsx` |
| 3 | 1 | `kol-monitor/src/overlays/PatchTableOverlay.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/workshop/shell/RightRail.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/workshop/shell/ShellRail.jsx` |

## Import

```jsx
import { RailSection } from '@kolkrabbi/kol-workshop'
```

## Real usage

From `kol-mirror/src/components/hall-of-mirrors/PatchTableOverlay.jsx`:

```jsx
<RailSection label="Patch matrix">
          {cables.length === 0 ? <RailHint>No cables</RailHint> : <Table variant="simple" compact width="column" columns={columns} rows={rows} className="w-full" />
```

From `kol-monitor/src/overlays/PatchTableOverlay.jsx`:

```jsx
<RailSection>
          <RailRow label="From" align="fill" labelWidth={48}>
            <div className="flex w-full gap-2">
              <Dropdown size="sm" className="flex-1" options={placeholder('From module').concat(modules)} value={pick.from} onChange={pickFrom} ariaLabel="From module" />
```

From `kol-website/apps/web/src/components/workshop/shell/RightRail.jsx`:

```jsx
<RailSection level={1} label="Links" count={pins.length + allActions.length + related.length}>
        <div className="shell-rail-stack-inner">
          {group('pinned', 'Pinned', pins.length,
            pins.map((p) => (
              <RailRow key={p.path} to={p.path} icon={IconComponent ? <IconComponent name="pushpin" size={14} />
```

From `kol-mirror/src/components/hall-of-mirrors/PatchTableOverlay.jsx`:

```jsx
<RailSection label="Add a cable">
          <RailRow label="From" align="fill" labelWidth="auto">
            <div className="flex w-full gap-2"><Dropdown className="flex-1 min-w-0" options={fromOptions} value={pick.from} onChange={(v) => setPick({ from: v, to: '' })} ariaLabel="From" />
```

From `kol-website/apps/web/src/components/workshop/shell/ShellRail.jsx`:

```jsx
<RailSection
          level={1}
          label={label}
          to={labelTo}
          count={leafCount}
          collapsed={mode === 'full' ? false : navCollapsed}
          onToggle={handleToggle}
          onNavigate={onNavigate}
          icon={IconLoader}
        >
          {body}
        </RailSection>
```
