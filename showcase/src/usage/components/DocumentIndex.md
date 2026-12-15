# DocumentIndex

- **Package:** `@kolkrabbi/kol-framework`
- **Category:** framework
- **Family:** Docs
- **Tags:** `family/docs` `used-by/kol-branding`
- **Real-world usages found:** 4 across 3 files in 1 apps
- **Weighted inbound:** 9★ across 3 edges — 3×3★
- **Used in:** kol-branding

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-branding/apps/brand/src/document/App.jsx` |
| 3 | 1 | `kol-branding/apps/lab/src/App.jsx` |
| 3 | 1 | `kol-branding/packages/kol-styleguide/src/DocumentLibrary.jsx` |

## Import

```jsx
import { DocumentIndex } from '@kolkrabbi/kol-framework'
```

## Real usage

From `kol-branding/apps/brand/src/document/App.jsx`:

```jsx
<DocumentIndex rows={rows} onNavigate={navigate} />
```

From `kol-branding/apps/brand/src/document/App.jsx`:

```jsx
<DocumentIndex title="Research reviews" lede="kol-atlas's research-data reviews: a verdict, the claims checked against their sources, the sources." rows={rows} onNavigate={navigate} />
```

From `kol-branding/apps/lab/src/App.jsx`:

```jsx
<DocumentIndex variant="table" title="Lab" lede="The Atlas identity lab: the generators, and the type and colour pages made from them. Each entry opens on its first view; the dropdown in the bar switches between its views." rows={rows} columns={columns} accent="var(--lab-accent)" onNavigate={go} />
```

From `kol-branding/packages/kol-styleguide/src/DocumentLibrary.jsx`:

```jsx
<DocumentIndex rows={rows} onNavigate={onNavigate} />
```
