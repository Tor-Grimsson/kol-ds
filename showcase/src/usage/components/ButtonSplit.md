# ButtonSplit

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Real-world usages found:** 9 across 9 files in 1 apps
- **Weighted inbound:** 27★ across 9 edges — 9×3★
- **Used in:** kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/deck/DeckScreen.jsx` |
| 3 | 1 | `kol-fxr/src/editor/mobile/screens/ScreenLanding.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/frame/ToolRail.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/properties/parts.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/windows/WindowOutput.jsx` |
| 3 | 1 | `kol-fxr/src/editor/ui/RightRail.jsx` |
| 3 | 1 | `kol-fxr/src/tune/TunerScreen.jsx` |
| 3 | 1 | `kol-fxr/src/typelab/TypeScreen.jsx` |
| 3 | 1 | `kol-fxr/src/writer/Writer.jsx` |

## Import

```jsx
import { ButtonSplit } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/shell/frame/ToolRail.jsx`:

```jsx
<ButtonSplit key={t.id} variant="kolbox" iconOnly={icon} aria-label={label} pressed={active} onClick={arm}
                tooltip={kbd ? <>{label}<KbdKeys variant="kolbox" size="sm" keys={kbd} className="ml-2" />
```

From `kol-fxr/src/editor/ui/RightRail.jsx`:

```jsx
<ButtonSplit variant="action" iconOnly="play" iconSize={32} aria-label={preview} tooltip={preview} onClick={onPreview} menuLabel={`${preview} options`}
              onSelect={(r) => r.run?.()} groups={[[{ label: preview, icon: 'play', check: true, run: onPreview }]]}
              {...(play && { 'aria-label': lastLabel, tooltip: lastLabel, menuLabel: 'Play options', onClick: () => runPlay(last), onSelect: (r) => runPlay(r.value), groups: playGroups(last) })} />
```

From `kol-fxr/src/editor/mobile/screens/ScreenLanding.jsx`:

```jsx
<ButtonSplit variant="action" filled iconOnly="play" iconSize={32} aria-label="Open" tooltip="Open" onClick={() => api.current?.open()} menuLabel="Show" onSelect={(r) => r.run?.()} groups={menu} />
```

From `kol-fxr/src/editor/shell/properties/parts.jsx`:

```jsx
<ButtonSplit variant="action" iconOnly={icon} size="sm" aria-label={label} tooltip={reason ?? label} menuLabel={menuLabel} menuOpen={open} disabled={!!reason} onClick={onClick} onMenu={onMenu} />
```

From `kol-fxr/src/deck/DeckScreen.jsx`:

```jsx
<ButtonSplit variant="kolbox" tone="ghost" menuLabel="Project menu" aria-expanded={fileOpen}
            onClick={() => setFileOpen((o) => !o)} onMenu={() => setFileOpen((o) => !o)}
            className={`min-w-0 [&>button]:px-[5px]! [&>button:first-child]:min-w-0 ${fileOpen ? 'is-open' : ''}`}>
            <span className="truncate">{deck.name}</span>
          </ButtonSplit>
        </span>
      )}
      subtitle={<span role="status" className="flex items-center gap-1">{failed ? 'Not saved' : saved ? <><Icon name="check" size={14} />
```
