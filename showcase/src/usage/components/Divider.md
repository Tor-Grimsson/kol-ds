# Divider

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-branding` `used-by/kol-chess` `used-by/kol-foundry` `used-by/kol-fxr` `used-by/kol-mirror` `used-by/kol-monitor` `used-by/kol-website`
- **Real-world usages found:** 116 across 58 files in 7 apps
- **Weighted inbound:** 186★ across 58 edges — 1×5★ · 10×4★ · 47×3★
- **Used in:** kol-branding, kol-chess, kol-foundry, kol-fxr, kol-mirror, kol-monitor, kol-website
- **Drawn by:** AlternativeControlsMock, ChessSidebar, ContentFilters, ControlSection, DetailsOverlay, DocumentationReader, EditorShell, EnvelopeGenerator, EnvelopeModeToggle, HomePhone, HubSettings, InspectorSection and 63 more, which reach kol-atlas, kol-hq

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 5 | 3 | `kol-foundry/tg-media/repos/kol-web-2025/specimens/malromur/cards/MalromurLegislative.jsx` |
| 4 | 10 | `kol-monitor/src/pages/dev/ModuleDesignPage.jsx` |
| 4 | 8 | `kol-mirror/src/components/hall-of-mirrors/MasterModule.jsx` |
| 4 | 4 | `kol-monitor/src/modules/display/ConsoleModule.jsx` |
| 4 | 4 | `kol-monitor/src/modules/generators/GenHifiModule.jsx` |
| 4 | 4 | `kol-website/apps/web/src/routes/StackArticle.jsx` |
| 4 | 3 | `kol-mirror/src/components/hall-of-mirrors/SourceUnit.jsx` |
| 4 | 3 | `kol-monitor/src/modules/generators/DitherModule.jsx` |
| 4 | 3 | `kol-monitor/src/modules/generators/GenLofiModule.jsx` |
| 4 | 3 | `kol-monitor/src/modules/math/SwitchModule.jsx` |
| 4 | 3 | `kol-monitor/src/modules/math/VCAModule.jsx` |
| 3 | 2 | `kol-branding/packages/kol-styleguide/src/IconBrowser.jsx` |
| … | | _46 more_ |

## Import

```jsx
import { Divider } from '@kolkrabbi/kol-component'
```

## Real usage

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

From `kol-foundry/tg-media/repos/kol-web-2025/specimens/malromur/cards/MalromurTitlePage.jsx`:

```jsx
<Divider opacity="24" className="w-32 mx-auto mb-8" />
```

From `kol-mirror/src/components/mirror/VariantControls.jsx`:

```jsx
<Divider key={`divider-${idx}`} className="my-2" />
```

From `kol-monitor/src/modules/control/LogicModule.jsx`:

```jsx
<Divider variant="vertical" height="fill" className="py-1.5" />
```

From `kol-branding/packages/kol-styleguide/src/IconBrowser.jsx`:

```jsx
<Divider variant="vertical" />
```
