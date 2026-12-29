# ToggleGroup

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** none
- **Tags:** `used-by/kol-branding` `used-by/kol-chess` `used-by/kol-fxr` `used-by/kol-website`
- **Real-world usages found:** 52 across 41 files in 4 apps
- **Weighted inbound:** 126★ across 41 edges: 3×4★ · 38×3★
- **Used in:** kol-branding, kol-chess, kol-fxr, kol-website
- **Drawn by:** Bezier, BrowseBar, BrowseControls, ButtonGroup, DocumentEditor, EditBar, EndPointSelect, EnvelopeGenerator, EnvelopeModeToggle, FontBar, HubSettings, MediaInspector and 13 more, which reach kol-foundry, kol-hq, kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 3 | `kol-branding/apps/brand/src/deck/SlideInspector.jsx` |
| 4 | 3 | `kol-branding/apps/brand/src/studiolab/components/export/export-panel.jsx` |
| 4 | 3 | `kol-chess/src/stats/StatsPage.jsx` |
| 3 | 2 | `kol-branding/apps/brand/src/studiolab/components/backgrounds/background-controls.jsx` |
| 3 | 2 | `kol-branding/apps/brand/src/studiolab/components/colors/gradient-studio.jsx` |
| 3 | 2 | `kol-branding/apps/brand/src/studiolab/components/guidelines/guidelines-workspace.jsx` |
| 3 | 2 | `kol-branding/apps/brand/src/studiolab/components/icons/icon-controls.jsx` |
| 3 | 2 | `kol-website/apps/web/src/components/sections/foundry/FoundryNextKolbox.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/deck/DeckEditor.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/backgrounds/generator-controls.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/brand/brand-preview.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/canvas/svg-preview-canvas.jsx` |
| … | | _29 more_ |

## Import

```jsx
import { ToggleGroup } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/apps/brand/src/deck/DeckEditor.jsx`:

```jsx
<ToggleGroup track ariaLabel="Edit or lock" value={locked ? 'lock' : 'edit'} onChange={(v) => setLocked(v === 'lock')}
            options={[{ value: 'edit', ariaLabel: 'Edit', icon: 'pen-nib' }, { value: 'lock', ariaLabel: 'Lock', icon: 'lock' }]} />
```

From `kol-chess/src/stats/StatsPage.jsx`:

```jsx
<ToggleGroup size="md" ariaLabel="Period" options={RANGES} value={filter.from === ALL && filter.to === ALL ? filter.days : null}
          onChange={(days) => onChange({ ...filter, days, from: ALL, to: ALL })} />
```

From `kol-fxr/src/typelab/RailSections.jsx`:

```jsx
<ToggleGroup ariaLabel={label} className="w-full" value={value} onChange={onChange}
    options={set.map(([v, icon, word]) => ({ value: v, label: <><IconLoader name={icon} size={16} />
```

From `kol-website/apps/foundry/src/TypefacePageNext.jsx`:

```jsx
<ToggleGroup variant="icons" value={align} onChange={setAlign}
                      options={['left', 'center', 'right'].map((a) => ({ value: a, icon: `text-align-${a}`, ariaLabel: `Align ${a}` }))} />
```

From `kol-branding/apps/brand/src/studiolab/components/backgrounds/background-controls.jsx`:

```jsx
<ToggleGroup
                type="single"
                value={look.variant}
                onValueChange={(value) =>
```
