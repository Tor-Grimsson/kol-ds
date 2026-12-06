# SettingsRow

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Real-world usages found:** 18 across 6 files in 3 apps
- **Weighted inbound:** 20★ across 6 edges — 2×4★ · 4×3★
- **Used in:** kol-chess, kol-fxr, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 8 | `kol-monitor/src/pages/StagePage.jsx` |
| 4 | 5 | `kol-fxr/src/editor/compose/inspectors/KineticPanel.jsx` |
| 3 | 2 | `kol-fxr/src/editor/params/RollScopesDialog.jsx` |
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

From `kol-fxr/src/editor/compose/inspectors/KineticPanel.jsx`:

```jsx
<SettingsRow label="Theme" align="fill" labelWidth={RAIL_LABEL_W}>
              <Dropdown
                variant="subtle" size={cs} className="w-full"
                options={THEME_OPTIONS}
                value={layer.themeId ?? DEFAULT_THEME}
                onChange={(id) => applyTheme(id, !!layer.themeInvert)}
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

From `kol-fxr/src/editor/compose/inspectors/KineticPanel.jsx`:

```jsx
<SettingsRow label="Invert" align="fill" labelWidth={RAIL_LABEL_W}>
              <ButtonGroup layout="joined" size={cs} className="w-full"
                options={[{ value: 'off', label: 'Off' }, { value: 'on', label: 'On' }]}
                value={layer.themeInvert ? 'on' : 'off'}
                onChange={(v) => applyTheme(layer.themeId ?? DEFAULT_THEME, v === 'on')}
              />
```

From `kol-fxr/src/editor/compose/inspectors/KineticPanel.jsx`:

```jsx
<SettingsRow label={k.label} align="fill" labelWidth={RAIL_LABEL_W}>
        <Dropdown variant="subtle" size={cs} className="w-full" options={knobOptions(k, comp, idx)} value={value} onChange={write} />
```
