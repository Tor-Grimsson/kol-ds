# TabsRow

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Real-world usages found:** 70 across 46 files in 7 apps
- **Weighted inbound:** 144★ across 46 edges — 6×4★ · 40×3★
- **Used in:** kol-atlas, kol-branding, kol-chess, kol-fxr, kol-mirror, kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 10 | `kol-fxr/src/editor/shell/properties/Typography.jsx` |
| 4 | 4 | `kol-fxr/src/editor/randomiser/RailRandomiser.jsx` |
| 4 | 4 | `kol-fxr/src/editor/shell/export/WindowExport.jsx` |
| 4 | 3 | `kol-branding/apps/brand-lab/src/App.jsx` |
| 4 | 3 | `kol-fxr/src/editor/labs/Params.jsx` |
| 4 | 3 | `kol-fxr/src/editor/shell/windows/WindowStroke.jsx` |
| 3 | 2 | `kol-fxr/src/editor/ui/RightRail.jsx` |
| 3 | 2 | `kol-fxr/src/writer/Writer.jsx` |
| 3 | 2 | `kol-monitor/src/pages/dev/TabStyles.jsx` |
| 3 | 1 | `kol-atlas/apps/workspace/src/components/Sheet.jsx` |
| 3 | 1 | `kol-branding/apps/document/src/App.jsx` |
| 3 | 1 | `kol-branding/apps/workspace/src/components/Sheet.jsx` |
| … | | _34 more_ |

## Import

```jsx
import { TabsRow } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/docs/Rails.jsx`:

```jsx
<TabsRow variant="kolbox" size="md" tabs={sections.map(([label]) => ({ value: label, label }))} value={current}
          onChange={(v) => onGo(sections.find(([label]) => label === v)[1])} className="bg-transparent!" />
```

From `kol-website/apps/record/src/pages/Dashboard.jsx`:

```jsx
<TabsRow
        className="mb-8"
        ariaLabel="Dashboard"
        value={tab}
        onChange={selectTab}
        tabs={TABS.map((t) => {
          const n = tabCount(t.id, board)
          return { id: t.id, label: n > 0 ? <>{t.label}<span className="text-meta ml-1.5">{n}</span></>
```

From `kol-atlas/apps/workspace/src/components/Sheet.jsx`:

```jsx
<TabsRow look="chip" tabs={tabs.map((x, i) => ({ id: String(i), label: x.label }))} value={String(active)} onChange={(id) => setActive(Number(id))} />
```

From `kol-branding/apps/brand-lab/src/App.jsx`:

```jsx
<TabsRow variant="text" size={12} tracked tabs={GROUPS} value={group} onChange={(g) => go({ group: g })} ariaLabel="Groups" />
```

From `kol-chess/src/PageHeader.jsx`:

```jsx
<TabsRow tabs={tabs} value={tab} onChange={onTabChange} />
```
