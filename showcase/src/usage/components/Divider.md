# Divider

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Real-world usages found:** 171 across 85 files in 7 apps
- **Weighted inbound:** 276★ across 85 edges — 2×5★ · 17×4★ · 66×3★
- **Used in:** kol-branding, kol-chess, kol-foundry, kol-fxr, kol-mirror, kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 5 | 3 | `kol-foundry/tools/kol-kerner/src/specimens/malromur/cards/MalromurLegislative.jsx` |
| 5 | 3 | `kol-foundry/tools/kol-specimen/reference/kol-web-2025/specimens/malromur/cards/MalromurLegislative.jsx` |
| 4 | 10 | `kol-monitor/src/pages/dev/ModuleDesignPage.jsx` |
| 4 | 8 | `kol-mirror/src/components/hall-of-mirrors/MasterModule.jsx` |
| 4 | 4 | `kol-fxr/src/monitor/modules/display/ConsoleModule.jsx` |
| 4 | 4 | `kol-fxr/src/monitor/modules/generators/GenHifiModule.jsx` |
| 4 | 4 | `kol-monitor/src/modules/display/ConsoleModule.jsx` |
| 4 | 4 | `kol-monitor/src/modules/generators/GenHifiModule.jsx` |
| 4 | 4 | `kol-website/apps/web/src/routes/StackArticle.jsx` |
| 4 | 3 | `kol-foundry/tools/kol-kerner/src/pages/Proof.jsx` |
| 4 | 3 | `kol-fxr/src/monitor/modules/generators/DitherModule.jsx` |
| 4 | 3 | `kol-fxr/src/monitor/modules/generators/GenLofiModule.jsx` |
| … | | _73 more_ |

## Import

```jsx
import { Divider } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-foundry/tools/kol-kerner/src/pages/Proof.jsx`:

```jsx
<Divider part="I" title="The Family" n={next()}
        review="The whole set at a glance — seven weights, roman and italic. Review the colour stepping evenly Light → Black, and the display character of the high contrast." />
```

From `kol-website/apps/web/src/routes/StackArticle.jsx`:

```jsx
<Divider>
            <p className="kol-mono-10 uppercase text-fg-48 px-4 text-center">End</p>
          </Divider>
        </div>

        {/* StackLatest's own section is `max-w-[cap] mx-auto` with NO padding —
          * it took its gutter from main's `breakpoint-padding` until that came
          * off. The ruled owner, like every other block here. */}
        <div className="kol-page pt-0">
          <StackLatest />
```

From `kol-fxr/src/monitor/modules/control/LogicModule.jsx`:

```jsx
<Divider variant="vertical" height="fill" className="py-1.5" />
```

From `kol-mirror/src/components/mirror/VariantControls.jsx`:

```jsx
<Divider key={`divider-${idx}`} className="my-2" />
```

From `kol-monitor/src/modules/generators/GenHifiModule.jsx`:

```jsx
<Divider variant="vertical" height="fill" className="py-1" />
```
