# FeaturesCardSection

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Website
- **Tags:** `family/website` `used-by/kol-foundry`
- **Origin:** `kol-monorepo/apps/web/src/components/sections/shared/FeaturesCardSection.jsx#L7-L127`
- **Real-world usages found:** 10 across 10 files in 1 apps
- **Weighted inbound:** 30★ across 10 edges — 10×3★
- **Used in:** kol-foundry

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-foundry/tg-media/repos/kol-web-2025/specimens/dylgjur/DylgjurHub.jsx` |
| 3 | 1 | `kol-foundry/tg-media/repos/kol-web-2025/specimens/dylgjur/DylgjurSelection.jsx` |
| 3 | 1 | `kol-foundry/tg-media/repos/kol-web-2025/specimens/gullhamrar/GullhamrarHub.jsx` |
| 3 | 1 | `kol-foundry/tg-media/repos/kol-web-2025/specimens/gullhamrar/GullhamrarSelection.jsx` |
| 3 | 1 | `kol-foundry/tg-media/repos/kol-web-2025/specimens/malromur/routes/MalromurHub.jsx` |
| 3 | 1 | `kol-foundry/tg-media/repos/kol-web-2025/specimens/malromur/routes/MalromurSelection.jsx` |
| 3 | 1 | `kol-foundry/tg-media/repos/kol-web-2025/specimens/rot/RotHub.jsx` |
| 3 | 1 | `kol-foundry/tg-media/repos/kol-web-2025/specimens/rot/RotSelection.jsx` |
| 3 | 1 | `kol-foundry/tg-media/repos/kol-web-2025/specimens/trollatunga/TrollatungaHub.jsx` |
| 3 | 1 | `kol-foundry/tg-media/repos/kol-web-2025/specimens/trollatunga/TrollatungaSelection.jsx` |

## Import

```jsx
import { FeaturesCardSection } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-foundry/tg-media/repos/kol-web-2025/specimens/dylgjur/DylgjurHub.jsx`:

```jsx
<FeaturesCardSection
          sectionClassName="w-full py-16"
          wrapperClassName="max-w-[1400px] mx-auto flex flex-col gap-6"
          headerClassName="w-full"
          headerLabel="Navigation"
          headerDescription="Jump into specimen sections and licensing"
          cardsWrapperClassName="grid grid-cols-1 md:grid-cols-3 gap-6"
          features={quickLinks}
          showHeader={true}
          showActions={false}
        />
```

From `kol-foundry/tg-media/repos/kol-web-2025/specimens/dylgjur/DylgjurSelection.jsx`:

```jsx
<FeaturesCardSection
        sectionClassName="w-full pt-24 bg-surface-primary"
        wrapperClassName="max-w-[1400px] mx-auto flex flex-col gap-6"
        headerClassName="w-full"
        headerLabel="Explore More Specimens"
        headerDescription="Discover other typefaces and their applications"
        cardsWra
```

From `kol-foundry/tg-media/repos/kol-web-2025/specimens/gullhamrar/GullhamrarHub.jsx`:

```jsx
<FeaturesCardSection
          sectionClassName="w-full py-16"
          wrapperClassName="max-w-[1400px] mx-auto flex flex-col gap-6"
          headerClassName="w-full"
          headerLabel="Quick Access"
          headerDescription="Poetry specimens and character set examples"
          cardsWrapperClassName="grid grid-cols-1 md:grid-cols-3 gap-6"
          features={quickLinks}
          showHeader={true}
          showActions={false}
        />
```

From `kol-foundry/tg-media/repos/kol-web-2025/specimens/malromur/routes/MalromurHub.jsx`:

```jsx
<FeaturesCardSection
          sectionClassName="w-full py-16"
          wrapperClassName="max-w-[1400px] mx-auto flex flex-col gap-6"
          headerClassName="w-full"
          headerLabel="Quick Access"
          headerDescription="Explore the specimen, review specs, or check licensing"
          cardsWrapperClassName="grid grid-cols-1 md:grid-cols-3 gap-6"
          features={quickLinks}
          showHeader={true}
          showActions={false}
        />
```

From `kol-foundry/tg-media/repos/kol-web-2025/specimens/trollatunga/TrollatungaHub.jsx`:

```jsx
<FeaturesCardSection
          sectionClassName="w-full py-16"
          wrapperClassName="max-w-[1400px] mx-auto flex flex-col gap-6"
          headerClassName="w-full"
          headerLabel="Navigation"
          headerDescription="Jump into specimen sections and typeface details"
          cardsWrapperClassName="grid grid-cols-1 md:grid-cols-3 gap-6"
          features={quickLinks}
          showHeader={true}
          showActions={false}
        />
```
