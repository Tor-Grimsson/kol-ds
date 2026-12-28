# ContentText

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-website`
- **Real-world usages found:** 8 across 4 files in 1 apps
- **Weighted inbound:** 14★ across 4 edges: 2×4★ · 2×3★
- **Used in:** kol-website
- **Drawn by:** ColumnBrowser, ContentCard, ContentRow, LinkPreview, which reach kol-branding, kol-chess, kol-fxr, kol-hq, kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 3 | `kol-website/apps/foundry/src-c/components/content/ContentRow.jsx` |
| 4 | 3 | `kol-website/apps/web/src/components/content/ContentRow.jsx` |
| 3 | 1 | `kol-website/apps/foundry/src-c/components/content/ContentCard.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/content/ContentCard.jsx` |

## Import

```jsx
import { ContentText } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-website/apps/foundry/src-c/components/content/ContentCard.jsx`:

```jsx
<ContentText variant={app ? 'app' : variant} form={isHero ? 'hero' : 'card'} className={actionsW ? 'min-w-0 pr-[var(--kol-plate-actions-w)]' : ''} tagVariant={tagVariant ?? (/surface-/.test(ground ?? '') ? 'tertiary' : 'primary')} {...textSlots} />
```

From `kol-website/apps/foundry/src-c/components/content/ContentRow.jsx`:

```jsx
<ContentText variant={app ? 'app' : variant} form="row" className="w-full" tagVariant={tagVariant ?? (/surface-/.test(ground ?? '') ? 'tertiary' : 'primary')} {...text} />
```

From `kol-website/apps/foundry/src-c/components/content/ContentRow.jsx`:

```jsx
<ContentText variant={app ? 'app' : variant} form="row" className="min-w-0 flex-1 justify-between [&_.kol-mono-12]:leading-none" tagVariant={tagVariant ?? (/surface-/.test(ground ?? '') ? 'tertiary' : 'primary')} {...text} />
```

From `kol-website/apps/foundry/src-c/components/content/ContentRow.jsx`:

```jsx
<ContentText variant={app ? 'app' : variant} form="row" className={`flex-1 ${box.height != null ? 'py-[2px]' : ''}`.trim()} tagVariant={tagVariant ?? (/surface-/.test(ground ?? '') ? 'tertiary' : 'primary')} {...text} />
```
