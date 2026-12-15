# SectionCards

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Website
- **Tags:** `family/website` `used-by/kol-website`
- **Real-world usages found:** 4 across 4 files in 1 apps
- **Weighted inbound:** 12★ across 4 edges — 4×3★
- **Used in:** kol-website
- **Drawn by:** FeaturesCardSection, which reach kol-foundry

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-website/apps/foundry/src-c/components/sections/foundry/InDevelopmentSection.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/sections/foundry/InDevelopmentSection.jsx` |
| 3 | 1 | `kol-website/apps/web/src/routes/Home.jsx` |
| 3 | 1 | `kol-website/apps/web/src/routes/Studio.jsx` |

## Import

```jsx
import { SectionCards } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-website/apps/foundry/src-c/components/sections/foundry/InDevelopmentSection.jsx`:

```jsx
<SectionCards
      features={features}
      itemClassName="reveal"
      itemStyle={(i) => ({ '--reveal-delay': `${i * 0.15}s` })}
      headline={title}
      body={description}
      sectionClassName="py-16"
      headerClassName="w-full"
      headerTextWidthClass="w-full"
      cardsWrapperClassName="self-stretch inline-flex flex-col md:flex-row md:h-72 justify-start items-center gap-6"
    />
```

From `kol-website/apps/web/src/routes/Home.jsx`:

```jsx
<SectionCards
            features={featureCards}
            itemClassName="reveal"
            itemStyle={(i) =>
```

From `kol-website/apps/web/src/routes/Studio.jsx`:

```jsx
<SectionCards
              features={featureCards}
              itemClassName="reveal"
              itemStyle={(i) => ({ '--reveal-delay': `${i * 0.15}s` })}
              headline="Services"
              body="Type design, visual identity, and design systems for brands."
              headerClassName="w-full"
              headerTextWidthClass="w-full md:w-[40%]"
            />
```
