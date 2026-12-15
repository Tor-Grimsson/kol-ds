# SectionText

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-branding` `used-by/kol-chess` `used-by/kol-fxr` `used-by/kol-website`
- **Origin:** `kol-fxr/src/editor/layout/SectionText.jsx`
- **Real-world usages found:** 41 across 30 files in 4 apps
- **Weighted inbound:** 91★ across 30 edges — 1×4★ · 29×3★
- **Used in:** kol-branding, kol-chess, kol-fxr, kol-website
- **Drawn by:** CatalogHome, CatalogLibrary, CtaGlobal, DocumentHeader, DocumentIndex, FullBleedHero, PageHeader, PageHero, PageSection, SectionCards, SectionCta, SectionFaq and 5 more, which reach kol-atlas, kol-foundry, kol-hq, kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 3 | `kol-chess/src/insights/InsightsPage.jsx` |
| 3 | 2 | `kol-chess/src/LandingPage.jsx` |
| 3 | 2 | `kol-chess/src/database/LearnTab.jsx` |
| 3 | 2 | `kol-website/apps/foundry/src-c/components/sections/blocks/SectionCta.jsx` |
| 3 | 2 | `kol-website/apps/foundry/src-c/components/sections/blocks/SectionHero.jsx` |
| 3 | 2 | `kol-website/apps/foundry/src-c/components/sections/blocks/SectionSplit.jsx` |
| 3 | 2 | `kol-website/apps/record/src/components/DashboardCapture.jsx` |
| 3 | 2 | `kol-website/apps/web/src/components/sections/blocks/SectionCta.jsx` |
| 3 | 2 | `kol-website/apps/web/src/components/sections/blocks/SectionHero.jsx` |
| 3 | 2 | `kol-website/apps/web/src/components/sections/blocks/SectionSplit.jsx` |
| 3 | 1 | `kol-branding/packages/kol-resume/src/pages/ResumeLibrary.jsx` |
| 3 | 1 | `kol-chess/src/PageHeader.jsx` |
| … | | _18 more_ |

## Import

```jsx
import { SectionText } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/packages/kol-resume/src/pages/ResumeLibrary.jsx`:

```jsx
<SectionText
        level="page"
        eyebrow="Resume"
        headline="Library"
        body="Every treatment of the source. Open one to preview it, or export it straight from here — the options apply to every card."
      />
```

From `kol-chess/src/LandingPage.jsx`:

```jsx
<SectionText
          headline={`${manifest.totalGames.toLocaleString('en')} games, one database.`}
          headlineAs="h2"
          headlineClass="kol-display-section"
          body="Every game scraped from chess.com, stored as a browsable archive, replayable move by move, and aggregated into statistics."
          bodyClass="kol-mono-14 text-fg-64 max-w-[var(--kol-content-measure)]"
          gap="gap-5"
        />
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

From `kol-fxr/src/pages/DevCards.jsx`:

```jsx
<SectionText level="content" eyebrow={eyebrow} headline={title} body={note} />
```

From `kol-chess/src/LandingPage.jsx`:

```jsx
<SectionText
          label="BUILT WITH"
          body="React · Vite · KOL design system · chessops · Stockfish 18 · DuckDB-WASM"
          bodyClass="kol-mono-12 text-fg-64"
          gap="gap-1"
        />
```
