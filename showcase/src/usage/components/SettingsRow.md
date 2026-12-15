# SettingsRow

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-chess` `used-by/kol-fxr` `used-by/kol-monitor`
- **Real-world usages found:** 11 across 4 files in 3 apps
- **Weighted inbound:** 13★ across 4 edges — 1×4★ · 3×3★
- **Used in:** kol-chess, kol-fxr, kol-monitor
- **Drawn by:** SettingsSections, SettingsShortcuts, ShortcutsOverlay, which reach kol-atlas, kol-branding, kol-hq, kol-mirror, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 8 | `kol-monitor/src/pages/StagePage.jsx` |
| 3 | 1 | `kol-chess/src/SettingsPage.jsx` |
| 3 | 1 | `kol-fxr/src/editor/params/rolls.jsx` |
| 3 | 1 | `kol-monitor/src/stage/StageParams.jsx` |

## Import

```jsx
import { SettingsRow } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-chess/src/SettingsPage.jsx`:

```jsx
<SettingsRow key={keys} label={keys} align="fill">
                {/* kol-mono, not kol-helper: these sentences wrap on a phone,
                    and helper is line-height-1 single-line chrome — the type
                    fault line. */}
                <span className="kol-mono-12 text-fg-64">{what}</span>
              </SettingsRow>
            ))}
          </LabeledControlSection>
        )
      }
    />
```

From `kol-monitor/src/pages/StagePage.jsx`:

```jsx
<SettingsRow label="Stage" align="fill">
            <Dropdown
              options={STAGE_KEYS.map(k => ({ value: k, label: stages[k].label }))}
              value={stages[stageKey] ? stageKey : undefined}
              onChange={k => navigate(`/stage/${k}`)}
              variant="grey"
            />
```

From `kol-fxr/src/editor/params/rolls.jsx`:

```jsx
<SettingsRow label="Seed" align="fill" labelWidth={RAIL_LABEL_W}>{field}</SettingsRow>
```

From `kol-monitor/src/pages/StagePage.jsx`:

```jsx
<SettingsRow label="Save">
            <Button tone="grey" size="sm" onClick={saveStage}>Save to library</Button>
          </SettingsRow>
          <SettingsRow label="Running" hint="Space">
            <SettingsSwitch on={allEnabled} onChange={toggleAll} label="Running" />
```

From `kol-monitor/src/pages/StagePage.jsx`:

```jsx
<SettingsRow label="Running" hint="Space">
            <SettingsSwitch on={allEnabled} onChange={toggleAll} label="Running" />
```
