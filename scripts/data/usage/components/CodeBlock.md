# CodeBlock

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-branding` `used-by/kol-chess` `used-by/kol-website`
- **Real-world usages found:** 15 across 12 files in 3 apps
- **Weighted inbound:** 37★ across 12 edges: 1×4★ · 11×3★
- **Used in:** kol-branding, kol-chess, kol-website
- **Drawn by:** DocumentationReader, KindPreview, MarkdownBody, MarkdownPage, which reach kol-chrome-vcap, kol-fxr, kol-hq, kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 4 | `kol-branding/apps/brand/src/lab/App.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/identity/App.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/accessibility/a11y-report-panel.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/colors/gradient-studio.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/export/export-panel.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/icons/favicon-generator.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/logo/logo-export-panel.jsx` |
| 3 | 1 | `kol-branding/packages/kol-styleguide/src/MarkdownPage.jsx` |
| 3 | 1 | `kol-branding/packages/kol-styleguide/src/lab/ModalLab.jsx` |
| 3 | 1 | `kol-chess/src/database/QueryBlock.jsx` |
| 3 | 1 | `kol-chess/src/play/BotBlocks.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/workshop/docs/DocumentationReader.jsx` |

## Import

```jsx
import { CodeBlock } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/apps/brand/src/lab/App.jsx`:

```jsx
<CodeBlock filename="drafts/kolkrabbi.js" language="javascript" code={`export default ${JSON.stringify(draft, null, 2)}\n`} />
```

From `kol-chess/src/database/QueryBlock.jsx`:

```jsx
<CodeBlock language="sql" size="sm" code={source} />
```

From `kol-website/apps/web/src/components/workshop/docs/DocumentationReader.jsx`:

```jsx
<CodeBlock code={block.lines.join('\n')} language={block.lang} />
```

From `kol-branding/apps/brand/src/lab/App.jsx`:

```jsx
<CodeBlock filename="brand-color.css" language="css" code={colorLabCss(draft.color)} />
```

From `kol-branding/apps/brand/src/lab/App.jsx`:

```jsx
<CodeBlock filename="brand-type.css" language="css" code={typeLabCss(draft.type, { faces: draft.faces })} />
```
