# TabsRow

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-branding` `used-by/kol-chess` `used-by/kol-fxr` `used-by/kol-mirror` `used-by/kol-monitor` `used-by/kol-website`
- **Origin:** `kol-fxr/src/editor/shell/windows/WindowFrame.jsx#L11-L40`
- **Real-world usages found:** 40 across 29 files in 6 apps
- **Weighted inbound:** 90★ across 29 edges: 3×4★ · 26×3★
- **Used in:** kol-branding, kol-chess, kol-fxr, kol-mirror, kol-monitor, kol-website
- **Drawn by:** CatalogLibrary, CatalogSearch, ChartHead, CommandOverlay, DeckScreenChrome, DeckSections, DocsCopyPage, DocsHome, DocsSearchField, DocsTopRail, DocumentHeader, EditorRightRail and 41 more, which reach kol-foundry, kol-hq

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 3 | `kol-branding/apps/brand/src/lab/App.jsx` |
| 4 | 3 | `kol-fxr/src/editor/labs/Params.jsx` |
| 4 | 3 | `kol-fxr/src/editor/shell/export/WindowClip.jsx` |
| 3 | 2 | `kol-fxr/src/editor/pages/Labs.jsx` |
| 3 | 2 | `kol-fxr/src/fx/SourceRail.jsx` |
| 3 | 2 | `kol-website/apps/foundry/src/TypefacePageNext.jsx` |
| 3 | 2 | `kol-website/apps/foundry/src-a/TypefacePageNext.jsx` |
| 3 | 2 | `kol-website/apps/web/src/components/sections/foundry/FoundryNextKolbox.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/document/App.jsx` |
| 3 | 1 | `kol-branding/apps/lab/src/IconBrowser.jsx` |
| 3 | 1 | `kol-branding/packages/kol-styleguide/src/LayoutType.jsx` |
| 3 | 1 | `kol-branding/packages/kol-styleguide/src/lab/ModalLab.jsx` |
| … | | _17 more_ |

## Import

```jsx
import { TabsRow } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-mirror/src/components/mirror/MobileStudio.jsx`:

```jsx
<TabsRow
                variant="track"
                choice
                value={hall.id}
                onChange={(id) => state.selectHall(id)}
                tabs={HALLS.map((h) => ({ value: h.id, label: h.label }))}
                size="sm"
                className="w-full"
              />
```

From `kol-branding/apps/brand/src/document/App.jsx`:

```jsx
<TabsRow variant="text" size={12} tracked tabs={options} value={rail} onChange={pick} ariaLabel="Frame" />
```

From `kol-chess/src/chess/apparatus/ChessDeskSet.jsx`:

```jsx
<TabsRow variant="cell" tabs={cells} value={cell} onChange={onCell} />
```

From `kol-fxr/src/editor/labs/Params.jsx`:

```jsx
<TabsRow variant="track" className="w-full" tabs={OFF_ON} value={on ? 'on' : 'off'} onChange={(v) => onChange(v === 'on')} />
```

From `kol-monitor/src/stage/StageParams.jsx`:

```jsx
<TabsRow variant="chip" size="xs" ariaLabel="Modules" value={g.id} onChange={setTab} tabs={groups.map((x) => ({ id: x.id, label: x.label }))} />
```
