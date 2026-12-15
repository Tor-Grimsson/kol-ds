# TypeTester

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Type lab
- **Tags:** `family/type-lab` `used-by/kol-website`
- **Origin:** `kol-website/apps/web/src/components/foundry/FontPreviewSection.jsx#L32-L123`
- **Real-world usages found:** 2 across 2 files in 1 apps
- **Weighted inbound:** 6★ across 2 edges — 2×3★
- **Used in:** kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-website/apps/foundry/src-c/components/foundry/FontPreviewSection.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/foundry/FontPreviewSection.jsx` |

## Import

```jsx
import { TypeTester } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-website/apps/foundry/src-c/components/foundry/FontPreviewSection.jsx`:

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
