# NavRow

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-fxr` `used-by/kol-monitor`
- **Real-world usages found:** 9 across 5 files in 2 apps
- **Weighted inbound:** 16★ across 5 edges: 1×4★ · 4×3★
- **Used in:** kol-fxr, kol-monitor
- **Drawn by:** DeckScreenChrome, DocsArticle, DocsRail, EditBar, EffectBody, EffectChips, EffectSourceCard, FontBar, HomeRail, LeftRail, NavGroup, NavRail and 18 more, which reach kol-chess, kol-chrome-vcap, kol-foundry, kol-hq, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 3 | `kol-fxr/src/tune/TuneMode.jsx` |
| 3 | 2 | `kol-fxr/src/fx/EffectsRail.jsx` |
| 3 | 2 | `kol-fxr/src/fx/SourceRail.jsx` |
| 3 | 1 | `kol-fxr/src/tune/Rules.jsx` |
| 3 | 1 | `kol-monitor/src/pages/StagePage.jsx` |

## Import

```jsx
import { NavRow } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/fx/SourceRail.jsx`:

```jsx
<NavRow key={p.value} size="xs" icon="cube" label={p.label} selected={m.type === 'primitive' && s.primitive === p.value}
                  onClick={() => onPick({ type: 'primitive', src: null, name: p.label }, { primitive: p.value })} data-fx-primitive={p.value} />
```

From `kol-monitor/src/pages/StagePage.jsx`:

```jsx
<NavRow size="xs" key={k} label={stages[k].label} selected={k === stageKey} onClick={() => navigate(`/stage/${k}`)} />
```

From `kol-fxr/src/fx/SourceRail.jsx`:

```jsx
<NavRow key={y.src} size="xs" icon={y.type === 'model' ? 'cube' : y.type === 'video' ? 'video' : 'image'} label={y.name}
                    selected={m.src === y.src} onClick={() => onPick(y)} data-fx-yours />
```

From `kol-fxr/src/fx/EffectsRail.jsx`:

```jsx
<NavRow size="xs" label={effectLabel(fx.effects[0])} selected={sel === 0} onClick={() => setSel(0)} />
```

From `kol-fxr/src/fx/EffectsRail.jsx`:

```jsx
<NavRow size="xs" label={effectLabel(x)} selected={sel === i} onClick={() => setSel(i)} />
```
