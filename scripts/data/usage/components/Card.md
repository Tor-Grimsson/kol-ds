# Card

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Dashboard
- **Tags:** `family/dashboard` `used-by/kol-branding` `used-by/kol-chess` `used-by/kol-foundry` `used-by/kol-fxr` `used-by/kol-monitor` `used-by/kol-website`
- **Real-world usages found:** 45 across 18 files in 6 apps
- **Weighted inbound:** 58★ across 18 edges: 4×4★ · 14×3★
- **Used in:** kol-branding, kol-chess, kol-foundry, kol-fxr, kol-monitor, kol-website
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
| 3 | 1 | `kol-fxr/src/editor/app/CardGate.jsx` |
| 3 | 1 | `kol-monitor/src/docs/ModuleCards.jsx` |
| 3 | 1 | `kol-monitor/src/docs/PatchBlock.jsx` |
| 3 | 1 | `kol-website/apps/foundry/src/FoundryNextHome.jsx` |
| 3 | 1 | `kol-website/apps/foundry/src-a/FoundryNextHome.jsx` |
| … | | _6 more_ |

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

From `kol-fxr/src/editor/app/CardGate.jsx`:

```jsx
<Card role="dialog" aria-label={title} className="w-full max-w-sm" title={title}
        description={upright ? 'Turn the tablet on its side' : `Needs a window at least ${width} wide`}>
```

From `kol-monitor/src/docs/ModuleCards.jsx`:

```jsx
<Card size="sm" title={label} className="h-full" media={(
            <div className="aspect-square p-4"><img src={PICTURES[`module-${type}.png`]} alt="" loading="lazy" className="size-full object-contain" />
```
