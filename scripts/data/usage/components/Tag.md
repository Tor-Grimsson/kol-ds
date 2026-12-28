# Tag

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-branding` `used-by/kol-mirror` `used-by/kol-website`
- **Origin:** `kol-fxr/src/editor/home/RailFile.jsx#L19-L24`
- **Real-world usages found:** 34 across 23 files in 3 apps
- **Weighted inbound:** 72★ across 23 edges: 3×4★ · 20×3★
- **Used in:** kol-branding, kol-mirror, kol-website
- **Drawn by:** AppItemMenuProvider, ButtonBase, CommandOverlay, ContentFilters, ContentText, DocFrontmatter, LabeledControlSection, MarkdownPage, MediaInspector, PhoneCaption, PhoneCard, PhoneChips and 31 more, which reach kol-chess, kol-foundry, kol-fxr, kol-hq, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 4 | `kol-mirror/src/components/hall-of-mirrors/RoutingMatrix.jsx` |
| 4 | 4 | `kol-website/apps/web/src/components/sections/foundry/FoundryNextKolbox.jsx` |
| 4 | 3 | `kol-mirror/src/components/mixer/ChannelMaster.jsx` |
| 3 | 2 | `kol-branding/apps/brand/src/identity/App.jsx` |
| 3 | 2 | `kol-website/apps/foundry/src-c/components/foundry/GlyphMetricsGrid.jsx` |
| 3 | 2 | `kol-website/apps/web/src/components/foundry/GlyphMetricsGrid.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/document/DocumentLibrary.jsx` |
| 3 | 1 | `kol-branding/packages/kol-styleguide/src/LayoutType.jsx` |
| 3 | 1 | `kol-branding/packages/kol-styleguide/src/MarkdownPage.jsx` |
| 3 | 1 | `kol-website/apps/cli/src/versions/d/pages.jsx` |
| 3 | 1 | `kol-website/apps/cli/src/versions/e/tui.jsx` |
| 3 | 1 | `kol-website/apps/foundry/src/TypefacePageNext.jsx` |
| … | | _11 more_ |

## Import

```jsx
import { Tag } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/apps/brand/src/document/DocumentLibrary.jsx`:

```jsx
<Tag key={c} variant="tertiary" size="xs" hash={false}>{mark ? mark(c) : c}</Tag>)}</span>
  if (langView === 'text') return <span className="inline-flex flex-wrap items-center gap-1" aria-label={label}>{marks(codes, mark)}</span>
  return <span className="inline-flex items-center gap-1" aria-label={label}><IconLoader name="globe" size={14} />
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

From `kol-branding/apps/brand/src/identity/App.jsx`:

```jsx
<Tag>{path}</Tag></div>
                  <div className="flex flex-wrap items-end gap-6">
                    <AppIcon svg={svg} size={120} guides={guides} />
```

From `kol-branding/packages/kol-styleguide/src/LayoutType.jsx`:

```jsx
<Tag data-theme={dark ? 'dark' : undefined} className={`${dark ? 'bg-[var(--kol-surface-primary)]' : 'bg-[var(--kol-fg-04)]'} ${className}`}>{children}</Tag>
)

/* a photo, cropped to the slot; without one, the slot as a plain plate on KOL's 4% fill */
const Photo = ({ src, ratio = '800 / 440' }) => (src
  ? <img src={src} alt="" className="block w-full object-cover" style={{ aspectRatio: ratio }} />
```
