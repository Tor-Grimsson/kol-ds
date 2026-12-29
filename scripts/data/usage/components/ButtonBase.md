# ButtonBase

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Family:** none
- **Tags:** `used-by/kol-chess` `used-by/kol-foundry` `used-by/kol-fxr` `used-by/kol-website`
- **Real-world usages found:** 19 across 15 files in 4 apps
- **Weighted inbound:** 46★ across 15 edges: 1×4★ · 14×3★
- **Used in:** kol-chess, kol-foundry, kol-fxr, kol-website
- **Drawn by:** AppLanding, Badge, Breadcrumb, Button, Calendar, CodeBlock, DemoBar, DetailsOverlay, GlyphMetrics, HomeSections, Input, Item and 23 more, which reach kol-branding, kol-chrome-vcap, kol-hq, kol-mirror, kol-monitor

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
| 3 | 1 | `kol-foundry/tg-tools/kol-typelab/src/lab/views/MarkSheet.jsx` |
| 3 | 1 | `kol-fxr/src/editor/pages/Home.jsx` |
| 3 | 1 | `kol-fxr/src/editor/randomiser/WorkRandomiser.jsx` |
| 3 | 1 | `kol-fxr/src/editor/ui/KeepStrip.jsx` |
| 3 | 1 | `kol-fxr/src/editor/ui/LeftRail.jsx` |
| 3 | 1 | `kol-fxr/src/typelab/GenerateLetter.jsx` |
| … | | _3 more_ |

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

From `kol-fxr/src/editor/pages/Home.jsx`:

```jsx
<ButtonBase ref={glyphRef} aria-label="Folder colour" aria-expanded={inkOpen} onClick={() => setInkOpen((o) => !o)} style={{ color: folder.color }}
            className="flex shrink-0 rounded-control text-surface-on-primary">
            <Icon name={folder.color ? 'folder-solid' : 'folder'} size={40} />
```

From `kol-website/apps/metric/src/dashboard/Behaviours.jsx`:

```jsx
<ButtonBase hover={false} data-plain onClick={() => onFilter({ key: 'event', op: 'eq', value: g.event })} className="relative min-h-8 sm:h-8 text-left">
              {term.on ? (
                <span className="grid sm:grid-cols-2 sm:gap-2 items-center"><span className="sm:truncate text-fg-88">{g.label}</span><Bar share={g.uniques / max} />
```

From `kol-foundry/tg-tools/kol-typelab/src/lab/views/MarkSheet.jsx`:

```jsx
<ButtonBase key={m.name} onClick={() => onPick(m.char)} data-mark={m.name} data-taken={taken(m.char) || undefined}
                  className="flex flex-col gap-1 rounded-lg border border-fg-08 bg-[var(--kol-surface-sunken)] p-2 text-left [--kol-press-hover-border:var(--kol-fg-24)]">
                  <svg viewBox={`${-40} ${-top} ${w + 80} ${h}`} className="h-24 w-full text-fg-96">
                    {[0, xHeight, capHeight].map((y) => <line key={y} x1={-40} x2={w + 40} y1={-y} y2={-y} stroke="var(--kol-fg-12)" strokeWidth={h / 300} />
```

From `kol-chess/src/screens/Games.jsx`:

```jsx
<ButtonBase hover={false} className="block h-12 w-full min-w-0 text-left" onClick={() => openItem(i)} data-open-game
          onMouseEnter={(e) => pointAt(i.game, e)} onMouseLeave={() => setPointed(null)} onFocus={(e) => pointAt(i.game, e)} onBlur={() => setPointed(null)}>
          <GameRow game={i.game} />
```
