# FeaturesCardSection

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Real-world usages found:** 5 across 5 files in 1 apps
- **Weighted inbound:** 15★ across 5 edges — 5×3★
- **Used in:** kol-foundry

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-foundry/tools/kol-specimen/reference/kol-web-2025/specimens/dylgjur/DylgjurHub.jsx` |
| 3 | 1 | `kol-foundry/tools/kol-specimen/reference/kol-web-2025/specimens/gullhamrar/GullhamrarHub.jsx` |
| 3 | 1 | `kol-foundry/tools/kol-specimen/reference/kol-web-2025/specimens/malromur/routes/MalromurHub.jsx` |
| 3 | 1 | `kol-foundry/tools/kol-specimen/reference/kol-web-2025/specimens/rot/RotHub.jsx` |
| 3 | 1 | `kol-foundry/tools/kol-specimen/reference/kol-web-2025/specimens/trollatunga/TrollatungaHub.jsx` |

## Import

```jsx
import { FeaturesCardSection } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-foundry/tools/kol-specimen/reference/kol-web-2025/specimens/dylgjur/DylgjurHub.jsx`:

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

From `kol-foundry/tools/kol-specimen/reference/kol-web-2025/specimens/gullhamrar/GullhamrarHub.jsx`:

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

From `kol-foundry/tools/kol-specimen/reference/kol-web-2025/specimens/malromur/routes/MalromurHub.jsx`:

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

From `kol-foundry/tools/kol-specimen/reference/kol-web-2025/specimens/trollatunga/TrollatungaHub.jsx`:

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
