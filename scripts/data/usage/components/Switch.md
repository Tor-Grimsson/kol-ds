# Switch

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Family:** none
- **Tags:** `used-by/kol-branding` `used-by/kol-chess` `used-by/kol-fxr` `used-by/kol-monitor`
- **Real-world usages found:** 33 across 28 files in 4 apps
- **Weighted inbound:** 84★ across 28 edges: 28×3★
- **Used in:** kol-branding, kol-chess, kol-fxr, kol-monitor
- **Drawn by:** FontWindow, MediaInspector, ModalRollScopes, MotionWindow, PopoverEffect, RailTweaks, SettingsSections, WindowExport, WindowGenerator, WindowNew, which reach kol-hq, kol-mirror, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-branding/apps/brand/src/studiolab/components/guidelines/guideline-section-group.jsx` |
| 3 | 2 | `kol-branding/apps/brand/src/studiolab/components/typography/font-filters.jsx` |
| 3 | 2 | `kol-fxr/src/editor/labs/Params.jsx` |
| 3 | 2 | `kol-fxr/src/tune/Rules.jsx` |
| 3 | 2 | `kol-fxr/src/typelab/RailSections.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/backgrounds/generator-controls.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/brand-dna/brand-dna-workspace.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/colors/color-export.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/colors/shades-studio.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/effects/fields.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/export/token-settings.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/logo/logo-export-panel.jsx` |
| … | | _16 more_ |

## Import

```jsx
import { Switch } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/apps/brand/src/studiolab/components/brand-dna/brand-dna-workspace.jsx`:

```jsx
<Switch
                          id={`dna-ignore-${item.id}`}
                          checked={item.ignoreBackground ?? ignoreBackground}
                          onCheckedChange={(value) => setImageBackground(item.id, value)}
                        />
```

From `kol-chess/src/screens/Analysis.jsx`:

```jsx
<Switch size="sm" checked={Boolean(engine?.engineOn)} onChange={(on) => engine?.setEngineOn(on)} aria-label="Engine" />
```

From `kol-fxr/src/editor/labs/Params.jsx`:

```jsx
<Switch variant="bare" aria-label={label} checked={!!on} onChange={(v) => onChange(!!v)} />
```

From `kol-monitor/src/pages/StagePage.jsx`:

```jsx
<Switch size="xs" checked={checked} onChange={onChange} aria-label={label} />
```

From `kol-branding/apps/brand/src/studiolab/components/export/token-settings.jsx`:

```jsx
<Switch
                  id={`section-${section}`}
                  checked={settings.sections[section] ?? true}
                  onCheckedChange={() => toggleSection(section)}
                  disabled={section === "shades" && !settings.sections.colors}
                />
```
