# SectionCardItem

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Real-world usages found:** 5 across 5 files in 2 apps
- **Weighted inbound:** 15★ across 5 edges — 5×3★
- **Used in:** kol-chess, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-chess/src/LandingPage.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/foundry/FoundryOpentypeFeatures.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/foundry/FoundryTypefaceDetails.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/sections/blocks/SectionCards.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/sections/home/HomeWorkshop.jsx` |

## Import

```jsx
import { SectionCardItem } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-chess/src/LandingPage.jsx`:

```jsx
<SectionCardItem
                title={stage.name}
                visual={<span className="kol-display-subsection">{stage.n}</span>}
                description={stage.link ? `${stage.text} ${stage.link.label} ↗` : stage.text}
                href={stage.link?.href}
              />
```

From `kol-website/apps/web/src/components/sections/home/HomeWorkshop.jsx`:

```jsx
<SectionCardItem
                     title={feature.title}
                     icon={feature.icon}
                     visual={feature.visual}
                     description={feature.description}
                     href={feature.href}
                     imagePosition="top"
                   />
```

From `kol-website/apps/web/src/components/foundry/FoundryOpentypeFeatures.jsx`:

```jsx
<SectionCardItem key={i} title={f.title} description={f.description} icon={f.icon} className="flex-1" />
```

From `kol-website/apps/web/src/components/foundry/FoundryTypefaceDetails.jsx`:

```jsx
<SectionCardItem key={i} title={d.title} description={d.description} icon={d.icon} className="flex-1" />
```

From `kol-website/apps/web/src/components/sections/blocks/SectionCards.jsx`:

```jsx
<SectionCardItem
                key={index}
                title={feature.title}
                icon={feature.icon}
                visual={feature.visual}
                description={feature.description}
                href={feature.href}
                backgroundColor={feature.backgroundColor}
                imageAspectRatio={feature.imageAspectRatio}
                zoom={feature.zoom}
                coarseReveal={coarseReveal}
                onNavigate={onNavigate ? (event) => onNavigate(event, feature) : undefined}
                className={itemClassName}
                style={typeof itemStyle === 'function' ? itemStyle(index) : itemStyle}
              />
```
