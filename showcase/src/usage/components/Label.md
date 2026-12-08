# Label

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Real-world usages found:** 102 across 57 files in 2 apps
- **Weighted inbound:** 183★ across 57 edges — 2×5★ · 8×4★ · 47×3★
- **Used in:** kol-atlas, kol-branding

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 5 | 4 | `kol-atlas/apps/manual/src/sections/Photography.jsx` |
| 5 | 3 | `kol-branding/apps/brand/src/studiolab/components/brand/fields/brand-type-fields.jsx` |
| 4 | 6 | `kol-branding/apps/brand/src/studiolab/components/social/social-content-panel.jsx` |
| 4 | 5 | `kol-atlas/apps/manual/src/sections/Logo.jsx` |
| 4 | 4 | `kol-branding/apps/brand/src/studiolab/components/brand-dna/ai-key-panel.jsx` |
| 4 | 4 | `kol-branding/apps/brand/src/studiolab/components/brand-dna/dna-result-editor.jsx` |
| 4 | 3 | `kol-branding/apps/brand/src/studiolab/components/backgrounds/background-controls.jsx` |
| 4 | 3 | `kol-branding/apps/brand/src/studiolab/components/effects/fields.jsx` |
| 4 | 3 | `kol-branding/apps/brand/src/studiolab/components/export/token-settings.jsx` |
| 4 | 3 | `kol-branding/apps/brand/src/studiolab/components/guidelines/guideline-mission-panel.jsx` |
| 3 | 2 | `kol-atlas/apps/manual/src/sections/Elements.jsx` |
| 3 | 2 | `kol-atlas/apps/manual/src/sections/Kit.jsx` |
| … | | _45 more_ |

## Import

```jsx
import { Label } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-atlas/apps/manual/src/sections/About.jsx`:

```jsx
<Label>{k}</Label></dt>
              <dd className="t-text-t3" data-say>{v}</dd>
            </div>
          ))}
        </dl>
      </Block>
    </>
```

From `kol-branding/apps/brand/src/studiolab/components/accessibility/a11y-type-panel.jsx`:

```jsx
<Label>Typeface</Label>
        <Select value={typography.family} onValueChange={(family) => setTypography({ family })}>
          <SelectTrigger aria-label="Typeface">
            <SelectValue />
```

From `kol-atlas/apps/manual/src/sections/Elements.jsx`:

```jsx
<Label>{title}</Label>
    <ul className="flex flex-col">
      {entries.map(([k, v]) => (
        <li key={k} className="t-label-l6 flex items-center gap-4 overflow-hidden border-b border-line-default py-2" data-token={`${title}.${k}`}>
          <span className="w-24 text-ink-body">{k}</span><span className="w-14">{v}</span>
          {bar && <span className="block h-2 shrink-0 bg-accent-default" style={{ width: Math.min(v, 1280) / (bar > 100 ? 4 : 1) }} />
```

From `kol-atlas/apps/manual/src/sections/Kit.jsx`:

```jsx
<Label>Pinned: progress</Label>
          <span className="block h-3 origin-left bg-accent-default" style={{ transform: 'scaleX(var(--p, 0))' }} />
```

From `kol-atlas/apps/manual/src/sections/Logo.jsx`:

```jsx
<Label className="absolute -right-2 top-1/2 hidden -translate-y-1/2 translate-x-full md:block">{k}</Label>
        </span>
      ))}
      <span className="absolute inset-y-[-8%] left-1/2 border-l border-dashed border-line-default" />
```
