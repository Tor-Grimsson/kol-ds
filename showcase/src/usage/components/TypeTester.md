# TypeTester

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Real-world usages found:** 1 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-website/apps/web/src/components/foundry/FontPreviewSection.jsx` |

## Import

```jsx
import { TypeTester } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-website/apps/web/src/components/foundry/FontPreviewSection.jsx`:

```jsx
<TypeTester
            key={size}
            fontFamily={fontFamily}
            fontStyle={isItalic ? 'italic' : 'normal'}
            text={FOUNDRY_SAMPLE_TEXT}
            styles={styles}
            initialStyle={selectedWeight}
            initialSize={size}
            initialLeading={leading}
            lineClamp={lines}
          />
```
