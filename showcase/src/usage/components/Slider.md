# Slider

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Real-world usages found:** 68 across 48 files in 6 apps
- **Weighted inbound:** 150★ across 48 edges — 1×5★ · 4×4★ · 43×3★
- **Used in:** kol-branding, kol-foundry, kol-fxr, kol-mirror, kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 5 | 3 | `kol-website/apps/web/src/components/foundry/TypefaceVariablePreview.jsx` |
| 4 | 4 | `kol-fxr/src/editor/shell/properties/Typography.jsx` |
| 4 | 4 | `kol-mirror/src/components/hall-of-mirrors/MasterModule.jsx` |
| 4 | 3 | `kol-fxr/src/editor/shell/properties/Parameters.jsx` |
| 4 | 3 | `kol-website/apps/web/src/components/sections/foundry/FoundryNextKolbox.jsx` |
| 3 | 2 | `kol-fxr/src/editor/compose/inspectors/KineticPanel.jsx` |
| 3 | 2 | `kol-fxr/src/editor/generate/ModalSettings.jsx` |
| 3 | 2 | `kol-fxr/src/editor/labs/Kinetic.jsx` |
| 3 | 2 | `kol-fxr/src/editor/labs/Params.jsx` |
| 3 | 2 | `kol-fxr/src/editor/labs/Parts.jsx` |
| 3 | 2 | `kol-mirror/src/components/hall-of-mirrors/ExpressionReference.jsx` |
| 3 | 2 | `kol-mirror/src/components/hall-of-mirrors/SymphonyMixer.jsx` |
| … | | _36 more_ |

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

From `kol-fxr/src/editor/generate/ModalSettings.jsx`:

```jsx
<Slider variant="dual" value={value[0]} value2={value[1]} min={x.min} max={x.max} step={x.step} disabled={disabled} aria-label={aria} label1={fmt(value[0])} label2={fmt(value[1])}
        onChange={(v) => set([Math.min(v, value[1]), value[1]])} onChange2={(v) => set([value[0], Math.max(v, value[0])])} />
```

From `kol-mirror/src/components/hall-of-mirrors/MasterModule.jsx`:

```jsx
<Slider
            label="Opacity"
            min={0} max={100} step={1}
            value={opacity}
            onChange={(v) => onMasterChange({ opacity: v })}
            formatValue={(v) => `${Math.round(v)}%`}
            variant="minimal"
          />
```

From `kol-website/apps/web/src/components/foundry/TypefaceVariablePreview.jsx`:

```jsx
<Slider readoutPreset="rail" displayWidth={4}
            label="Size"
            min={12}
            max={200}
            value={size}
            onChange={setSize}
            className="w-56"
          />
```
