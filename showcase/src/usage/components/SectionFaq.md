# SectionFaq

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Website
- **Tags:** `family/website` `used-by/kol-website`
- **Real-world usages found:** 3 across 3 files in 1 apps
- **Weighted inbound:** 9★ across 3 edges — 3×3★
- **Used in:** kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-website/apps/foundry/src-c/routes/foundry/FoundryInfo.jsx` |
| 3 | 1 | `kol-website/apps/foundry/src-c/routes/foundry/FoundryLicensing.jsx` |
| 3 | 1 | `kol-website/apps/web/src/routes/foundry/FoundryLicensing.jsx` |

## Import

```jsx
import { SectionFaq } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-website/apps/foundry/src-c/routes/foundry/FoundryInfo.jsx`:

```jsx
<SectionFaq
        innerClassName="max-w-[var(--kol-content-column)] flex flex-col gap-8 bg-surface-secondary border border-fg-08 rounded-[var(--kol-radius-md)] p-6 md:p-8"
        items={FAQ.map(([q, a]) => ({ q, a: <p className="kol-mono-16">{a}</p> }))}
        singleOpen
        defaultOpen={0}
      />
```

From `kol-website/apps/foundry/src-c/routes/foundry/FoundryLicensing.jsx`:

```jsx
<SectionFaq
        headline="Frequently Asked Questions"
        headlineSize="heading-01"
        body="Common questions about licensing and usage"
        /* THE FAQ CARD (user 2026-10-14): the DS comp renders bare hairline rows and nothing else.
         * The inner column becomes one card — filled surface
```
