# Pill

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Real-world usages found:** 18 across 8 files in 3 apps
- **Weighted inbound:** 26★ across 8 edges — 2×4★ · 6×3★
- **Used in:** kol-branding, kol-foundry, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 7 | `kol-foundry/tg-media/repos/kol-web-2025/specimens/rot/RotDesignSystem.jsx` |
| 4 | 3 | `kol-website/apps/web/src/components/sections/foundry/TypefacePageNextKol.jsx` |
| 3 | 2 | `kol-branding/packages/kol-styleguide/src/LayoutLogo.jsx` |
| 3 | 2 | `kol-website/apps/web/src/components/sections/foundry/FoundryNextKolHome.jsx` |
| 3 | 1 | `kol-branding/packages/kol-styleguide/src/LayoutType.jsx` |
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

From `kol-website/apps/web/src/components/sections/foundry/FoundryNextKolHome.jsx`:

```jsx
<Pill size="sm" variant="secondary">{kinds.join(', ')}</Pill>}
        {t.tags.includes('Variable') && <Pill size="sm" variant="inverse">Variable</Pill>}
      </div>
      <span className="pointer-events-none absolute right-4 top-4 grid size-8 place-items-center rounded-full bg-[var(--kol-surface-on-primary)] text-[var(--kol-surface-primary)] opacity-0 transition-opacity group-hover:opacity-100"><Icon name="arrow-up-right" size={16} />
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
