# Label

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-atlas` `used-by/kol-branding` `used-by/kol-website`
- **Real-world usages found:** 130 across 64 files in 3 apps
- **Weighted inbound:** 209★ across 64 edges — 3×5★ · 11×4★ · 50×3★
- **Used in:** kol-atlas, kol-branding, kol-website
- **Drawn by:** PropertyInput

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 5 | 5 | `kol-atlas/apps/manual/src/sections/Typography.jsx` |
| 5 | 4 | `kol-atlas/apps/manual/src/sections/Photography.jsx` |
| 5 | 3 | `kol-branding/apps/brand/src/studiolab/components/brand/fields/brand-type-fields.jsx` |
| 4 | 6 | `kol-atlas/apps/manual/src/sections/Logo.jsx` |
| 4 | 6 | `kol-branding/apps/brand/src/studiolab/components/social/social-content-panel.jsx` |
| 4 | 5 | `kol-website/apps/web-cli/src/versions/c/index.jsx` |
| 4 | 4 | `kol-branding/apps/brand/src/studiolab/components/backgrounds/background-controls.jsx` |
| 4 | 4 | `kol-branding/apps/brand/src/studiolab/components/brand-dna/ai-key-panel.jsx` |
| 4 | 4 | `kol-branding/apps/brand/src/studiolab/components/brand-dna/dna-result-editor.jsx` |
| 4 | 4 | `kol-branding/apps/brand/src/studiolab/components/export/token-settings.jsx` |
| 4 | 4 | `kol-branding/apps/brand/src/studiolab/components/icons/icon-controls.jsx` |
| 4 | 3 | `kol-branding/apps/brand/src/studiolab/components/effects/dither-controls.jsx` |
| … | | _52 more_ |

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

From `kol-website/apps/web-cli/src/versions/c/index.jsx`:

```jsx
<Label n="01" to={`${P}/work`}>Sequencer</Label>
        {projects ? <Sequencer projects={projects} />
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
