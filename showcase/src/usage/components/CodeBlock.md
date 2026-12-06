# CodeBlock

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Real-world usages found:** 24 across 15 files in 5 apps
- **Weighted inbound:** 47★ across 15 edges — 2×4★ · 13×3★
- **Used in:** kol-atlas, kol-branding, kol-chess, kol-fxr, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 5 | `kol-chess/src/play/BotPage.jsx` |
| 4 | 4 | `kol-branding/apps/brand-lab/src/App.jsx` |
| 3 | 2 | `kol-atlas/apps/workspace/src/components/Sheet.jsx` |
| 3 | 2 | `kol-branding/apps/workspace/src/components/Sheet.jsx` |
| 3 | 1 | `kol-atlas/apps/workspace/src/components/graphics/Prose.jsx` |
| 3 | 1 | `kol-branding/apps/identity/src/App.jsx` |
| 3 | 1 | `kol-branding/apps/studio/src/components/accessibility/a11y-report-panel.jsx` |
| 3 | 1 | `kol-branding/apps/studio/src/components/colors/gradient-studio.jsx` |
| 3 | 1 | `kol-branding/apps/studio/src/components/export/export-panel.jsx` |
| 3 | 1 | `kol-branding/apps/studio/src/components/icons/favicon-generator.jsx` |
| 3 | 1 | `kol-branding/apps/studio/src/components/logo/logo-export-panel.jsx` |
| 3 | 1 | `kol-branding/packages/kol-styleguide/src/lab/ModalLab.jsx` |
| … | | _3 more_ |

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

From `kol-branding/apps/brand-lab/src/App.jsx`:

```jsx
<CodeBlock filename="drafts/kolkrabbi.js" language="javascript" code={`export default ${JSON.stringify(draft, null, 2)}\n`} />
```

From `kol-fxr/src/writer/Writer.jsx`:

```jsx
<CodeBlock variant="folio" {...fence} dark={dark} />
```

From `kol-website/apps/web/src/components/workshop/docs/DocumentationReader.jsx`:

```jsx
<CodeBlock code={block.lines.join('\n')} language={block.lang} />
```
