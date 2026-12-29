# Divider

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-branding` `used-by/kol-chess` `used-by/kol-foundry` `used-by/kol-fxr` `used-by/kol-mirror` `used-by/kol-monitor` `used-by/kol-website`
- **Real-world usages found:** 65 across 37 files in 7 apps
- **Weighted inbound:** 117★ across 37 edges: 1×5★ · 4×4★ · 32×3★
- **Used in:** kol-branding, kol-chess, kol-foundry, kol-fxr, kol-mirror, kol-monitor, kol-website
- **Drawn by:** ContentFilters, DetailsOverlay, DocumentationReader, EditorShell, EnvelopeGenerator, EnvelopeModeToggle, FilledTriggers, HomePhone, HubSettings, LabeledControlSection, MediaInspector, MediaLibrary and 52 more, which reach kol-chrome-vcap, kol-hq

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 5 | 3 | `kol-foundry/tg-media/repos/kol-web-2025/specimens/malromur/cards/MalromurLegislative.jsx` |
| 4 | 8 | `kol-mirror/src/components/hall-of-mirrors/MasterModule.jsx` |
| 4 | 4 | `kol-website/apps/web/src/routes/StackArticle.jsx` |
| 4 | 3 | `kol-branding/apps/lab/src/IconBrowser.jsx` |
| 4 | 3 | `kol-mirror/src/components/hall-of-mirrors/SourceUnit.jsx` |
| 3 | 2 | `kol-foundry/tg-media/repos/kol-web-2025/specimens/gullhamrar/cards/PoemPageCard.jsx` |
| 3 | 2 | `kol-foundry/tg-media/repos/kol-web-2025/specimens/malromur/cards/MalromurNewsletter.jsx` |
| 3 | 2 | `kol-foundry/tg-media/repos/kol-web-2025/specimens/malromur/cards/MalromurScientific.jsx` |
| 3 | 2 | `kol-foundry/tg-media/repos/kol-web-2025/specimens/malromur/cards/MalromurTitlePage.jsx` |
| 3 | 2 | `kol-fxr/src/editor/shell/LiveFilterRows.jsx` |
| 3 | 2 | `kol-mirror/src/components/hall-of-mirrors/ChannelPatchPanel.jsx` |
| 3 | 2 | `kol-mirror/src/components/hall-of-mirrors/RecorderUnit.jsx` |
| … | | _25 more_ |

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

        {/* StackLatest's own section is `max-w-[cap] mx-auto` with NO padding: * it took its gutter from main's `breakpoint-padding` until that came
          * off. The ruled owner, like every other block here. */}
        <div className="kol-page pt-0">
          <StackLatest />
```

From `kol-foundry/tg-media/repos/kol-web-2025/specimens/malromur/cards/MalromurTitlePage.jsx`:

```jsx
<Divider opacity="24" className="w-32 mx-auto mb-8" />
```

From `kol-fxr/src/editor/shell/LiveFilterRows.jsx`:

```jsx
<Divider key={`d${i}`} ink="oq" className="my-1" />
```

From `kol-mirror/src/components/mirror/VariantControls.jsx`:

```jsx
<Divider key={`divider-${idx}`} className="my-2" />
```

From `kol-branding/apps/lab/src/IconBrowser.jsx`:

```jsx
<Divider ink="oq" className="kol-menu-rule" />
```
