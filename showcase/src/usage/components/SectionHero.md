# SectionHero

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-website/apps/web/src/routes/foundry/FoundryLicensing.jsx` |

## Import

```jsx
import { SectionHero } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-website/apps/web/src/routes/foundry/FoundryLicensing.jsx`:

```jsx
<SectionHero
        /* Clears the fixed 68px navbar, as the other heroes do (2026-10-14) */
        className="mt-[var(--kol-nav-h)]"
        height="60"
        eyebrow={<Pill variant="subtle">Free & Open Source</Pill>}
        headline="Licensing"
        headlineSize="display-01"
        headlineAs="h1"
        body="All Kolkrabbi typefaces are free for personal and commercial use. No sign-up, no tracking, no restrictions on usage."
      />
```
