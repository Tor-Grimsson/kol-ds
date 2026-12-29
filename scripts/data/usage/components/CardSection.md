# CardSection

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** none
- **Tags:** `used-by/kol-chess`
- **Real-world usages found:** 4 across 1 files in 1 apps
- **Weighted inbound:** 4★ across 1 edges: 1×4★
- **Used in:** kol-chess
- **Drawn by:** HomeSections, which reach kol-fxr, kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 4 | `kol-chess/src/screens/Home.jsx` |

## Import

```jsx
import { CardSection } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-chess/src/screens/Home.jsx`:

```jsx
<CardSection title="Your games" action={<Badge size="sm">{all.length.toLocaleString('en')}</Badge>}>
                  <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
                    {recent.map((g) => (
                      <ButtonBase hover={false} key={g.id} className="flex min-w-0 flex-col gap-2 text-left" onClick={() => load(g)}>
                        <GameBoard game={g} className="w-full" />
```

From `kol-chess/src/screens/Home.jsx`:

```jsx
<CardSection title="Game history">
                  <Table variant="list" columns={columns} rows={history} onOpen={load} />
```

From `kol-chess/src/screens/Home.jsx`:

```jsx
<CardSection title="Stats" action={<Button iconOnly="chevron-right" aria-label="Statistics" onClick={() => go('stats')} />
```

From `kol-chess/src/screens/Home.jsx`:

```jsx
<CardSection>
                  <div className="@container">
                  <div className="grid grid-cols-3 gap-6 @2xl:grid-cols-[240px_repeat(3,minmax(0,1fr))]">
                    <div className="col-span-3 flex flex-col gap-3 @2xl:col-span-1">
                      <Text as="h2" variant="title" ink="emphasis">Play</Text>
                      <ToggleGroup ariaLabel="Time control" options={CONTROLS.map((id) => ({ value: id, label: id }))} value={control} onChange={setControl} />
```
