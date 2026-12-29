# SettingsSections

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-branding` `used-by/kol-chrome-vcap` `used-by/kol-foundry` `used-by/kol-mirror` `used-by/kol-website`
- **Real-world usages found:** 18 across 9 files in 5 apps
- **Weighted inbound:** 32★ across 9 edges: 1×5★ · 3×4★ · 5×3★
- **Used in:** kol-branding, kol-chrome-vcap, kol-foundry, kol-mirror, kol-website
- **Drawn by:** AppItemMenuProvider, HubSettings, HubSettingsRail, MediaInspector, which reach kol-chess, kol-fxr, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 5 | 3 | `kol-branding/packages/kol-styleguide/src/TypeLab.jsx` |
| 4 | 3 | `kol-branding/packages/kol-styleguide/src/ColorLab.jsx` |
| 4 | 3 | `kol-branding/packages/kol-styleguide/src/LockupLab.jsx` |
| 4 | 3 | `kol-chrome-vcap/web/options/live.jsx` |
| 3 | 2 | `kol-branding/packages/kol-styleguide/src/ComboLab.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/hub/App.jsx` |
| 3 | 1 | `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx` |
| 3 | 1 | `kol-mirror/src/components/mirror/StudioRail.jsx` |
| 3 | 1 | `kol-website/apps/metric/src/dashboard/Dashboard.jsx` |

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

From `kol-chrome-vcap/web/options/live.jsx`:

```jsx
<SettingsSections sections={[{ rows: [
        { label: 'scale', type: 'choice', options: ['0.5', '1', '2'], value: form.scale, onChange: set('scale') },
        { label: 'format', type: 'choice', options: ['auto', 'mp4', 'webm'], value: form.format, onChange: set('format') },
        { label: 'margin', align: 'fill', render: () => <Input type="number" min={0} step={1} width="100%" aria-label="margin" value={form.margin} onChange={(e) => set('margin')(e.target.value)} />
```

From `kol-website/apps/metric/src/dashboard/Dashboard.jsx`:

```jsx
<SettingsSections divided sections={[
      ...(latest ? [{ label: 'Latest deploy', rows: [{ id: 'latest', label: DEPLOY_STATE_LABELS[latest.state] || latest.state, value: timeAgo(latest.created) }] }] : []),
      /* Round 3 (user 2026-10-31): the Vercel deploys, each a link to its deployment: project left, state
```

From `kol-mirror/src/components/mirror/StudioRail.jsx`:

```jsx
<SettingsSections divided sections={tab === 'studio' ? studio : halls} />
```

From `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx`:

```jsx
<SettingsSections sections={metricSections} />
```
