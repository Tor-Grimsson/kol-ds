# ControlSlider

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** none
- **Tags:** `used-by/kol-branding` `used-by/kol-chess` `used-by/kol-foundry` `used-by/kol-fxr` `used-by/kol-mirror` `used-by/kol-monitor` `used-by/kol-website`
- **Real-world usages found:** 50 across 34 files in 7 apps
- **Weighted inbound:** 107★ across 34 edges: 5×4★ · 29×3★
- **Used in:** kol-branding, kol-chess, kol-foundry, kol-fxr, kol-mirror, kol-monitor, kol-website
- **Drawn by:** ControlSliderGroup, EndPointSelect, EnvelopeGenerator, EnvelopeModeToggle, KineticPanel, KnobCv, MediaInspector, MotionWindow, ParamSheet, PickerFill, PlaybackBar, PopoverEffect and 13 more, which reach kol-chrome-vcap, kol-hq

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 4 | `kol-mirror/src/components/hall-of-mirrors/MasterModule.jsx` |
| 4 | 3 | `kol-fxr/src/editor/shell/properties/Parameters.jsx` |
| 4 | 3 | `kol-website/apps/web/src/components/foundry/TypeTester.jsx` |
| 4 | 3 | `kol-website/apps/web/src/components/foundry/TypefaceVariablePreview.jsx` |
| 4 | 3 | `kol-website/apps/web/src/components/sections/foundry/FoundryNextKolbox.jsx` |
| 3 | 2 | `kol-fxr/src/editor/labs/Params.jsx` |
| 3 | 2 | `kol-mirror/src/components/hall-of-mirrors/ExpressionReference.jsx` |
| 3 | 2 | `kol-mirror/src/components/hall-of-mirrors/FxUnit.jsx` |
| 3 | 2 | `kol-mirror/src/components/hall-of-mirrors/SymphonyMixer.jsx` |
| 3 | 2 | `kol-mirror/src/components/hall-of-mirrors/TrailUnit.jsx` |
| 3 | 1 | `kol-branding/apps/lab/src/IconBrowser.jsx` |
| 3 | 1 | `kol-chess/src/play/NewGame.jsx` |
| … | | _22 more_ |

## Import

```jsx
import { ControlSlider } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-chess/src/play/NewGame.jsx`:

```jsx
<ControlSlider min={0} max={4} step={1} value={tune.sharpness} onChange={tune.setSharpness} />
```

From `kol-fxr/src/typelab/views/FontView.jsx`:

```jsx
<ControlSlider className="inline-flex" aria-label="Cell size" min={0.5} max={2} step={0.05} value={size} onChange={onSize} />
```

From `kol-mirror/src/components/mixer/ChannelMaster.jsx`:

```jsx
<ControlSlider variant="panel" direction="vertical" length={h} min={0} max={100} value={value} onChange={onChange} />
```

From `kol-monitor/src/modules/parametric/Fader.jsx`:

```jsx
<ControlSlider variant="panel" value={value} onChange={onChange} onHold={setHeld} length={height} {...props} />
```

From `kol-branding/apps/lab/src/IconBrowser.jsx`:

```jsx
<ControlSlider length={120} />
```
