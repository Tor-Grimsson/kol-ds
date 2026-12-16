# PageSection

- **Package:** `@kolkrabbi/kol-framework`
- **Category:** framework
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-atlas` `used-by/kol-branding` `used-by/kol-website`
- **Origin:** `kol-monorepo/apps/brand/src/components/framework/PageSection.jsx#L1-L24`
- **Real-world usages found:** 47 across 25 files in 3 apps
- **Weighted inbound:** 77★ across 25 edges — 2×4★ · 23×3★
- **Used in:** kol-atlas, kol-branding, kol-website
- **Drawn by:** CategoryPage, MarkdownPage

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 16 | `kol-atlas/apps/workspace/src/components/brandguide/AnotherCreation.jsx` |
| 4 | 3 | `kol-branding/packages/kol-styleguide/src/MarkdownPage.jsx` |
| 3 | 2 | `kol-branding/apps/site/src/pages/BrandGuide.jsx` |
| 3 | 2 | `kol-website/apps/record/src/brand/pages/IconsGallery.jsx` |
| 3 | 2 | `kol-website/apps/record/src/pages/Bucket.jsx` |
| 3 | 2 | `kol-website/apps/record/src/pages/Clients.jsx` |
| 3 | 2 | `kol-website/apps/web/src/routes/workshop/WorkshopIntroduction.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/App.jsx` |
| 3 | 1 | `kol-branding/apps/site/src/pages/BoardPage.jsx` |
| 3 | 1 | `kol-branding/packages/kol-styleguide/src/DocumentLibrary.jsx` |
| 3 | 1 | `kol-branding/packages/kol-styleguide/src/LayoutGuide.jsx` |
| 3 | 1 | `kol-website/apps/record/src/brand/pages/EditorPreset.jsx` |
| … | | _13 more_ |

## Import

```jsx
import { PageSection } from '@kolkrabbi/kol-framework'
```

## Real usage

From `kol-atlas/apps/workspace/src/components/brandguide/AnotherCreation.jsx`:

```jsx
<PageSection label="05 — logos · types" title="Marks and lockups" body="Logomark, wordmark, and two primary lockups.">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <LogoCard variant="logomark" caption="Logomark" />
```

From `kol-branding/apps/brand/src/App.jsx`:

```jsx
<PageSection id="apps">
      <ContentCollection min="280px">
        {APPS.map((a) => (
          <ContentCard key={a.id} variant="article" ratio="16 / 9" eyebrow={a.eyebrow} title={a.label} body={a.body}
            media={a.media && <img src={a.media} alt="" className="size-full object-cover" />
```

From `kol-website/apps/record/src/brand/pages/Library.jsx`:

```jsx
<PageSection id="library">
      <MediaLibrary
        variant="library"
        client={mediaClient}
        title="Library"
        defaults={{ layout: 'grid' }}
        headerActions={
          <Button tone="inverted" size="sm" href="https://media.kolkrabbi.io" iconRight="external-link" iconSize={14} target="_blank" rel="noreferrer">
            Open admin
          </Button>
        }
      />
```

From `kol-atlas/apps/workspace/src/components/brandguide/AnotherCreation.jsx`:

```jsx
<PageSection label="08 — assets · stationery" title="Stationery" body="Standard correspondence — business card, envelope, letterhead, email signature. Quiet typography, generous space, monochrome restraint.">
        {STATIONERY.map((row) => (
          <div key={row[0][1]} className="ac-grid">
            {row.map(([caption, name]) => <div key={name} className="col-span-2"><AssetCard caption={caption}><Graphic category="stationery" name={name} />
```

From `kol-atlas/apps/workspace/src/components/brandguide/AnotherCreation.jsx`:

```jsx
<PageSection label="09 — assets · labels & tags" title="Labels & tags" body="Sewn into the garment, tied to it, or bundled with it on arrival.">
        {LABELS.map(([span, row]) => (
          <div key={row[0][1]} className={`ac-grid ${span === 1 ? 'items-start' : ''}`}>
            {row.map(([caption, name]) => <div key={name} className={span === 2 ? 'col-span-2' : 'col-span-1'}><AssetCard caption={caption}><Graphic category="labels" name={name} />
```
