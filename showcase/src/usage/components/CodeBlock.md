# CodeBlock

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-atlas` `used-by/kol-branding` `used-by/kol-chess` `used-by/kol-website`
- **Real-world usages found:** 22 across 14 files in 4 apps
- **Weighted inbound:** 44★ across 14 edges — 2×4★ · 12×3★
- **Used in:** kol-atlas, kol-branding, kol-chess, kol-website
- **Drawn by:** DocumentationReader, KindPreview, MarkdownBody, MarkdownPage, PortableTextRenderer, which reach kol-fxr, kol-hq, kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 5 | `kol-chess/src/play/BotPage.jsx` |
| 4 | 4 | `kol-branding/apps/brand/src/lab/App.jsx` |
| 3 | 2 | `kol-atlas/apps/workspace/src/components/Sheet.jsx` |
| 3 | 1 | `kol-atlas/apps/workspace/src/components/graphics/Prose.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/identity/App.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/accessibility/a11y-report-panel.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/colors/gradient-studio.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/export/export-panel.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/icons/favicon-generator.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/logo/logo-export-panel.jsx` |
| 3 | 1 | `kol-branding/packages/kol-styleguide/src/MarkdownPage.jsx` |
| 3 | 1 | `kol-branding/packages/kol-styleguide/src/lab/ModalLab.jsx` |
| … | | _2 more_ |

## Import

```jsx
import { CodeBlock } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-chess/src/play/BotPage.jsx`:

```jsx
<CodeBlock language="python" filename="train/encoding.py" size="sm"
          code={excerpt(encodingSrc, 'encode_board')} />
```

From `kol-atlas/apps/workspace/src/components/Sheet.jsx`:

```jsx
<CodeBlock code={el.dataset.code} language={el.dataset.lang} />
```

From `kol-branding/apps/brand/src/lab/App.jsx`:

```jsx
<CodeBlock filename="drafts/kolkrabbi.js" language="javascript" code={`export default ${JSON.stringify(draft, null, 2)}\n`} />
```

From `kol-website/apps/web/src/components/workshop/docs/DocumentationReader.jsx`:

```jsx
<CodeBlock code={block.lines.join('\n')} language={block.lang} />
```

From `kol-chess/src/play/BotPage.jsx`:

```jsx
<CodeBlock language="python" filename="train/prepare.py" size="sm"
          code={excerpt(prepareSrc, 'samples_from')} />
```
