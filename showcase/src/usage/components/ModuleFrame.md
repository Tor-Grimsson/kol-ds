# ModuleFrame

- **Package:** `@kolkrabbi/kol-hardware`
- **Category:** frames
- **Family:** Hardware
- **Tags:** `family/hardware` `used-by/kol-fxr` `used-by/kol-monitor`
- **Real-world usages found:** 3 across 3 files in 2 apps
- **Weighted inbound:** 9★ across 3 edges — 3×3★
- **Used in:** kol-fxr, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/monitor/modules/utility/Module.jsx` |
| 3 | 1 | `kol-monitor/src/modules/utility/Module.jsx` |
| 3 | 1 | `kol-monitor/src/stage/StageParams.jsx` |

## Import

```jsx
import { ModuleFrame } from '@kolkrabbi/kol-hardware'
```

## Real usage

From `kol-fxr/src/monitor/modules/utility/Module.jsx`:

```jsx
<ModuleFrame powered={power} editMode={editCtx?.editMode} onRemove={editCtx?.onRemove} {...props} />
```

From `kol-monitor/src/stage/StageParams.jsx`:

```jsx
<ModuleFrame label="stage cv">
        <div className="flex h-full justify-around">
          {marks.map(m => (
            <div key={markKey(m)} className="flex h-full flex-col items-center" style={{ width: hpToPx(FADER_HP) }}>
              <div className="flex flex-1 items-stretch py-4">
                <Fader
                  value={values[markKey(m)] ?? m.value ?? 0}
                  onChange={v => setValues(prev => ({ ...prev, [markKey(m)]: v }))}
                  min={m.min ?? 0}
                  max={m.max ?? 100}
                  direction="vertical"
                  height="100%"
                />
```
