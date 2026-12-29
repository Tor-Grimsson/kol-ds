# Badge

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-branding` `used-by/kol-chess` `used-by/kol-website`
- **Real-world usages found:** 59 across 41 files in 3 apps
- **Weighted inbound:** 126★ across 41 edges: 3×4★ · 38×3★
- **Used in:** kol-branding, kol-chess, kol-website
- **Drawn by:** DashChartCard, HomeSections, VariablePlayer, which reach kol-foundry, kol-fxr, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 4 | `kol-branding/apps/brand/src/studiolab/components/brand-dna/brand-dna-workspace.jsx` |
| 4 | 4 | `kol-chess/src/chess/apparatus/GameArchiveTable.jsx` |
| 4 | 3 | `kol-website/apps/web/src/components/sections/foundry/TypefacePageNextKol.jsx` |
| 3 | 2 | `kol-branding/apps/brand/src/studiolab/components/accessibility/contrast-results.jsx` |
| 3 | 2 | `kol-branding/apps/brand/src/studiolab/components/accessibility/gradient-contrast-results.jsx` |
| 3 | 2 | `kol-branding/apps/brand/src/studiolab/components/colors/oklch-editor.jsx` |
| 3 | 2 | `kol-branding/apps/brand/src/studiolab/components/logo/print-check.jsx` |
| 3 | 2 | `kol-branding/packages/kol-styleguide/src/LayoutLogo.jsx` |
| 3 | 2 | `kol-chess/src/engine/ReviewPanel.jsx` |
| 3 | 2 | `kol-chess/src/insights/OpeningAutopsy.jsx` |
| 3 | 2 | `kol-chess/src/play/BotBlocks.jsx` |
| 3 | 2 | `kol-chess/src/screens/Play.jsx` |
| … | | _29 more_ |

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

From `kol-chess/src/chess/apparatus/ChessReviewSummary.jsx`:

```jsx
<Badge key={c} variant={BADGE_VARIANT[c]} size="sm">
              {c} {counts.w[c] ?? 0}–{counts.b[c] ?? 0}
            </Badge>
```

From `kol-website/apps/foundry/src/TypefacePageNext.jsx`:

```jsx
<Badge variant="secondary" size="lg" className="bg-surface-primary">More</Badge>
          </div>
          <h3 className="px-2.5 transition-opacity duration-300 group-hover:opacity-0">
            <span className="sr-only">{t.displayName}</span>
            <WordSvg font={font} text={t.displayName} className="mx-auto block h-11 w-auto max-w-full fill-current" />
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
