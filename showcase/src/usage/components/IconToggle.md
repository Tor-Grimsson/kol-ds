# IconToggle

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-branding` `used-by/kol-fxr` `used-by/kol-monitor`
- **Origin:** `kol-fxr/src/editor/shell/layers/LayersList.jsx#L39-L52`
- **Real-world usages found:** 6 across 4 files in 3 apps
- **Weighted inbound:** 13★ across 4 edges — 1×4★ · 3×3★
- **Used in:** kol-branding, kol-fxr, kol-monitor
- **Drawn by:** CompareGrid, ContentCard, FileTable, FolderCard, LayerRow, TimelineDock, which reach kol-atlas, kol-chess, kol-foundry, kol-hq, kol-mirror, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 3 | `kol-branding/packages/kol-styleguide/src/IconBrowser.jsx` |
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
