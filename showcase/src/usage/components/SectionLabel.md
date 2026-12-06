# SectionLabel

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Real-world usages found:** 14 across 3 files in 2 apps
- **Weighted inbound:** 12★ across 3 edges — 3×4★
- **Used in:** kol-branding, kol-foundry

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 5 | `kol-foundry/tools/kol-kerner/src/specimens/rot/RotDesignSystem.jsx` |
| 4 | 5 | `kol-foundry/tools/kol-specimen/reference/kol-web-2025/specimens/rot/RotDesignSystem.jsx` |
| 4 | 4 | `kol-branding/packages/kol-styleguide/src/LayoutType.jsx` |

## Import

```jsx
import { SectionLabel } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/packages/kol-styleguide/src/LayoutType.jsx`:

```jsx
<SectionLabel>Display</SectionLabel>
          <div className="flex flex-col">{DISPLAY.map(([k, text]) => <Styleholder key={k} k={k} text={text} large />
```

From `kol-foundry/tools/kol-kerner/src/specimens/rot/RotDesignSystem.jsx`:

```jsx
<SectionLabel text="Variable Axes" size="md" />
```

From `kol-branding/packages/kol-styleguide/src/LayoutType.jsx`:

```jsx
<SectionLabel>Headings</SectionLabel>
          <div className="flex flex-col">{HEADINGS.map(([k, text]) => <Styleholder key={k} k={k} text={text} large />
```

From `kol-branding/packages/kol-styleguide/src/LayoutType.jsx`:

```jsx
<SectionLabel>Paragraph</SectionLabel>
          <div className="flex flex-col">{TEXTS.map(([k, text]) => <Styleholder key={k} k={k} text={text} large={text === DYN} />
```

From `kol-branding/packages/kol-styleguide/src/LayoutType.jsx`:

```jsx
<SectionLabel narrow>Utility</SectionLabel>
          <div className="flex flex-col gap-16">
            <Specced id="scale-blockquote" label="block quote"><BlockQuote>{LOREM_UT}</BlockQuote></Specced>
            <Specced id="scale-bullets" label="Bullet list"><ul className="t-body m-0 flex list-disc flex-col gap-1 px-6 [&_li]:ms-6">{LIST.map((x) => <li key={x}>{x}</li>)}</ul></Specced>
            <Specced id="scale-numbered" label="numbered list"><ol className="t-body m-0 flex list-decimal flex-col gap-1 px-6 [&_li]:ms-6">{LIST.map((x) => <li key={x}>{x}</li>)}</ol></Specced>
          </div>
        </div>
      </div>
    </Board>
    </>
```
