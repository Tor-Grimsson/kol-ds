# Tag

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Real-world usages found:** 33 across 23 files in 5 apps
- **Weighted inbound:** 73★ across 23 edges — 4×4★ · 19×3★
- **Used in:** kol-atlas, kol-branding, kol-fxr, kol-mirror, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 3 | `kol-atlas/apps/website/src/site/components/IconLink.jsx` |
| 4 | 3 | `kol-mirror/src/components/hall-of-mirrors/RoutingMatrix.jsx` |
| 4 | 3 | `kol-mirror/src/components/mixer/ChannelMaster.jsx` |
| 4 | 3 | `kol-website/apps/web/src/components/sections/foundry/FoundryNextKolbox.jsx` |
| 3 | 2 | `kol-fxr/src/editor/home/RailFile.jsx` |
| 3 | 2 | `kol-website/apps/web/src/components/foundry/GlyphMetricsGrid.jsx` |
| 3 | 1 | `kol-atlas/apps/website/src/site/components/Button.jsx` |
| 3 | 1 | `kol-atlas/apps/website/src/site/components/PriceCard.jsx` |
| 3 | 1 | `kol-atlas/apps/website/src/site/components/Wide.jsx` |
| 3 | 1 | `kol-atlas/apps/website/src/site/pages/Parts.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/identity/App.jsx` |
| 3 | 1 | `kol-branding/packages/kol-styleguide/src/DocumentLibrary.jsx` |
| … | | _11 more_ |

## Import

```jsx
import { Tag } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-atlas/apps/website/src/site/components/Button.jsx`:

```jsx
<Tag {...p} className={`inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full whitespace-nowrap border no-underline transition-colors t-utility-u5 active:scale-[0.98] active:duration-(--motion-state) disabled:pointer-events-none disabled:opacity-60 ${small ? 'h-6 px-3' : 'h-11 px-6'} ${tone} ${className}`}>
      {icon && <Icon name={icon} size={16} />
```

From `kol-branding/apps/brand/src/identity/App.jsx`:

```jsx
<Tag>{path}</Tag></div>
                  <div className="flex flex-wrap items-end gap-6">
                    <AppIcon svg={svg} size={120} guides={guides} />
```

From `kol-fxr/src/editor/home/RailFile.jsx`:

```jsx
<Tag key={t} variant="tertiary" hash={false} onRemove={() => putTags(tags.filter((x) => x !== t))} data-file-tag>{t}</Tag>)}</div>}
                    <Input variant="kolbox" aria-label="Add a tag" placeholder="Add a tag" value={tag} onChange={(e) => setTag(e.target.value)} onBlur={addTag} onKeyDown={(e) => e.key === 'Enter' && addTag()} />
```

From `kol-mirror/src/components/hall-of-mirrors/RoutingMatrix.jsx`:

```jsx
<Tag hash={false} size="xs">FB</Tag>,
                  <Tag hash={false} size="xs">FB</Tag>,
                ]}
              />
```

From `kol-website/apps/record/src/components/DashboardCapture.jsx`:

```jsx
<Tag size="xs" hash={false} variant="secondary">{SOURCE_LABEL[c.source]}</Tag>}
              <StatusChip cycle size="xs" value={c.size} options={SIZES} placeholder="—" onChange={(size) => setSize(c.id, size)} ariaLabel="Size" />
```
