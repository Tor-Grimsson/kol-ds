# Badge

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Real-world usages found:** 23 across 19 files in 2 apps
- **Weighted inbound:** 57★ across 19 edges — 19×3★
- **Used in:** kol-branding, kol-chess

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-branding/apps/studio/src/components/accessibility/gradient-contrast-results.jsx` |
| 3 | 2 | `kol-branding/apps/studio/src/components/colors/oklch-editor.jsx` |
| 3 | 2 | `kol-branding/apps/studio/src/components/logo/print-check.jsx` |
| 3 | 2 | `kol-chess/src/engine/ReviewPanel.jsx` |
| 3 | 1 | `kol-branding/apps/studio/src/components/accessibility/contrast-results.jsx` |
| 3 | 1 | `kol-branding/apps/studio/src/components/accessibility/focus-indicator-results.jsx` |
| 3 | 1 | `kol-branding/apps/studio/src/components/accessibility/headings-results.jsx` |
| 3 | 1 | `kol-branding/apps/studio/src/components/accessibility/motion-results.jsx` |
| 3 | 1 | `kol-branding/apps/studio/src/components/colors/contrast-checker.jsx` |
| 3 | 1 | `kol-branding/apps/studio/src/components/effects/focus-ring-controls.jsx` |
| 3 | 1 | `kol-branding/apps/studio/src/components/effects/highlighter-controls.jsx` |
| 3 | 1 | `kol-branding/apps/studio/src/components/effects/link-underline-controls.jsx` |
| … | | _7 more_ |

## Import

```jsx
import { Badge } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/apps/studio/src/components/accessibility/focus-indicator-results.jsx`:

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

From `kol-branding/apps/studio/src/components/accessibility/headings-results.jsx`:

```jsx
<Badge variant="destructive">
                <X aria-hidden />
```

From `kol-branding/apps/studio/src/components/accessibility/motion-results.jsx`:

```jsx
<Badge variant={row.pass ? "success" : "destructive"}>
                {row.pass ? <Check aria-hidden />
```

From `kol-branding/apps/studio/src/components/colors/contrast-checker.jsx`:

```jsx
<Badge variant="outline" className="ml-auto">
                    {fix.label} · {formatRatio(contrastRatio(fix.color, bg))}
                  </Badge>
```
