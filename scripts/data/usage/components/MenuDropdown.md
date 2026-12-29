# MenuDropdown

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** none
- **Tags:** `used-by/kol-branding` `used-by/kol-chess` `used-by/kol-fxr` `used-by/kol-mirror` `used-by/kol-monitor` `used-by/kol-website`
- **Real-world usages found:** 105 across 61 files in 6 apps
- **Weighted inbound:** 192★ across 61 edges: 9×4★ · 52×3★
- **Used in:** kol-branding, kol-chess, kol-fxr, kol-mirror, kol-monitor, kol-website
- **Drawn by:** BrowseBar, BrowseControls, CatalogSearch, ControlsCard, DeckScreenChrome, DeckSections, EffectBody, EffectChips, EffectSourceCard, EndPointSelect, JourneyExplorer, KineticPanel and 52 more, which reach kol-chrome-vcap, kol-foundry

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 5 | `kol-mirror/src/components/hall-of-mirrors/modules/GeneratorModule.jsx` |
| 4 | 4 | `kol-fxr/src/editor/shell/properties/Parameters.jsx` |
| 4 | 4 | `kol-mirror/src/components/hall-of-mirrors/MasterModule.jsx` |
| 4 | 3 | `kol-chess/src/chess/apparatus/GameArchiveTable.jsx` |
| 4 | 3 | `kol-chess/src/screens/Play.jsx` |
| 4 | 3 | `kol-fxr/src/editor/pages/Morph.jsx` |
| 4 | 3 | `kol-fxr/src/fx/SourceRail.jsx` |
| 4 | 3 | `kol-mirror/src/components/hall-of-mirrors/SourceUnit.jsx` |
| 4 | 3 | `kol-website/apps/metric/src/dashboard/Dashboard.jsx` |
| 3 | 2 | `kol-branding/apps/brand/src/deck/SlideInspector.jsx` |
| 3 | 2 | `kol-branding/apps/lab/src/App.jsx` |
| 3 | 2 | `kol-branding/packages/kol-styleguide/src/SpecimenHeader.jsx` |
| … | | _49 more_ |

## Import

```jsx
import { MenuDropdown } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-chess/src/chess/apparatus/ChessSidebar.jsx`:

```jsx
<MenuDropdown
          value={selectedGameId ?? ''}
          onChange={(value) => onSelectGame(value || null)}
          options={(sampleGames || []).map((game) => ({
            value: game.id,
            label: `${game.player?.username} vs ${game.opponent?.username}`
          }))}
          className="board-playback__select"
        />
```

From `kol-fxr/src/editor/labs/Params.jsx`:

```jsx
<MenuDropdown fused={false}
              className="min-w-0 flex-1"
              value={k}
              options={order.map((x) => ({ value: x, label: byKey.get(x).label + (best.includes(x) ? ' ★' : '') }))}
              onChange={(v) => { if (v === k || bound(v)) return; const s = layer[k].source; unbind(k); bind(v, s) }}
            />
```

From `kol-mirror/src/components/hall-of-mirrors/FxUnit.jsx`:

```jsx
<MenuDropdown
                size="sm"
                options={CSS_BLEND_MODES.map(m =>
```

From `kol-website/apps/foundry/src/TypefacePageNext.jsx`:

```jsx
<MenuDropdown ariaLabel="Style" value={textStyle} onChange={(n) => setTextStyle(Number(n))}
                options={rows.map((r, i) => ({ value: i, label: `${typeface.displayName} ${r.label}` }))} />
```

From `kol-branding/apps/brand/src/deck/SlideInspector.jsx`:

```jsx
<MenuDropdown size="xs" className="w-full" options={FONT_OPTIONS} value={layer.font ?? 'sans'} onChange={set('font')} />
```
