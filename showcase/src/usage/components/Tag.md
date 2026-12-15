# Tag

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-atlas` `used-by/kol-branding` `used-by/kol-chess` `used-by/kol-fxr` `used-by/kol-mirror` `used-by/kol-website`
- **Origin:** `kol-fxr/src/editor/home/RailFile.jsx#L19-L24`
- **Real-world usages found:** 45 across 32 files in 6 apps
- **Weighted inbound:** 100★ across 32 edges — 4×4★ · 28×3★
- **Used in:** kol-atlas, kol-branding, kol-chess, kol-fxr, kol-mirror, kol-website
- **Drawn by:** AppItemMenuProvider, CommandOverlay, ContentFilters, ContentText, ControlSection, DocFrontmatter, DocsFrontmatter, ExhibitLinkCard, InspectorSection, LabeledControlSection, MarkdownPage, MediaInspector and 25 more, which reach kol-foundry, kol-hq, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 4 | `kol-mirror/src/components/hall-of-mirrors/RoutingMatrix.jsx` |
| 4 | 4 | `kol-website/apps/web/src/components/sections/foundry/FoundryNextKolbox.jsx` |
| 4 | 3 | `kol-atlas/apps/website/src/site/components/IconLink.jsx` |
| 4 | 3 | `kol-mirror/src/components/mixer/ChannelMaster.jsx` |
| 3 | 2 | `kol-branding/apps/brand/src/identity/App.jsx` |
| 3 | 2 | `kol-website/apps/foundry/src-c/components/foundry/GlyphMetricsGrid.jsx` |
| 3 | 2 | `kol-website/apps/web/src/components/foundry/GlyphMetricsGrid.jsx` |
| 3 | 1 | `kol-atlas/apps/website/src/site/components/Button.jsx` |
| 3 | 1 | `kol-atlas/apps/website/src/site/components/PriceCard.jsx` |
| 3 | 1 | `kol-atlas/apps/website/src/site/components/Wide.jsx` |
| 3 | 1 | `kol-atlas/apps/website/src/site/pages/Backups.jsx` |
| 3 | 1 | `kol-atlas/apps/website/src/site/pages/Parts.jsx` |
| … | | _20 more_ |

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

From `kol-mirror/src/components/hall-of-mirrors/RoutingMatrix.jsx`:

```jsx
<Tag hash={false} size="xs">FB</Tag>,
                  <Tag hash={false} size="xs">FB</Tag>,
                ]}
              />
```

From `kol-website/apps/foundry/src-c/components/foundry/GlyphMetricsGrid.jsx`:

```jsx
<Tag
            onClick={() => setActiveTab('uppercase')}
            className={activeTab === 'uppercase' ? 'is-active' : ''}
          >
            Uppercase & Latin
          </Tag>
```

From `kol-chess/src/database/QueryConsole.jsx`:

```jsx
<Tag key={h} hash={false} size="sm" variant="secondary" className="max-w-64 truncate" onClick={() =>
```
