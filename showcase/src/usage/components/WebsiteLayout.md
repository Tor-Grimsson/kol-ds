# WebsiteLayout

- **Package:** `@kolkrabbi/kol-framework`
- **Category:** website
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-atlas` `used-by/kol-website`
- **Real-world usages found:** 3 across 3 files in 2 apps
- **Weighted inbound:** 9★ across 3 edges — 3×3★
- **Used in:** kol-atlas, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-atlas/apps/website/src/site/App.jsx` |
| 3 | 1 | `kol-website/apps/foundry/src-c/App.jsx` |
| 3 | 1 | `kol-website/apps/web/src/App.jsx` |

## Import

```jsx
import { WebsiteLayout } from '@kolkrabbi/kol-framework'
```

## Real usage

From `kol-atlas/apps/website/src/site/App.jsx`:

```jsx
<WebsiteLayout
      onClick={onClick}
      header={<Header home={url('/')} items={NAV} current={current} list={list} rows={rows} actions={list
        ? rows
        : <><Language action />
```

From `kol-website/apps/foundry/src-c/App.jsx`:

```jsx
<WebsiteLayout {...SITE} />
```
