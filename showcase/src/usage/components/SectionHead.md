# SectionHead

- **Package:** `@kolkrabbi/kol-dashboards`
- **Category:** cards
- **Real-world usages found:** 7 across 2 files in 1 apps
- **Weighted inbound:** 8★ across 2 edges — 2×4★
- **Used in:** kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 4 | `kol-website/apps/record/src/folio/FolioIdentity.jsx` |
| 4 | 3 | `kol-website/apps/record/src/components/DashboardTasks.jsx` |

## Import

```jsx
import { SectionHead } from '@kolkrabbi/kol-dashboards'
```

## Real usage

From `kol-website/apps/record/src/components/DashboardTasks.jsx`:

```jsx
<SectionHead title="Briefs" hint="new daily items" />
```

From `kol-website/apps/record/src/components/DashboardTasks.jsx`:

```jsx
<SectionHead title="Todos" hint="small, medium, big" />
```

From `kol-website/apps/record/src/folio/FolioIdentity.jsx`:

```jsx
<SectionHead title="01 / A RHYTHM OF OTHER WORLDS" note="Broad stripes. Soft fields. No literal illustrations." />
```

From `kol-website/apps/record/src/folio/FolioIdentity.jsx`:

```jsx
<SectionHead title="02 / PAPER & INK" note="A warm foundation. Green belongs to reading and action." />
```

From `kol-website/apps/record/src/folio/FolioIdentity.jsx`:

```jsx
<SectionHead title="03 / ONE FAMILY. A CLEAR HIERARCHY." note="Inter, 400 Regular / 500 Medium / 600 Semi Bold / 700 Bold / 800 Extra Bold" />
```
