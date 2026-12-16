# Menu

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-atlas` `used-by/kol-branding` `used-by/kol-foundry` `used-by/kol-fxr`
- **Real-world usages found:** 37 across 30 files in 4 apps
- **Weighted inbound:** 93★ across 30 edges — 3×4★ · 27×3★
- **Used in:** kol-atlas, kol-branding, kol-foundry, kol-fxr
- **Drawn by:** AccountMenu, AppFloatNav, BrowseBar, BrowseControls, ButtonSplit, Card, CatalogSearch, CommandPalette, ContextMenu, DeckScreenChrome, DocumentHeader, Dropdown and 30 more, which reach kol-chess, kol-hq, kol-mirror, kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 3 | `kol-foundry/tg-tools/kol-typelab/src/pages/Home.jsx` |
| 4 | 3 | `kol-fxr/src/editor/pages/Home.jsx` |
| 4 | 3 | `kol-fxr/src/editor/shell/Properties.jsx` |
| 3 | 2 | `kol-atlas/apps/website/src/site/dashboard/shell/TopRail.jsx` |
| 3 | 1 | `kol-atlas/apps/manual/src/App.jsx` |
| 3 | 1 | `kol-atlas/apps/website/src/site/dashboard/shell/LeftRail.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/manual/App.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/layout/mobile-nav.jsx` |
| 3 | 1 | `kol-branding/packages/kol-styleguide/src/IconBrowser.jsx` |
| 3 | 1 | `kol-fxr/src/deck/DeckScreen.jsx` |
| 3 | 1 | `kol-fxr/src/editor/KolboxView.jsx` |
| 3 | 1 | `kol-fxr/src/editor/pages/Editor.jsx` |
| … | | _18 more_ |

## Import

```jsx
import { Menu } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-foundry/tg-tools/kol-typelab/src/pages/Home.jsx`:

```jsx
<Menu align="end" minWidth={220} items={createItems} trigger={({ props }) => (
              <Button variant="bare" {...props} className={`flex h-8 w-[111px] items-center justify-between rounded-[5px] bg-[var(--ui-info)] px-1 font-inter text-[12px] font-medium leading-4 text-[var(--kol-surface-on-primary)] ${QUIET}`} data-create>
                <span className="flex items-center gap-2"><span className="grid size-6 place-items-center"><IconLoader name="plus" size={18} />
```

From `kol-fxr/src/deck/DeckScreen.jsx`:

```jsx
<Menu aria-label="Export" anchor={exportAt} open={!!exportAt} onClose={() => setExportAt(null)} onSelect={(row) => row.run?.()}
        groups={[exports.map(([label, run]) => ({ label, run }))]} />
```

From `kol-atlas/apps/manual/src/App.jsx`:

```jsx
<Menu open={menu} onClose={() => setMenu(false)} />
```

From `kol-branding/packages/kol-styleguide/src/IconBrowser.jsx`:

```jsx
<Menu
      className="w-full min-w-0"
      minWidth={200}
      items={[]}
      trigger={({ open, props }) => (
        <button type="button" {...props} aria-label={`${g.label}, ${text}`} data-state={open ? 'open' : 'closed'} className={`kol-btn kol-btn-sm kol-mono-12 kol-dd-trigger kol-tone-primary w-full ${open ? 'kol-dd-trigger--open' : ''}`}>
          <span className="kol-dd-label"><span>{text}</span></span>
          <IconLoader name="chevron-down" size={12} className="kol-dd-caret" />
```

From `kol-fxr/src/editor/KolboxView.jsx`:

```jsx
<Menu aria-label="Home" anchor={leave} open={!!leave && !minimized && !editorAway} onClose={() => setLeave(null)}
        placement="right-start" groups={LEAVE} onSelect={() => { window.location.hash = '#/home' }} />
```
