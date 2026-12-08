# Card

- **Package:** `@kolkrabbi/kol-dashboards`
- **Category:** cards
- **Real-world usages found:** 45 across 17 files in 6 apps
- **Weighted inbound:** 59★ across 17 edges — 1×5★ · 6×4★ · 10×3★
- **Used in:** kol-atlas, kol-branding, kol-chess, kol-foundry, kol-fxr, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 5 | 3 | `kol-fxr/src/typelab/canvas/Cards.jsx` |
| 4 | 9 | `kol-website/apps/metric/src/dashboard/Sections11.jsx` |
| 4 | 8 | `kol-atlas/apps/website/src/site/dashboard/screens.jsx` |
| 4 | 4 | `kol-atlas/apps/website/src/site/dashboard/layouts.jsx` |
| 4 | 3 | `kol-atlas/apps/website/src/site/dashboard/Overview.jsx` |
| 4 | 3 | `kol-chess/src/database/LearnTab.jsx` |
| 4 | 3 | `kol-website/apps/metric/src/dashboard/Cards.jsx` |
| 3 | 2 | `kol-atlas/apps/website/src/site/pages/Parts.jsx` |
| 3 | 2 | `kol-foundry/tg-tools/kol-typelab/src/pages/Home.jsx` |
| 3 | 1 | `kol-atlas/apps/website/src/site/pages/About.jsx` |
| 3 | 1 | `kol-atlas/apps/website/src/site/pages/LatestPosts.jsx` |
| 3 | 1 | `kol-branding/packages/kol-resume/src/pages/Portfolio.jsx` |
| … | | _5 more_ |

## Import

```jsx
import { Card } from '@kolkrabbi/kol-dashboards'
```

## Real usage

From `kol-atlas/apps/website/src/site/dashboard/layouts.jsx`:

```jsx
<Card title={title}>
          <form noValidate onSubmit={send} className="flex flex-col gap-5">
            {lead && <p className="m-0 t-text-t5 text-ink-body">{lead}</p>}
            <div className="grid gap-5 sm:grid-cols-2">
              {fields.map((f) => <div key={f.key} className={f.type === 'checks' || f.type === 'toggle' || f.wide ? 'sm:col-span-2' : ''}><FormField f={f} value={v[f.key]} disabled={busy} onChange={(x) => setV({ ...v, [f.key]: x })} />
```

From `kol-branding/packages/kol-resume/src/pages/Portfolio.jsx`:

```jsx
<Card to={preview ? p.work : `/portfolio/${p.id}`} className="group flex flex-col h-full">
              {/* Image / placeholder — drop a real shot at p.image to replace */}
              <div className="aspect-[4/3] overflow-hidden bg-fg-04 mb-3 flex items-center justify-center">
                {p.image ? (
                  <img src={p.image} alt={p.title} className="w-full h-full object-cover" />
```

From `kol-foundry/tg-tools/kol-typelab/src/pages/Home.jsx`:

```jsx
<Card key={p.id} title={p.name} sub={section === 'trash' ? 'In trash, open to restore' : agoShort(p.updated)} star onClick={() => open(p)}>
                  <Specimen data-project={p.id} text={specimenText(p)} params={p.params} locks={p.locks} overrides={p.overrides} className="h-[100px] max-w-[270px] text-oq-96" data-card-specimen={specimenText(p)} />
```

From `kol-fxr/src/typelab/canvas/Cards.jsx`:

```jsx
<Card data-letter-card={ch}>
      <span className="flex gap-2"><span data-v="name">{ch}</span><span className="text-muted" data-v="code">{codeOf(ch)}</span></span>
      <span className="flex gap-3"><Cell k="LSB" v={n(lsb)} />
```

From `kol-website/apps/metric/src/dashboard/Sections11.jsx`:

```jsx
<Card className="h-full" tabs={[{ key: 'recent', label: 'Recent' }, { key: 'projects', label: 'By project' }, { key: 'failed', label: 'Failed' }]} tab={tab} onTab={setTab}
          footRight={<><span>Vercel</span><span>30 days</span></>
```
