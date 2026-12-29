# Menu

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-branding` `used-by/kol-chess` `used-by/kol-foundry` `used-by/kol-fxr` `used-by/kol-monitor` `used-by/kol-website`
- **Real-world usages found:** 51 across 43 files in 6 apps
- **Weighted inbound:** 132★ across 43 edges: 3×4★ · 40×3★
- **Used in:** kol-branding, kol-chess, kol-foundry, kol-fxr, kol-monitor, kol-website
- **Drawn by:** AccountMenu, Breadcrumb, BrowseBar, BrowseControls, CatalogSearch, ChartHead, ContextMenu, DatePicker, DeckScreenChrome, DocumentHeader, FilledTriggers, HomeRail and 43 more, which reach kol-chrome-vcap, kol-hq, kol-mirror

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 3 | `kol-fxr/src/editor/pages/Home.jsx` |
| 4 | 3 | `kol-fxr/src/editor/shell/Properties.jsx` |
| 4 | 3 | `kol-website/apps/metric/src/dashboard/Recap.jsx` |
| 3 | 2 | `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx` |
| 3 | 2 | `kol-website/apps/metric/src/dashboard/Dashboard.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/manual/App.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/layout/mobile-nav.jsx` |
| 3 | 1 | `kol-branding/apps/lab/src/IconBrowser.jsx` |
| 3 | 1 | `kol-chess/src/chess/apparatus/ChessDeskSet.jsx` |
| 3 | 1 | `kol-chess/src/screens/Analysis.jsx` |
| 3 | 1 | `kol-chess/src/screens/Frame.jsx` |
| 3 | 1 | `kol-foundry/tg-tools/kol-typelab/src/pages/Home.jsx` |
| … | | _31 more_ |

## Import

```jsx
import { Menu } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-chess/src/chess/apparatus/ChessDeskSet.jsx`:

```jsx
<Menu align="end" aria-label="Board settings"
      trigger={({ open, props }) => <Button {...props} iconOnly="gear" aria-label="Board settings" aria-expanded={open} data-board-gear />
```

From `kol-foundry/tg-tools/kol-typelab/src/pages/Home.jsx`:

```jsx
<Menu align="end" minWidth={220} items={createItems} trigger={({ props }) => (
        <Button variant="accent" size="md" iconLeft="plus" iconRight="chevron-down" {...props} data-create>Create</Button>
      )} />
```

From `kol-fxr/src/deck/DeckScreen.jsx`:

```jsx
<Menu aria-label="Export" anchor={exportAt} open={!!exportAt} onClose={() => setExportAt(null)} onSelect={(row) => row.run?.()}
        groups={[exports.map(([label, run]) => ({ label, run }))]} />
```

From `kol-monitor/src/rack/ModuleMenu.jsx`:

```jsx
<Menu aria-label="Module" anchor={at?.anchor} open={!!at} onClose={() => setAt(null)}
      onSelect={(row) => { setAt(null); row.run?.() }} groups={[rows]} />
```

From `kol-website/apps/metric/src/dashboard/Dashboard.jsx`:

```jsx
<Menu aria-label="Sites" minWidth={224}
              items={siteItems}
              trigger={({ props }) => (
                <ButtonBase hover={false} {...props} className="inline-flex items-center gap-1 cursor-pointer select-none text-[var(--kol-oq-48)] hover:text-[var(--kol-oq-96)] transition-colors">
                  {siteName.toUpperCase()}<IconLoader name="chevron-down" size={12} />
```
