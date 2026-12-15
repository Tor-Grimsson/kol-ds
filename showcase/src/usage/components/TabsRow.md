# TabsRow

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-atlas` `used-by/kol-branding` `used-by/kol-chess` `used-by/kol-fxr` `used-by/kol-mirror` `used-by/kol-monitor` `used-by/kol-website`
- **Origin:** `kol-fxr/src/editor/shell/windows/WindowFrame.jsx#L11-L40`
- **Real-world usages found:** 34 across 26 files in 7 apps
- **Weighted inbound:** 80★ across 26 edges — 2×4★ · 24×3★
- **Used in:** kol-atlas, kol-branding, kol-chess, kol-fxr, kol-mirror, kol-monitor, kol-website
- **Drawn by:** AppFloatNav, CatalogLibrary, CatalogSearch, ChartHead, CommandOverlay, DeckScreenChrome, DeckSections, DocsCopyPage, DocsHome, DocsSearchField, DocsTopRail, DocumentHeader and 52 more, which reach kol-foundry, kol-hq

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 3 | `kol-branding/apps/brand/src/lab/App.jsx` |
| 4 | 3 | `kol-fxr/src/editor/labs/Params.jsx` |
| 3 | 2 | `kol-monitor/src/pages/dev/TabStyles.jsx` |
| 3 | 2 | `kol-website/apps/foundry/src/TypefacePageNext.jsx` |
| 3 | 2 | `kol-website/apps/foundry/src-a/TypefacePageNext.jsx` |
| 3 | 2 | `kol-website/apps/web/src/components/sections/foundry/FoundryNextKolbox.jsx` |
| 3 | 1 | `kol-atlas/apps/workspace/src/components/Sheet.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/document/App.jsx` |
| 3 | 1 | `kol-branding/packages/kol-styleguide/src/IconBrowser.jsx` |
| 3 | 1 | `kol-branding/packages/kol-styleguide/src/LayoutType.jsx` |
| 3 | 1 | `kol-branding/packages/kol-styleguide/src/lab/ModalLab.jsx` |
| 3 | 1 | `kol-chess/src/PageHeader.jsx` |
| … | | _14 more_ |

## Import

```jsx
import { TabsRow } from '@kolkrabbi/kol-component'
```

## Real usage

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

From `kol-branding/apps/brand/src/document/App.jsx`:

```jsx
<TabsRow variant="text" size={12} tracked tabs={options} value={rail} onChange={pick} ariaLabel="Frame" />
```

From `kol-chess/src/PageHeader.jsx`:

```jsx
<TabsRow tabs={tabs} value={tab} onChange={onTabChange} />
```

From `kol-fxr/src/editor/labs/Params.jsx`:

```jsx
<TabsRow variant="track" className="w-full" tabs={OFF_ON} value={on ? 'on' : 'off'} onChange={(v) => onChange(v === 'on')} />
```
