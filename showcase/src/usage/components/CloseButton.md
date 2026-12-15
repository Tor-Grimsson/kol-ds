# CloseButton

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-foundry` `used-by/kol-fxr`
- **Origin:** `kol-fxr/src/editor/OutputView.jsx#L133-L139`
- **Real-world usages found:** 11 across 11 files in 2 apps
- **Weighted inbound:** 33★ across 11 edges — 11×3★
- **Used in:** kol-foundry, kol-fxr
- **Drawn by:** ControlSection, DetailsOverlay, FullscreenOverlay, InspectorSection, LabeledControlSection, MediaInspector, ModalColorModes, ModalHeader, Rail, RailRow, RailSection, Section and 8 more, which reach kol-atlas, kol-branding, kol-chess, kol-hq, kol-mirror, kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-foundry/tg-media/repos/typelab-ref/prototypo/app/scripts/components/indivMode/create-param-group.components.jsx` |
| 3 | 1 | `kol-foundry/tg-media/repos/typelab-ref/prototypo/app/scripts/components/prototypo-canvas.components.jsx` |
| 3 | 1 | `kol-foundry/tg-media/repos/typelab-ref/prototypo/app/scripts/components/prototypo-text.components.jsx` |
| 3 | 1 | `kol-foundry/tg-media/repos/typelab-ref/prototypo/app/scripts/components/prototypo-word.components.jsx` |
| 3 | 1 | `kol-foundry/tg-media/repos/typelab-ref/prototypo/app/scripts/components/slider-tooltip.components.jsx` |
| 3 | 1 | `kol-foundry/tg-tools/kol-typelab/_ref/prototypo/app/scripts/components/indivMode/create-param-group.components.jsx` |
| 3 | 1 | `kol-foundry/tg-tools/kol-typelab/_ref/prototypo/app/scripts/components/prototypo-canvas.components.jsx` |
| 3 | 1 | `kol-foundry/tg-tools/kol-typelab/_ref/prototypo/app/scripts/components/prototypo-text.components.jsx` |
| 3 | 1 | `kol-foundry/tg-tools/kol-typelab/_ref/prototypo/app/scripts/components/prototypo-word.components.jsx` |
| 3 | 1 | `kol-foundry/tg-tools/kol-typelab/_ref/prototypo/app/scripts/components/slider-tooltip.components.jsx` |
| 3 | 1 | `kol-fxr/src/editor/OutputView.jsx` |

## Import

```jsx
import { CloseButton } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-foundry/tg-media/repos/typelab-ref/prototypo/app/scripts/components/prototypo-canvas.components.jsx`:

```jsx
<CloseButton
						click={() => {
							this.props.close('glyph');
						}}
					/>
```

From `kol-fxr/src/editor/OutputView.jsx`:

```jsx
<CloseButton variant="media" label="Close preview" data-output-close
          onClick={() => { if (window.history.length > 1) window.history.back(); else window.location.replace(`/${back}`) }}
          className="fixed top-[max(12px,env(safe-area-inset-top))] right-3 z-10" />
```

From `kol-foundry/tg-media/repos/typelab-ref/prototypo/app/scripts/components/prototypo-word.components.jsx`:

```jsx
<CloseButton
							click={() => {
								this.props.close('word');
							}}
						/>
```

From `kol-foundry/tg-media/repos/typelab-ref/prototypo/app/scripts/components/indivMode/create-param-group.components.jsx`:

```jsx
<CloseButton click={this.close} />
```

From `kol-foundry/tg-media/repos/typelab-ref/prototypo/app/scripts/components/slider-tooltip.components.jsx`:

```jsx
<CloseButton click={this.closeTooltip} />
```
