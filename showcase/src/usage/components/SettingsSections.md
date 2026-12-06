# SettingsSections

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Real-world usages found:** 12 across 7 files in 3 apps
- **Weighted inbound:** 22★ across 7 edges — 1×4★ · 6×3★
- **Used in:** kol-branding, kol-mirror, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 3 | `kol-branding/packages/kol-styleguide/src/ColorLab.jsx` |
| 3 | 2 | `kol-branding/packages/kol-styleguide/src/ComboLab.jsx` |
| 3 | 2 | `kol-branding/packages/kol-styleguide/src/TypeLab.jsx` |
| 3 | 2 | `kol-website/apps/media/src/App.jsx` |
| 3 | 1 | `kol-branding/apps/brand-hub/src/App.jsx` |
| 3 | 1 | `kol-branding/packages/kol-styleguide/src/LockupLab.jsx` |
| 3 | 1 | `kol-mirror/src/components/mirror/StudioRail.jsx` |

## Import

```jsx
import { SettingsSections } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/packages/kol-styleguide/src/ColorLab.jsx`:

```jsx
<SettingsSections divided sections={[pairSection, { label: 'Foreground colors that pass AA', note: suggestions.length === 0 ? 'None at this hue. Move the background’s lightness.' : undefined, rows: suggestions.length === 0 ? [] : [
        { id: 'pick', label: 'Use', type: 'choice', value: '', onChange: (hex) => editAt(fgI, hex), options: suggestions.map((x) => ({ value: x.hex, label: `${x.hex}  ${ratioText(x.r)} : 1 ${contrastGrade(x.r)}` })) },
      ] }]} />
```

From `kol-mirror/src/components/mirror/StudioRail.jsx`:

```jsx
<SettingsSections divided sections={tab === 'studio' ? studio : halls} />
```

From `kol-website/apps/media/src/App.jsx`:

```jsx
<SettingsSections sections={mediaSettingsSections({ settings, onChange })} divided />
```

From `kol-branding/packages/kol-styleguide/src/ColorLab.jsx`:

```jsx
<SettingsSections divided sections={[pairSection, { label: 'Target', note: 'The foreground’s lightness moves until the pair reaches it.', rows: [
        { id: 'target', label: 'Ratio', type: 'slider', min: 1, max: 21, step: 0.5, value: target ?? Math.round(ratio * 2) / 2, displayWidth: 4, onChange: (t) => { setTarget(t); editAt(fgI, solveFor(t)) } },
      ] }]} />
```

From `kol-branding/packages/kol-styleguide/src/ComboLab.jsx`:

```jsx
<SettingsSections divided sections={[{ rows: [
        { id: 'layout', label: 'Preset', type: 'choice', value: combo.layout, onChange: (v) => set({ layout: v }), options: COMBO_LAYOUTS.map((l) => ({ value: l.id, label: l.label })) },
        { id: 'mark', label: logo ? 'Brand mark' : 'Mark slot', type: 'switch', on: !!combo.logo, onChange: (on) => set({ logo: on }) },
      ] }]} />
```
