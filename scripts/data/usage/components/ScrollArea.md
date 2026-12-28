# ScrollArea

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** none
- **Tags:** `used-by/kol-foundry`
- **Real-world usages found:** 22 across 20 files in 1 apps
- **Weighted inbound:** 60★ across 20 edges: 20×3★
- **Used in:** kol-foundry

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-foundry/tg-media/repos/typelab-ref/prototypo/app/scripts/debug/replay-playlist.components.jsx` |
| 3 | 2 | `kol-foundry/tg-tools/kol-typelab/_ref/prototypo/app/scripts/debug/replay-playlist.components.jsx` |
| 3 | 1 | `kol-foundry/tg-media/repos/typelab-ref/prototypo/app/scripts/components/academy/academy-course.components.jsx` |
| 3 | 1 | `kol-foundry/tg-media/repos/typelab-ref/prototypo/app/scripts/components/controls-tabs.components.jsx` |
| 3 | 1 | `kol-foundry/tg-media/repos/typelab-ref/prototypo/app/scripts/components/glyph-grid.components.jsx` |
| 3 | 1 | `kol-foundry/tg-media/repos/typelab-ref/prototypo/app/scripts/components/glyph-list.components.jsx` |
| 3 | 1 | `kol-foundry/tg-media/repos/typelab-ref/prototypo/app/scripts/components/indivMode/create-param-group.components.jsx` |
| 3 | 1 | `kol-foundry/tg-media/repos/typelab-ref/prototypo/app/scripts/components/indivMode/indiv-group-list.components.jsx` |
| 3 | 1 | `kol-foundry/tg-media/repos/typelab-ref/prototypo/app/scripts/components/library/library-create.components.jsx` |
| 3 | 1 | `kol-foundry/tg-media/repos/typelab-ref/prototypo/app/scripts/components/library/library-list.components.jsx` |
| 3 | 1 | `kol-foundry/tg-media/repos/typelab-ref/prototypo/app/scripts/components/prototypo-text.components.jsx` |
| 3 | 1 | `kol-foundry/tg-tools/kol-typelab/_ref/prototypo/app/scripts/components/academy/academy-course.components.jsx` |
| … | | _8 more_ |

## Import

```jsx
import { ScrollArea } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-foundry/tg-media/repos/typelab-ref/prototypo/app/scripts/components/academy/academy-course.components.jsx`:

```jsx
<ScrollArea
				className="academy-course-main-sidebar"
				contentClassName="academy-course-main-sidebar-content"
				horizontal={false}
			>
				<progress value={this.state.scrollPercent} max="100" />
```

From `kol-foundry/tg-media/repos/typelab-ref/prototypo/app/scripts/components/controls-tabs.components.jsx`:

```jsx
<ScrollArea horizontal={false}>
						<div className="controls-tabs-container" id="parameters">
							{tab}
						</div>
					</ScrollArea>
```

From `kol-foundry/tg-media/repos/typelab-ref/prototypo/app/scripts/components/glyph-grid.components.jsx`:

```jsx
<ScrollArea horizontal={false}>
						<div className="glyphs-grid-scroll-content">{glyphs}</div>
					</ScrollArea>
```

From `kol-foundry/tg-media/repos/typelab-ref/prototypo/app/scripts/components/glyph-list.components.jsx`:

```jsx
<ScrollArea horizontal={false}>
					<div className="glyph-list-glyphs">{glyphComps}</div>
				</ScrollArea>
				<SearchGlyphList />
```

From `kol-foundry/tg-media/repos/typelab-ref/prototypo/app/scripts/components/indivMode/create-param-group.components.jsx`:

```jsx
<ScrollArea horizontal={false}>
						<div className="create-param-group-form-scroll">
							<InputWithLabel
								ref="groupname"
								label="Group name"
								inputValue={this.props.group ? this.props.group.name : ''}
							/>
```
