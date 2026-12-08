# ButtonGroup

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Real-world usages found:** 48 across 30 files in 4 apps
- **Weighted inbound:** 93★ across 30 edges — 3×4★ · 27×3★
- **Used in:** kol-branding, kol-foundry, kol-fxr, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 5 | `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx` |
| 4 | 3 | `kol-fxr/src/deck/DeckSections.jsx` |
| 4 | 3 | `kol-fxr/src/editor/shell/properties/Typography.jsx` |
| 3 | 2 | `kol-branding/packages/kol-deck/src/SlideInspector.jsx` |
| 3 | 2 | `kol-fxr/src/editor/compose/inspectors/KineticPanel.jsx` |
| 3 | 2 | `kol-fxr/src/editor/labs/Generative.jsx` |
| 3 | 2 | `kol-fxr/src/editor/pages/Library.jsx` |
| 3 | 2 | `kol-fxr/src/editor/randomiser/RailRandomiser.jsx` |
| 3 | 2 | `kol-fxr/src/editor/shell/Properties.jsx` |
| 3 | 2 | `kol-fxr/src/editor/shell/properties/Sections.jsx` |
| 3 | 2 | `kol-fxr/src/editor/ui/PopoverStroke.jsx` |
| 3 | 2 | `kol-fxr/src/typelab/LeftBar.jsx` |
| … | | _18 more_ |

## Import

```jsx
import { ButtonGroup } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/packages/kol-resume/src/components/LangToggle.jsx`:

```jsx
<ButtonGroup layout="joined"
      value={readLang(params)}
      onChange={set}
      size="sm"
      ariaLabel="Language"
      options={[
        { value: 'en', label: 'EN' },
        { value: 'is', label: 'IS' },
      ]}
      className={className}
    />
```

From `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx`:

```jsx
<ButtonGroup align="left">
                  <Button variant="float" tone="secondary" size="sm" iconLeft="trash" disabled={!tracks.length} onClick={() => setMotion(newMotion())}>Clear every track</Button>
                </ButtonGroup>
```

From `kol-fxr/src/editor/compose/inspectors/KineticPanel.jsx`:

```jsx
<ButtonGroup layout="joined" size={cs} className="w-full"
                options={[{ value: 'off', label: 'Off' }, { value: 'on', label: 'On' }]}
                value={layer.themeInvert ? 'on' : 'off'}
                onChange={(v) => applyTheme(layer.themeId ?? DEFAULT_THEME, v === 'on')}
              />
```

From `kol-website/apps/web/src/components/foundry/FoundryTypefaceDetails.jsx`:

```jsx
<ButtonGroup align="center">
      <Button tone="primary">Download Font</Button>
      <Button tone="outline">View Specimen</Button>
    </ButtonGroup>
  ) : actions
  return (
    <section className={`w-full py-12 lg:py-16 ${className}`.trim()}>
      <div className="max-w-[var(--kol-container-max)] mx-auto flex flex-col gap-8">
        <SpecimenSectionHeader label={label} icon={icon} size="md" showDropdown={false} />
```

From `kol-branding/packages/kol-resume/src/pages/CoverLetter.jsx`:

```jsx
<ButtonGroup layout="joined"
          value={id}
          onChange={setId}
          options={LETTERS.map((l) => ({ value: l.id, label: l.label }))}
          className="mb-8 max-w-md print:hidden"
        />
```
