# PageSection

- **Package:** `@kolkrabbi/kol-framework`
- **Category:** framework
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-branding` `used-by/kol-website`
- **Origin:** `kol-monorepo/apps/brand/src/components/framework/PageSection.jsx#L1-L24`
- **Real-world usages found:** 11 across 7 files in 2 apps
- **Weighted inbound:** 22★ across 7 edges: 1×4★ · 6×3★
- **Used in:** kol-branding, kol-website
- **Drawn by:** CategoryPage

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 3 | `kol-branding/packages/kol-styleguide/src/MarkdownPage.jsx` |
| 3 | 2 | `kol-branding/apps/site/src/pages/BrandGuide.jsx` |
| 3 | 2 | `kol-website/apps/web/src/routes/workshop/WorkshopIntroduction.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/App.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/document/DocumentLibrary.jsx` |
| 3 | 1 | `kol-branding/apps/site/src/pages/BoardPage.jsx` |
| 3 | 1 | `kol-branding/packages/kol-styleguide/src/LayoutGuide.jsx` |

## Import

```jsx
import { PageSection } from '@kolkrabbi/kol-framework'
```

## Real usage

From `kol-branding/apps/brand/src/App.jsx`:

```jsx
<PageSection id="apps">
      <ContentCollection min="280px">
        {APPS.map((a) => (
          <ContentCard key={a.id} variant="article" ratio="16 / 9" eyebrow={a.eyebrow} title={a.label} body={a.body}
            media={a.media && <img src={a.media} alt="" className="size-full object-cover" />
```

From `kol-website/apps/web/src/routes/workshop/WorkshopIntroduction.jsx`:

```jsx
<PageSection
      id="workshop-overview"
      label="Scope: Workshop: Introduction"
      title="Workshop Overview"
      body="The apps and tools around Kolkrabbi, each on its own subdomain. A card opens its page here: what it is, its state, and the way to the live app."
    />
```

From `kol-branding/apps/brand/src/document/DocumentLibrary.jsx`:

```jsx
<PageSection key={f.id || 'root'} id={f.id || 'documents'} label={f.label}>
          <Table columns={cols} rows={library.rows.filter((r) => r.folder === f.id)} width="column" variant="simple" />
```

From `kol-branding/apps/site/src/pages/BoardPage.jsx`:

```jsx
<PageSection>
        <Board file={b.file} w={b.w} h={b.h} title={b.title || b.file} interactive style={{ maxWidth: b.w }} />
```

From `kol-branding/apps/site/src/pages/BrandGuide.jsx`:

```jsx
<PageSection key={i} id={g.id} title={g.title === page.name ? undefined : g.title} body={g.body} className="scroll-mt-16">
          <ContentCollection min="360px" className="mt-12">
            {g.boards.map((b) => card(b, `/guide/${page.id}/${boardSlug(b.file)}`, navigate))}
          </ContentCollection>
        </PageSection>
```
