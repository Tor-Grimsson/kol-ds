# IconToggle

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Real-world usages found:** 14 across 10 files in 3 apps
- **Weighted inbound:** 32★ across 10 edges — 2×4★ · 8×3★
- **Used in:** kol-branding, kol-fxr, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 3 | `kol-branding/packages/kol-styleguide/src/IconBrowser.jsx` |
| 4 | 3 | `kol-fxr/src/editor/params/Timeline.jsx` |
| 3 | 1 | `kol-fxr/src/editor/layout/Table.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/frame/TimelineDock.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/layers/LayersList.jsx` |
| 3 | 1 | `kol-fxr/src/editor/ui/FileCard.jsx` |
| 3 | 1 | `kol-fxr/src/editor/ui/FolderCard.jsx` |
| 3 | 1 | `kol-fxr/src/typelab/LayersPanel.jsx` |
| 3 | 1 | `kol-monitor/src/rack/ModuloSidebar.jsx` |
| 3 | 1 | `kol-monitor/src/rack/VideoModulo.jsx` |

## Import

```jsx
import { IconToggle } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/typelab/LayersPanel.jsx`:

```jsx
<IconToggle size="2xs" icon={shown ? 'eye-on' : 'eye-off'} label={shown ? `Hide ${l.name}` : `Show ${l.name}`} pressed={shown}
                  onClick={() => (l.active ? toggleHidden(ch) : ops.ghost(l.id))} data-layer-eye={l.name} />
```

From `kol-branding/packages/kol-styleguide/src/IconBrowser.jsx`:

```jsx
<IconToggle icon="grid" label="Guide" title="Keyline guide" pressed={guide} onChange={setGuide} size="md" />
```

From `kol-monitor/src/rack/ModuloSidebar.jsx`:

```jsx
<IconToggle size="sm" tone="danger" pressed={cableLocked} onChange={(v) => onCableLocked?.(v)} icon="unlock" iconOn="lock" label="Cable lock" iconComponent={Icon} />
```

From `kol-branding/packages/kol-styleguide/src/IconBrowser.jsx`:

```jsx
<IconToggle icon="font-01" label="Labels" title="Names under the plates" pressed={labels} onChange={setLabels} size="md" />
```

From `kol-branding/packages/kol-styleguide/src/IconBrowser.jsx`:

```jsx
<IconToggle icon="pointer" label="Select" title="Select plates — click, shift-click a range, Escape clears" pressed={selecting} onChange={setSelecting} size="md" />
```
