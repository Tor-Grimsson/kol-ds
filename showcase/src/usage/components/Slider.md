# Slider

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-branding` `used-by/kol-foundry` `used-by/kol-fxr` `used-by/kol-mirror` `used-by/kol-monitor` `used-by/kol-website`
- **Origin:** `packages/component/src/molecules/Slider.jsx (the docstring and the signature disagree) · packages/theme/kol-components-atoms.css#L674 (`.slider-black`)`
- **Real-world usages found:** 76 across 42 files in 6 apps
- **Weighted inbound:** 139★ across 42 edges — 3×5★ · 7×4★ · 32×3★
- **Used in:** kol-branding, kol-foundry, kol-fxr, kol-mirror, kol-monitor, kol-website
- **Drawn by:** ColorPickerPopover, EndPointSelect, EnvelopeGenerator, EnvelopeModeToggle, Fader, KineticPanel, LabeledControl, MediaInspector, MotionWindow, ParamSheet, PlaybackBar, PopoverEffect and 14 more, which reach kol-atlas, kol-chess, kol-hq

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 5 | 11 | `kol-website/apps/web-cli/src/versions/b/net.jsx` |
| 5 | 3 | `kol-website/apps/foundry/src-c/components/foundry/TypefaceVariablePreview.jsx` |
| 5 | 3 | `kol-website/apps/web/src/components/foundry/TypefaceVariablePreview.jsx` |
| 4 | 4 | `kol-mirror/src/components/hall-of-mirrors/MasterModule.jsx` |
| 4 | 3 | `kol-fxr/src/editor/shell/properties/Parameters.jsx` |
| 4 | 3 | `kol-website/apps/foundry/src/TypefacePageNext.jsx` |
| 4 | 3 | `kol-website/apps/foundry/src-a/TypefacePageNext.jsx` |
| 4 | 3 | `kol-website/apps/foundry/src-c/components/foundry/TypeTester.jsx` |
| 4 | 3 | `kol-website/apps/web/src/components/foundry/TypeTester.jsx` |
| 4 | 3 | `kol-website/apps/web/src/components/sections/foundry/FoundryNextKolbox.jsx` |
| 3 | 2 | `kol-fxr/src/editor/labs/Params.jsx` |
| 3 | 2 | `kol-mirror/src/components/hall-of-mirrors/ExpressionReference.jsx` |
| … | | _30 more_ |

## Import

```jsx
import { Slider } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/apps/brand/src/studiolab/components/colors/channel-slider.jsx`:

```jsx
<Slider
        id={id}
        aria-label={label}
        value={[value]}
        min={min}
        max={max}
        step={step}
        onValueChange={([next]) => onChange(next ?? value)}
        trackStyle={{ background: gradient }}
      />
```

From `kol-foundry/tg-media/repos/typelab-ref/prototypo/app/scripts/components/onboarding/onboarding-slider.components.jsx`:

```jsx
<Slider
					className="onboarding-slider-controller"
					changeParam={infos =>
						onChange({
							value: infos.value,
							name: infos.name,
							force: true,
						})
					}
					label={label}
					min={min}
					max={max}
					realMin={min}
					realMax={max}
					maxAdvised={max}
					minAdvised={min}
					name={name}
					value={value}
				/>
```

From `kol-fxr/src/editor/modes/pattern/RuleRow.jsx`:

```jsx
<Slider
          min={0}
          max={100}
          value={Math.round(rule.opacity * 100)}
          onChange={(v) => set({ opacity: v / 100 })}
        />
```

From `kol-mirror/src/components/hall-of-mirrors/FxUnit.jsx`:

```jsx
<Slider
                      label=""
                      min={primarySpec.min}
                      max={primarySpec.max}
                      step={primarySpec.step}
                      value={fxItem.params[primaryKey] ?? primarySpec.default}
                      onChange={(v) =>
```

From `kol-website/apps/foundry/src-c/components/foundry/TypeTester.jsx`:

```jsx
<Slider readoutPreset="rail" displayWidth={4}
            label="Leading"
            min={0}
            max={50}
            value={leading}
            onChange={setLeading}
            className="hidden md:flex w-56"
            formatValue={(val) => 90 + val}
          />
```
