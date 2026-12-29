# SectionText

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-branding` `used-by/kol-website`
- **Origin:** `kol-fxr/src/editor/layout/SectionText.jsx`
- **Real-world usages found:** 28 across 21 files in 2 apps
- **Weighted inbound:** 63★ across 21 edges: 21×3★
- **Used in:** kol-branding, kol-website
- **Drawn by:** CatalogFrame, CatalogHome, CatalogLibrary, CatalogPage, DocumentHeader, DocumentIndex, HubDev, PageHero, PageSection, SectionHero, SectionSplit, SettingsScaffold and 3 more, which reach kol-chess, kol-chrome-vcap, kol-foundry, kol-fxr, kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-website/apps/foundry/src-c/components/sections/blocks/SectionCta.jsx` |
| 3 | 2 | `kol-website/apps/foundry/src-c/components/sections/blocks/SectionHero.jsx` |
| 3 | 2 | `kol-website/apps/foundry/src-c/components/sections/blocks/SectionSplit.jsx` |
| 3 | 2 | `kol-website/apps/record/src/components/DashboardCapture.jsx` |
| 3 | 2 | `kol-website/apps/web/src/components/sections/blocks/SectionCta.jsx` |
| 3 | 2 | `kol-website/apps/web/src/components/sections/blocks/SectionHero.jsx` |
| 3 | 2 | `kol-website/apps/web/src/components/sections/blocks/SectionSplit.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/hub/App.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/lab/App.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/sections/App.jsx` |
| 3 | 1 | `kol-branding/packages/kol-resume/src/pages/ResumeLibrary.jsx` |
| 3 | 1 | `kol-website/apps/foundry/src-c/components/sections/blocks/SectionCards.jsx` |
| … | | _9 more_ |

## Import

```jsx
import { SectionText } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/apps/brand/src/lab/App.jsx`:

```jsx
<SectionText
        variant="page"
        headline="BRAND LAB"
        actions={(
          <div className="flex items-center gap-10">
            {/* text tabs, not a toggle (review 1, 2026-10-29: no border without his approval) */}
            <TabsRow variant="text" size={12} tracked tabs={GROUPS} value={group} onChange={(g) => go({ group: g })} ariaLabel="Groups" />
```

From `kol-website/apps/foundry/src-c/components/sections/blocks/SectionCta.jsx`:

```jsx
<SectionText
            align="center"
            headline={headline}
            headlineSize="heading-02"
            headlineClass="kol-sans-heading-02 text-auto"
            body={body}
            bodyClass="kol-mono-14 text-fg-64 max-w-[600px] mx-auto"
            actions={actions}
            actionsClass="pt-4 flex flex-col sm:flex-row gap-4 justify-center"
            gap="gap-8"
            slotClass={slotClass}
            slotStyle={slotStyle}
          />
```

From `kol-branding/packages/kol-resume/src/pages/ResumeLibrary.jsx`:

```jsx
<SectionText
        level="page"
        eyebrow="Resume"
        headline="Library"
        body="Every treatment of the source. Open one to preview it, or export it straight from here: the options apply to every card."
      />
```

From `kol-website/apps/foundry/src-c/components/sections/blocks/SectionHero.jsx`:

```jsx
<SectionText
            eyebrow={eb}
            headline={headline}
            headlineSize={headlineSize ?? 'heading-02'}
            headlineCase="upper"
            body={body}
            actions={actions}
            align="center"
            gap={gap}
            className="max-w-[var(--kol-content-column)]"
            slotClass={slotClass}
            slotStyle={slotStyle}
          />
```

From `kol-website/apps/foundry/src-c/components/sections/blocks/SectionHero.jsx`:

```jsx
<SectionText
      eyebrow={eb}
      headline={headline}
      headlineSize={headlineSize ?? 'display-04'}
      body={body}
      actions={actions}
      align={align === 'center' ? 'center' : 'start'}
      gap={gap}
      className={media == null ? `${panelMaxWidth} mx-auto` : ''}
      slotClass={slotClass}
      slotStyle={slotStyle}
    />
```
