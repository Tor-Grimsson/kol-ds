# ContentText

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-chess` `used-by/kol-website`
- **Real-world usages found:** 10 across 6 files in 2 apps
- **Weighted inbound:** 20★ across 6 edges — 2×4★ · 4×3★
- **Used in:** kol-chess, kol-website
- **Drawn by:** ColumnBrowser, ContentCard, ContentRow, LinkPreview, ResizeHandle, which reach kol-atlas, kol-branding, kol-fxr, kol-hq, kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 3 | `kol-website/apps/foundry/src-c/components/content/ContentRow.jsx` |
| 4 | 3 | `kol-website/apps/web/src/components/content/ContentRow.jsx` |
| 3 | 1 | `kol-chess/src/database/LearnTab.jsx` |
| 3 | 1 | `kol-chess/src/play/BotPage.jsx` |
| 3 | 1 | `kol-website/apps/foundry/src-c/components/content/ContentCard.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/content/ContentCard.jsx` |

## Import

```jsx
import { ContentText } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-chess/src/play/BotPage.jsx`:

```jsx
<ContentText
          variant="default"
          title="Everything here is checkable"
          date="Four Python files in train/, one inference module in src/play/. The code on this page is imported from those files, not copied."
        />
```

From `kol-website/apps/foundry/src-c/components/content/ContentCard.jsx`:

```jsx
<ContentText variant={app ? 'app' : variant} form={isHero ? 'hero' : 'card'} className={actionsW ? 'min-w-0 pr-[var(--kol-plate-actions-w)]' : ''} tagVariant={tagVariant ?? (/surface-/.test(ground ?? '') ? 'tertiary' : 'primary')} {...textSlots} />
```

From `kol-chess/src/database/LearnTab.jsx`:

```jsx
<ContentText variant="article" form="row" kicker={item.n} title={item.title} body={item.body} />
```

From `kol-website/apps/foundry/src-c/components/content/ContentRow.jsx`:

```jsx
<ContentText variant={app ? 'app' : variant} form="row" className="w-full" tagVariant={tagVariant ?? (/surface-/.test(ground ?? '') ? 'tertiary' : 'primary')} {...text} />
```

From `kol-website/apps/foundry/src-c/components/content/ContentRow.jsx`:

```jsx
<ContentText variant={app ? 'app' : variant} form="row" className="min-w-0 flex-1 justify-between [&_.kol-mono-12]:leading-none" tagVariant={tagVariant ?? (/surface-/.test(ground ?? '') ? 'tertiary' : 'primary')} {...text} />
```
