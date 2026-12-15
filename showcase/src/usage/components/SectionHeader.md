# SectionHeader

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-atlas` `used-by/kol-branding`
- **Real-world usages found:** 36 across 15 files in 2 apps
- **Weighted inbound:** 51★ across 15 edges — 6×4★ · 9×3★
- **Used in:** kol-atlas, kol-branding
- **Drawn by:** SpecimenHeader

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 7 | `kol-atlas/apps/website/src/site/pages/Backups.jsx` |
| 4 | 5 | `kol-atlas/apps/website/src/site/pages/Product.jsx` |
| 4 | 4 | `kol-atlas/apps/website/src/site/pages/Home.jsx` |
| 4 | 4 | `kol-atlas/apps/website/src/site/pages/Program.jsx` |
| 4 | 3 | `kol-atlas/apps/website/src/site/pages/About.jsx` |
| 4 | 3 | `kol-atlas/apps/website/src/site/pages/Solution.jsx` |
| 3 | 2 | `kol-atlas/apps/website/src/site/pages/Parts.jsx` |
| 3 | 1 | `kol-atlas/apps/website/src/site/pages/Article.jsx` |
| 3 | 1 | `kol-atlas/apps/website/src/site/pages/Certification.jsx` |
| 3 | 1 | `kol-atlas/apps/website/src/site/pages/Contact.jsx` |
| 3 | 1 | `kol-atlas/apps/website/src/site/pages/Pricing.jsx` |
| 3 | 1 | `kol-atlas/apps/website/src/site/pages/Products.jsx` |
| … | | _3 more_ |

## Import

```jsx
import { SectionHeader } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/packages/kol-styleguide/src/SpecimenHeader.jsx`:

```jsx
<SectionHeader
      leading={icon ? <IconFrame name={icon} variant="secondary" size="md" />
```

From `kol-atlas/apps/website/src/site/pages/About.jsx`:

```jsx
<SectionHeader title={g.title} lead={text[0]} className="mb-10" />
```

From `kol-atlas/apps/website/src/site/pages/About.jsx`:

```jsx
<SectionHeader title={g.title} className="mb-10" />
```

From `kol-atlas/apps/website/src/site/pages/Backups.jsx`:

```jsx
<SectionHeader eyebrow={eyebrow} title={heading} className="mb-10" />
```

From `kol-atlas/apps/website/src/site/pages/Backups.jsx`:

```jsx
<SectionHeader align="Center" title={BACKUP_STEPS.title} lead={BACKUP_STEPS.lead} />
```
