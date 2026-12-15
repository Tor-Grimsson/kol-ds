# Pill

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-branding` `used-by/kol-foundry` `used-by/kol-website`
- **Real-world usages found:** 32 across 12 files in 3 apps
- **Weighted inbound:** 38★ across 12 edges — 2×4★ · 10×3★
- **Used in:** kol-branding, kol-foundry, kol-website
- **Drawn by:** ArticleHeader, CompareGrid, GameArchiveTable, which reach kol-chess

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 17 | `kol-foundry/tg-media/repos/kol-web-2025/specimens/rot/RotDesignSystem.jsx` |
| 4 | 3 | `kol-website/apps/web/src/components/sections/foundry/TypefacePageNextKol.jsx` |
| 3 | 2 | `kol-branding/packages/kol-styleguide/src/LayoutLogo.jsx` |
| 3 | 2 | `kol-website/apps/web/src/components/sections/foundry/FoundryNextKolHome.jsx` |
| 3 | 1 | `kol-branding/packages/kol-styleguide/src/LayoutType.jsx` |
| 3 | 1 | `kol-website/apps/foundry/src/TypefacePageNext.jsx` |
| 3 | 1 | `kol-website/apps/foundry/src-c/components/foundry/VariableFontSection.jsx` |
| 3 | 1 | `kol-website/apps/foundry/src-c/routes/foundry/FoundryInfo.jsx` |
| 3 | 1 | `kol-website/apps/foundry/src-c/routes/foundry/FoundryLicensing.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/content/ArticleHeader.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/foundry/VariableFontSection.jsx` |
| 3 | 1 | `kol-website/apps/web/src/routes/foundry/FoundryLicensing.jsx` |

## Import

```jsx
import { Pill } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/packages/kol-styleguide/src/LayoutType.jsx`:

```jsx
<Pill>t-{k}</Pill>
      <div className="flex w-full flex-col gap-8">
        {large ? (
          <>
            <p className={`t-${k} pr-[140px]`}>{text}</p>
            <p className="t-small max-w-[368px]">{LOREM}</p>
          </>
```

From `kol-foundry/tg-media/repos/kol-web-2025/specimens/rot/RotDesignSystem.jsx`:

```jsx
<Pill variant="inverse">Design System</Pill>

          <h1 className="kol-display-lg text-auto mt-6 mb-6" style={{ fontFamily: 'TGRoot', fontWeight: 700 }}>
            TG Rót
          </h1>

          <div className="w-32 h-[1px] bg-fg-24 mx-auto mb-6" />
```

From `kol-website/apps/foundry/src/TypefacePageNext.jsx`:

```jsx
<Pill size="lg" className="bg-surface-primary">More</Pill>
          </div>
          <h3 className="px-2.5 transition-opacity duration-300 group-hover:opacity-0">
            <span className="sr-only">{t.displayName}</span>
            <WordSvg font={font} text={t.displayName} className="mx-auto block h-11 w-auto max-w-full fill-current" />
```

From `kol-foundry/tg-media/repos/kol-web-2025/specimens/rot/RotDesignSystem.jsx`:

```jsx
<Pill variant="subtle" size="sm">Uppercase</Pill>
              <p
                className="text-5xl text-auto tracking-wide"
                style={{ fontFamily: 'TGRoot', fontWeight: 400 }}
              >
                ABCDEFGHIJKLMNOPQRSTUVWXYZ
              </p>
              <div className="w-full h-[1px] bg-fg-12" />
```

From `kol-foundry/tg-media/repos/kol-web-2025/specimens/rot/RotDesignSystem.jsx`:

```jsx
<Pill variant="subtle" size="sm">Lowercase</Pill>
              <p
                className="text-5xl text-auto tracking-wide"
                style={{ fontFamily: 'TGRoot', fontWeight: 400 }}
              >
                abcdefghijklmnopqrstuvwxyz
              </p>
              <div className="w-full h-[1px] bg-fg-12" />
```
