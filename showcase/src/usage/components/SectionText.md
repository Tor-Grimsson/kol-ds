# SectionText

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Real-world usages found:** 31 across 23 files in 4 apps
- **Weighted inbound:** 70★ across 23 edges — 1×4★ · 22×3★
- **Used in:** kol-branding, kol-chess, kol-fxr, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 3 | `kol-chess/src/insights/InsightsPage.jsx` |
| 3 | 2 | `kol-chess/src/LandingPage.jsx` |
| 3 | 2 | `kol-chess/src/database/LearnTab.jsx` |
| 3 | 2 | `kol-fxr/src/editor/pages/Library.jsx` |
| 3 | 2 | `kol-website/apps/record/src/components/DashboardCapture.jsx` |
| 3 | 2 | `kol-website/apps/web/src/components/sections/blocks/SectionCta.jsx` |
| 3 | 2 | `kol-website/apps/web/src/components/sections/blocks/SectionHero.jsx` |
| 3 | 1 | `kol-branding/packages/kol-resume/src/pages/ResumeLibrary.jsx` |
| 3 | 1 | `kol-chess/src/PageHeader.jsx` |
| 3 | 1 | `kol-chess/src/insights/EngineSample.jsx` |
| 3 | 1 | `kol-chess/src/insights/OpeningAutopsy.jsx` |
| 3 | 1 | `kol-chess/src/insights/Suggestions.jsx` |
| … | | _11 more_ |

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

From `kol-fxr/src/editor/pages/Library.jsx`:

```jsx
<SectionText variant="kolbox"
            headline="Library"
            menu={<span className="ml-3 truncate text-value text-muted max-md:ml-0 max-md:basis-full max-md:whitespace-normal">Everything the app ships with, by chrome.</span>}
            actions={<TabsRow variant="kolbox" tabs={VIEWS} value={tab} onChange={setTab} className="w-136 max-md:w-full max-md:overflow-x-auto [&>.kol-tabs-tab]:flex-auto max-md:[&>.kol-tabs-tab]:shrink-0" />
```

From `kol-website/apps/web/src/components/sections/blocks/SectionCta.jsx`:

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

From `kol-chess/src/LandingPage.jsx`:

```jsx
<SectionText
          label="BUILT WITH"
          body="React · Vite · KOL design system · chessops · Stockfish 18 · DuckDB-WASM"
          bodyClass="kol-mono-12 text-fg-64"
          gap="gap-1"
        />
```
