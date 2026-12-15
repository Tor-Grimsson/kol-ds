# ToggleSwitch

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-atlas` `used-by/kol-branding` `used-by/kol-chess` `used-by/kol-foundry` `used-by/kol-fxr`
- **Real-world usages found:** 22 across 13 files in 5 apps
- **Weighted inbound:** 40★ across 13 edges — 1×4★ · 12×3★
- **Used in:** kol-atlas, kol-branding, kol-chess, kol-foundry, kol-fxr
- **Drawn by:** ControlSection, FontWindow, InspectorSection, LabeledControlSection, ModalRollScopes, MotionWindow, PopoverEffect, RailRow, RailSection, RailTweaks, Section, SettingsChipRow and 9 more, which reach kol-hq, kol-mirror, kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 9 | `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx` |
| 3 | 2 | `kol-atlas/apps/workspace/src/components/graphics/ColorLab.jsx` |
| 3 | 1 | `kol-atlas/apps/workspace/src/components/brandguide/AnotherCreation.jsx` |
| 3 | 1 | `kol-branding/packages/kol-styleguide/src/CardLogo.jsx` |
| 3 | 1 | `kol-chess/src/play/PlayPage.jsx` |
| 3 | 1 | `kol-fxr/src/editor/labs/Params.jsx` |
| 3 | 1 | `kol-fxr/src/editor/labs/Parts.jsx` |
| 3 | 1 | `kol-fxr/src/editor/mobile/screens/DevMobile.jsx` |
| 3 | 1 | `kol-fxr/src/editor/mobile/screens/ScreenSettings.jsx` |
| 3 | 1 | `kol-fxr/src/editor/pages/Morph.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/windows/WindowSettings.jsx` |
| 3 | 1 | `kol-fxr/src/tune/TunePanel.jsx` |
| … | | _1 more_ |

## Import

```jsx
import { ToggleSwitch } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/packages/kol-styleguide/src/CardLogo.jsx`:

```jsx
<ToggleSwitch
                variant="bare"
                aria-label={typeof toggleLabel === 'string' ? toggleLabel : undefined}
                checked={showFramework}
                onToggle={setShowFramework}
              />
```

From `kol-chess/src/play/PlayPage.jsx`:

```jsx
<ToggleSwitch
              size="sm"
              checked={extras}
              onChange={setExtras}
              aria-label="Show opponent internals"
            />
```

From `kol-atlas/apps/workspace/src/components/brandguide/AnotherCreation.jsx`:

```jsx
<ToggleSwitch variant="plain" label="Clearspace" checked={showFramework} onToggle={setShowFramework} />
```

From `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx`:

```jsx
<ToggleSwitch variant="float" checked={motion.loop} onChange={(on) => setMotion((m) => ({ ...(m || newMotion()), loop: on }))} aria-label="Loop" />
```

From `kol-fxr/src/editor/labs/Params.jsx`:

```jsx
<ToggleSwitch variant="bare" aria-label={p.label} checked={!!value} onChange={(v) => setProp(p.key, v)} />
```
