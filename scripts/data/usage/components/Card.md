# Card

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Dashboard
- **Tags:** `family/dashboard` `used-by/kol-branding` `used-by/kol-chess` `used-by/kol-foundry` `used-by/kol-website`
- **Real-world usages found:** 43 across 16 files in 4 apps
- **Weighted inbound:** 52★ across 16 edges: 4×4★ · 12×3★
- **Used in:** kol-branding, kol-chess, kol-foundry, kol-website
- **Drawn by:** Behaviours, ChartHead

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 11 | `kol-website/apps/metric/src/dashboard/Sections11.jsx` |
| 4 | 10 | `kol-chess/src/stats/StatsPage.jsx` |
| 4 | 5 | `kol-website/apps/foundry/src-c/routes/foundry/FoundryInfo.jsx` |
| 4 | 4 | `kol-website/apps/metric/src/dashboard/Cards.jsx` |
| 3 | 2 | `kol-foundry/tg-tools/kol-typelab/src/pages/Home.jsx` |
| 3 | 1 | `kol-branding/packages/kol-resume/src/pages/Portfolio.jsx` |
| 3 | 1 | `kol-chess/src/chess/apparatus/ChessGameCardFull.jsx` |
| 3 | 1 | `kol-website/apps/foundry/src/FoundryNextHome.jsx` |
| 3 | 1 | `kol-website/apps/foundry/src-a/FoundryNextHome.jsx` |
| 3 | 1 | `kol-website/apps/metric/src/dashboard/AppsCard.jsx` |
| 3 | 1 | `kol-website/apps/metric/src/dashboard/Behaviours.jsx` |
| 3 | 1 | `kol-website/apps/metric/src/dashboard/Recap.jsx` |
| … | | _4 more_ |

## Import

```jsx
import { Card } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/packages/kol-resume/src/pages/Portfolio.jsx`:

```jsx
<Card to={preview ? p.work : `/portfolio/${p.id}`} className="group flex flex-col h-full">
              {/* Image / placeholder: drop a real shot at p.image to replace */}
              <div className="aspect-[4/3] overflow-hidden bg-fg-04 mb-3 flex items-center justify-center">
                {p.image ? (
                  <img src={p.image} alt={p.title} className="w-full h-full object-cover" />
```

From `kol-chess/src/stats/StatsPage.jsx`:

```jsx
<Card title={title} className="h-full">
                <div className="flex flex-col pt-2">
                  {rows.map((r) => <Item key={r.key} size="sm" icon={r.icon} title={r.label} description={r.note} actions={<Text variant="title" ink="emphasis" className="tabular-nums">{r.value}</Text>} data-row={r.key} />
```

From `kol-foundry/tg-tools/kol-typelab/src/pages/Home.jsx`:

```jsx
<Card key={p.id} title={p.name} sub={section === 'trash' ? 'In trash, open to restore' : agoShort(p.updated)} star onClick={() => open(p)}>
                  <Specimen data-project={p.id} text={specimenText(p)} params={p.params} locks={p.locks} overrides={p.overrides} className="h-[100px] max-w-[270px] text-oq-96" data-card-specimen={specimenText(p)} />
```

From `kol-website/apps/foundry/src-c/routes/foundry/FoundryInfo.jsx`:

```jsx
<Card>
        <Row label="Typeface">
          <MenuDropdown ariaLabel="Typeface" value={face} onChange={setFace} options={FACES.map((t) => ({ value: t.id, label: t.displayName }))} className="w-full" />
```

From `kol-chess/src/stats/StatsPage.jsx`:

```jsx
<Card title="Results" className="h-full" footLeft={`score ${formatPercent(totals.scorePct)} (draws = ½)`} footRight={`all ${totals.games.toLocaleString()} games`}>
          <div className="pt-6"><ChessResultBar label="Total Games" {...totals} count={totals.games} labels={RESULT_LABEL} />
```
