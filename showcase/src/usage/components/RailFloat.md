# RailFloat

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Real-world usages found:** 2 across 1 files in 1 apps
- **Weighted inbound:** 3★ across 1 edges — 1×3★
- **Used in:** kol-foundry

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx` |

## Import

```jsx
import { RailFloat } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx`:

```jsx
<RailFloat title="Layers" compact>
            <LabeledControlSection variant="float" rowGap={2}>
              {LAYER_LIST.map(([k, label]) => (
                <LabeledControl key={k} variant="float" horizontal label={label}>
                  <span className="flex w-full justify-end"><ToggleSwitch variant="float" checked={!!layers[k]} onChange={() => toggleLayer(k)} aria-label={label} data-layer={k} />
```

From `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx`:

```jsx
<RailFloat title="Timeline" kind={`${tracks.length} ${tracks.length === 1 ? 'track' : 'tracks'}`} width="100%" compact>
      {tracks.length === 0
        ? <RailHint>Nothing moves yet. Open Animate in Properties and key a parameter at two places on the timeline.</RailHint>
        : <TimelineDock className="!border-0 !bg-transparent !px-0" tracks={tracks} t={t} onSeek={setT}
            onChange={(id, keys) => setMotion((m) => ({ ...m, tracks: m.tracks.map((x) => (x.id === id ? { ...x, keys } : x)) }))} />
```
