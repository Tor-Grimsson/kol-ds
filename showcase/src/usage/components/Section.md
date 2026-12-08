# Section

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Real-world usages found:** 44 across 25 files in 4 apps
- **Weighted inbound:** 79★ across 25 edges — 4×4★ · 21×3★
- **Used in:** kol-atlas, kol-branding, kol-fxr, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 8 | `kol-fxr/src/editor/modes/pattern/RuleRow.jsx` |
| 4 | 3 | `kol-atlas/apps/website/src/site/pages/Backups.jsx` |
| 4 | 3 | `kol-fxr/src/editor/library/LibraryFile.jsx` |
| 4 | 3 | `kol-fxr/src/editor/shell/windows/WindowColorModes.jsx` |
| 3 | 2 | `kol-atlas/apps/website/src/site/pages/About.jsx` |
| 3 | 2 | `kol-atlas/apps/website/src/site/pages/Blog.jsx` |
| 3 | 2 | `kol-atlas/apps/website/src/site/pages/Pricing.jsx` |
| 3 | 2 | `kol-atlas/apps/website/src/site/pages/Record.jsx` |
| 3 | 2 | `kol-fxr/src/pages/DevCards.jsx` |
| 3 | 2 | `kol-website/apps/record/src/components/LibraryTOC.jsx` |
| 3 | 1 | `kol-atlas/apps/website/src/site/components/PageHeader.jsx` |
| 3 | 1 | `kol-atlas/apps/website/src/site/components/SectionCentered.jsx` |
| … | | _13 more_ |

## Import

```jsx
import { Section } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-atlas/apps/website/src/site/components/PageHeader.jsx`:

```jsx
<Section rule={false} className={`flex flex-col gap-5 ${center ? 'items-center text-center' : ''} ${flushBottom ? '!pb-16' : ''}`}>
      {before}
      {tag && <div className="lk flex items-center gap-2 px-4 py-2 t-text-t4 text-accent-default"><Icon name={tag.icon} />
```

From `kol-fxr/src/editor/library/LibraryFile.jsx`:

```jsx
<Section title="Steps">
              {file.steps.map((s, i) => <p key={i} className="flex gap-3 font-mono text-value text-muted"><span>{i + 1}</span>{s}</p>)}
            </Section>
          )}
          {file.tags.length > 0 && <Section title="Tags"><p className="font-mono text-value text-muted">{file.tags.join(', ')}</p></Section>}
          <div className="mt-auto flex flex-col gap-4 pt-6">
            <div className="h-px bg-border" />
```

From `kol-website/apps/record/src/components/LibraryTOC.jsx`:

```jsx
<Section title="Shelves" count={BOOKS.length}>
          <input value={filter} onChange={(e) => setFilter(e.target.value)} placeholder="Filter books and chapters" className="kol-mono-14 border-fg-16 rounded border bg-transparent px-3 py-2" />
```

From `kol-branding/apps/brand/src/studiolab/components/export/token-settings.jsx`:

```jsx
<Section id="export-settings-include" title="Include">
          <fieldset aria-label="Include" className="flex flex-col gap-2">
            {Object.keys(sectionLabels).map((section) => (
              <div key={section} className="flex items-center justify-between">
                <Label htmlFor={`section-${section}`}>{sectionLabels[section]}</Label>
                <Switch
                  id={`section-${section}`}
                  checked={settings.sections[section] ?? true}
                  onCheckedChange={() => toggleSection(section)}
                  disabled={section === "shades" && !settings.sections.colors}
                />
```

From `kol-atlas/apps/website/src/site/pages/About.jsx`:

```jsx
<Section key={g.title}>
            <SectionHeader title={g.title} lead={text[0]} className="mb-10" />
```
