# PageHeader

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-atlas` `used-by/kol-branding` `used-by/kol-chess` `used-by/kol-website`
- **Real-world usages found:** 36 across 36 files in 4 apps
- **Weighted inbound:** 108★ across 36 edges — 36×3★
- **Used in:** kol-atlas, kol-branding, kol-chess, kol-website
- **Drawn by:** AppStudio, CatalogPage, HubDev, SettingsScaffold, StudioCreate, StudioCreateAction, which reach kol-fxr, kol-hq, kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-atlas/apps/website/src/site/pages/About.jsx` |
| 3 | 1 | `kol-atlas/apps/website/src/site/pages/Blog.jsx` |
| 3 | 1 | `kol-atlas/apps/website/src/site/pages/Certification.jsx` |
| 3 | 1 | `kol-atlas/apps/website/src/site/pages/Company.jsx` |
| 3 | 1 | `kol-atlas/apps/website/src/site/pages/Legal.jsx` |
| 3 | 1 | `kol-atlas/apps/website/src/site/pages/Pricing.jsx` |
| 3 | 1 | `kol-atlas/apps/website/src/site/pages/Product.jsx` |
| 3 | 1 | `kol-atlas/apps/website/src/site/pages/SignUp.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/hub/App.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/lab/App.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/sections/App.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/pages/accessibility.jsx` |
| … | | _24 more_ |

## Import

```jsx
import { PageHeader } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-atlas/apps/website/src/site/pages/About.jsx`:

```jsx
<PageHeader eyebrow={b[0].text} title={b[1].text}>
        <div className="flex max-w-[var(--atlas-width-lead)] flex-col gap-5">{lead.map((t) => <p key={t} className="m-0 t-text-t3 text-ink-body">{t}</p>)}</div>
      </PageHeader>
      <SectionSplit layout="Media left" media={<div className="aspect-4/3 overflow-hidden rounded-md"><Photo src={img('people-landmannalaugar.jpg')} ramp="oxide" dot={4} width={1200} height={900} alt={ABOUT_BUILT.alt} />
```

From `kol-branding/apps/brand/src/lab/App.jsx`:

```jsx
<PageHeader
        title="BRAND LAB"
        actions={(
          <div className="flex items-center gap-10">
            {/* text tabs, not a toggle (review 1, 2026-10-29 — no border without his approval) */}
            <TabsRow variant="text" size={12} tracked tabs={GROUPS} value={group} onChange={(g) => go({ group: g })} ariaLabel="Groups" />
```

From `kol-chess/src/App.jsx`:

```jsx
<PageHeader
        title="Game Analysis"
        tabs={RAIL_TABS}
        tab={railTab}
        onTabChange={setRailTab}
        action={
          <Button variant="ghost" size="sm" iconLeft="view-list" onClick={() => setArchiveOpen(true)}>
            Games
          </Button>
        }
      />
```

From `kol-website/apps/record/src/brand/pages/LibraryLocal.jsx`:

```jsx
<PageHeader size="sm" voice="mono" title="Local" subtitle="The images this repo ships — public/images, grouped as on disk." />
```

From `kol-atlas/apps/website/src/site/pages/Legal.jsx`:

```jsx
<PageHeader flushBottom title={b[h].text}>{b.slice(0, h).map((x) => <p key={x.text} className="m-0 max-w-180 t-text-t5 text-ink-body">{x.text}</p>)}</PageHeader>
      <Section rule={false} className="!pt-0"><TocBar toc={toc} className="mb-8 lg:hidden" />
```
