# CloseButton

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Real-world usages found:** 12 across 12 files in 2 apps
- **Weighted inbound:** 36★ across 12 edges — 12×3★
- **Used in:** kol-foundry, kol-fxr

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
| 3 | 1 | `kol-fxr/src/editor/color/ModalColorModes.jsx` |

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

From `kol-fxr/src/editor/color/ModalColorModes.jsx`:

```jsx
<CloseButton onClick={close} size="sm" className="!absolute right-3" />
```

From `kol-foundry/tg-media/repos/typelab-ref/prototypo/app/scripts/components/indivMode/create-param-group.components.jsx`:

```jsx
<CloseButton click={this.close} />
```
