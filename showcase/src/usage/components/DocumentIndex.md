# DocumentIndex

- **Package:** `@kolkrabbi/kol-framework`
- **Category:** framework
- **Real-world usages found:** 6 across 5 files in 2 apps
- **Weighted inbound:** 15★ across 5 edges — 5×3★
- **Used in:** kol-branding, kol-foundry

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-branding/apps/document/src/App.jsx` |
| 3 | 1 | `kol-branding/apps/lab/src/App.jsx` |
| 3 | 1 | `kol-branding/packages/kol-styleguide/src/DocumentLibrary.jsx` |
| 3 | 1 | `kol-foundry/tools/kol-kerner/src/pages/Index.jsx` |
| 3 | 1 | `kol-foundry/tools/kol-kerner/src/pages/Specimen.jsx` |

## Import

```jsx
import { DocumentIndex } from '@kolkrabbi/kol-framework'
```

## Real usage

From `kol-foundry/tools/kol-kerner/src/pages/Index.jsx`:

```jsx
<DocumentIndex
      title="From blank canvas to retail-ready"
      lede="A best-practice path through every stage of finishing a typeface — so a face never stalls at 80% again. Follow the chapters in order; the tools built in this repo plug in where they earn their keep."
      rows={ROWS}
      onNavigate={navigate}
    />
```

From `kol-branding/apps/document/src/App.jsx`:

```jsx
<DocumentIndex rows={rows} onNavigate={navigate} />
```

From `kol-branding/apps/document/src/App.jsx`:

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
