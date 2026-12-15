# SectionNewsletter

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Website
- **Tags:** `family/website` `used-by/kol-website`
- **Origin:** `kol-website/apps/web/src/components/sections/home/HomeSignup.jsx#L1-L40`
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-website
- **Drawn by:** NewsletterBand

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-website/apps/web/src/components/sections/home/HomeSignup.jsx` |

## Import

```jsx
import { SectionNewsletter } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-website/apps/web/src/components/sections/home/HomeSignup.jsx`:

```jsx
<SectionNewsletter
      id="signup"
      background="none"
      fullBleed
      controlSize="lg"
      inputId="newsletter-email"
      headline="Subscribe to the newsletter"
      body="Get updates on new typefaces, design resources, and selected work."
      placeholder="Your mail address"
      submitLabel="Subscribe"
      /* the band is dark in both themes; `secondary` is the ink-on-page control
       * (SectionNewsletterSubmitVariant, component 0.157.0) */
      submitVariant="secondary"
      onSubmit={handleSubmit}
    />
```
