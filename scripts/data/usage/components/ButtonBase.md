# ButtonBase

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Family:** none
- **Tags:** `used-by/kol-chess` `used-by/kol-fxr` `used-by/kol-website`
- **Real-world usages found:** 18 across 14 files in 3 apps
- **Weighted inbound:** 43★ across 14 edges: 1×4★ · 13×3★
- **Used in:** kol-chess, kol-fxr, kol-website
- **Drawn by:** AppLanding, Badge, Breadcrumb, Button, Calendar, CodeBlock, DemoBar, DetailsOverlay, GlyphMetrics, HomePhone, Input, Item and 30 more, which reach kol-branding, kol-foundry, kol-hq, kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 3 | `kol-website/apps/metric/src/dashboard/Dashboard.jsx` |
| 3 | 2 | `kol-chess/src/screens/Home.jsx` |
| 3 | 2 | `kol-website/apps/metric/src/dashboard/Behaviours.jsx` |
| 3 | 1 | `kol-chess/src/chess/apparatus/ChessExploreRow.jsx` |
| 3 | 1 | `kol-chess/src/chess/apparatus/ChessGameCardFull.jsx` |
| 3 | 1 | `kol-chess/src/screens/Games.jsx` |
| 3 | 1 | `kol-fxr/src/editor/mobile/screens/DevMobile.jsx` |
| 3 | 1 | `kol-fxr/src/editor/pages/Home.jsx` |
| 3 | 1 | `kol-fxr/src/editor/ui/KeepStrip.jsx` |
| 3 | 1 | `kol-fxr/src/editor/ui/LeftRail.jsx` |
| 3 | 1 | `kol-fxr/src/typelab/GenerateLetter.jsx` |
| 3 | 1 | `kol-website/apps/metric/src/dashboard/AppsCard.jsx` |
| … | | _2 more_ |

## Import

```jsx
import { ButtonBase } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-chess/src/chess/apparatus/ChessGameCardFull.jsx`:

```jsx
<ButtonBase hover={false} onClick={onClick} aria-label={`Open ${white?.name} vs ${black?.name}`} className="block size-32 shrink-0 overflow-hidden rounded-(--kol-radius-4) after:absolute after:inset-0 @max-xl:row-span-3 @max-xl:size-28" data-board-thumb data-type-free data-field="board">
          <ChessBoard fen={fen ?? undefined} size="fluid" orientation={orientation} pieceSet={pieceSet} boardTheme={boardTheme} coordinates="off" />
```

From `kol-fxr/src/editor/mobile/screens/DevMobile.jsx`:

```jsx
<ButtonBase className="w-[350px]">Sign up</ButtonBase>
        <Button size="lg" variant="accent" className="w-[312px]">Got it</Button>
        <Button size="lg" variant="secondary">Done</Button>
      </Part>
      <Part name="Button iconOnly, radius full" className="flex gap-4 px-4">
        <Button iconOnly="plus" iconSize={20} radius="full" aria-label="Create" className="size-11" />
```

From `kol-website/apps/metric/src/dashboard/Behaviours.jsx`:

```jsx
<ButtonBase hover={false} data-plain onClick={() => onFilter({ key: 'event', op: 'eq', value: g.event })} className="relative min-h-8 sm:h-8 text-left">
              {term.on ? (
                <span className="grid sm:grid-cols-2 sm:gap-2 items-center"><span className="sm:truncate text-fg-88">{g.label}</span><Bar share={g.uniques / max} />
```

From `kol-chess/src/screens/Games.jsx`:

```jsx
<ButtonBase hover={false} className="block h-12 w-full min-w-0 text-left" onClick={() => openItem(i)} data-open-game
          onMouseEnter={(e) => pointAt(i.game, e)} onMouseLeave={() => setPointed(null)} onFocus={(e) => pointAt(i.game, e)} onBlur={() => setPointed(null)}>
          <GameRow game={i.game} />
```

From `kol-chess/src/screens/Home.jsx`:

```jsx
<ButtonBase hover={false} key={g.id} className="flex min-w-0 flex-col gap-2 text-left" onClick={() => load(g)}>
                        <GameBoard game={g} className="w-full" />
```
