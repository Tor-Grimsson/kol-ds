# CursorProvider

- **Package:** `@kolkrabbi/kol-framework`
- **Category:** website
- **Family:** Website
- **Tags:** `family/website` `used-by/kol-website`
- **Real-world usages found:** 3 across 3 files in 1 apps
- **Weighted inbound:** 9★ across 3 edges — 3×3★
- **Used in:** kol-website
- **Drawn by:** WebsiteLayout, which reach kol-atlas

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-website/apps/foundry/src-c/components/foundry/WebsiteIntroLoader.jsx` |
| 3 | 1 | `kol-website/apps/foundry/src-c/components/layout/website/WebsiteLayout.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/foundry/WebsiteIntroLoader.jsx` |

## Import

```jsx
import { CursorProvider } from '@kolkrabbi/kol-framework'
```

## Real usage

From `kol-website/apps/foundry/src-c/components/foundry/WebsiteIntroLoader.jsx`:

```jsx
<CursorProvider>
      <div className="fixed inset-0 flex flex-col items-center justify-center z-[100]">
      <CursorTrail />
```

From `kol-website/apps/foundry/src-c/components/layout/website/WebsiteLayout.jsx`:

```jsx
<CursorProvider>
        <div className="min-h-dvh bg-surface-primary">
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:rounded bg-accent-primary text-surface-primary kol-mono-14"
          >
            Skip to content
          </a>
          {!hideChrome && <Navbar wordmark={wordmark} logomark={logomark} name={name} navItems={navItems} takeover={takeover} tools={tools} />
```
