# Badge

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-branding` `used-by/kol-chess` `used-by/kol-website`
- **Real-world usages found:** 37 across 25 files in 3 apps
- **Weighted inbound:** 77★ across 25 edges — 2×4★ · 23×3★
- **Used in:** kol-branding, kol-chess, kol-website
- **Drawn by:** ChessReviewSummary, DashAlertCard, DashChartCard, DashFeaturedCard, DashListCard, DashTableCard, DocsFrontmatter, LiveCard, which reach kol-hq

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 4 | `kol-branding/apps/brand/src/studiolab/components/brand-dna/brand-dna-workspace.jsx` |
| 4 | 3 | `kol-chess/src/play/BotPage.jsx` |
| 3 | 2 | `kol-branding/apps/brand/src/studiolab/components/accessibility/contrast-results.jsx` |
| 3 | 2 | `kol-branding/apps/brand/src/studiolab/components/accessibility/gradient-contrast-results.jsx` |
| 3 | 2 | `kol-branding/apps/brand/src/studiolab/components/colors/oklch-editor.jsx` |
| 3 | 2 | `kol-branding/apps/brand/src/studiolab/components/logo/print-check.jsx` |
| 3 | 2 | `kol-chess/src/engine/ReviewPanel.jsx` |
| 3 | 2 | `kol-chess/src/insights/OpeningAutopsy.jsx` |
| 3 | 2 | `kol-chess/src/play/PlayPage.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/accessibility/focus-indicator-results.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/accessibility/headings-results.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/accessibility/motion-results.jsx` |
| … | | _13 more_ |

## Import

```jsx
import { Badge } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/apps/brand/src/studiolab/components/accessibility/focus-indicator-results.jsx`:

```jsx
<Badge variant={value >= check.required ? "success" : "destructive"}>
                  {value >= check.required ? "3:1 ok" : "below 3:1"}
                </Badge>
              </span>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-2">
          {!check.pass && check.suggestion ? (
            <Button variant="outline" size="sm" onClick={() => setFocusRing(check.suggestion)}>
              <Wand2 />
```

From `kol-chess/src/engine/ReviewPanel.jsx`:

```jsx
<Badge variant={BADGE_VARIANT[r.classification]} size="sm">
                  {r.classification}
                </Badge>
              ) : null
            }}
          />
```

From `kol-website/apps/web/src/components/workshop/docs/DocsFrontmatter.jsx`:

```jsx
<Badge variant={STATUS_TONE[String(value).toLowerCase()]} size="sm">
```

From `kol-branding/apps/brand/src/studiolab/components/accessibility/headings-results.jsx`:

```jsx
<Badge variant="destructive">
                <X aria-hidden />
```

From `kol-branding/apps/brand/src/studiolab/components/accessibility/motion-results.jsx`:

```jsx
<Badge variant={row.pass ? "success" : "destructive"}>
                {row.pass ? <Check aria-hidden />
```
