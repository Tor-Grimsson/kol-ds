# ButtonGroup

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-branding` `used-by/kol-foundry` `used-by/kol-fxr` `used-by/kol-mirror` `used-by/kol-website`
- **Origin:** `kol-monorepo/packages/ui/src/molecules/ButtonGroup.jsx#L1-L51`
- **Real-world usages found:** 34 across 20 files in 5 apps
- **Weighted inbound:** 62★ across 20 edges: 2×4★ · 18×3★
- **Used in:** kol-branding, kol-foundry, kol-fxr, kol-mirror, kol-website
- **Drawn by:** AlignmentGrid, EffectBody, EffectChips, EffectSourceCard, KineticPanel, MediaInspector, PaletteGenerator, PhoneButton, PhoneTopBar, RailAct, RailAlignment, RailAppearance and 19 more, which reach kol-chess, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 9 | `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx` |
| 4 | 3 | `kol-fxr/src/editor/labs/Generative.jsx` |
| 3 | 2 | `kol-branding/apps/brand/src/deck/SlideInspector.jsx` |
| 3 | 2 | `kol-fxr/src/editor/shell/Properties.jsx` |
| 3 | 2 | `kol-fxr/src/editor/shell/properties/Effects.jsx` |
| 3 | 2 | `kol-fxr/src/editor/shell/properties/Typography.jsx` |
| 3 | 1 | `kol-branding/packages/kol-resume/src/components/LangToggle.jsx` |
| 3 | 1 | `kol-branding/packages/kol-resume/src/pages/CoverLetter.jsx` |
| 3 | 1 | `kol-fxr/src/editor/labs/Generate.jsx` |
| 3 | 1 | `kol-fxr/src/editor/labs/Params.jsx` |
| 3 | 1 | `kol-fxr/src/editor/labs/PictureRow.jsx` |
| 3 | 1 | `kol-fxr/src/editor/labs/Rolls.jsx` |
| … | | _8 more_ |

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
      size="xs"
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
<ButtonGroup key="actions" align="left">
        <Button iconLeft="shuffle" onClick={randomise}>Randomise</Button>
        <Button iconLeft="rotate-left" onClick={() => setParams(defaults())}>Reset</Button>
      </ButtonGroup>
    ),
    shows('lock') && row(target ? `Lock ${target}` : 'Lock a letter', end(<Switch size="sm" checked={lockOn} disabled={!target} onChange={toggleLock} aria-label="Lock the edited letter" />
```

From `kol-fxr/src/editor/labs/Generate.jsx`:

```jsx
<ButtonGroup wrap>
          <Button variant="accent" className="flex-1" onClick={roll}>Randomize</Button>
          <Button onClick={reset}>Reset</Button>
        </ButtonGroup>
      </LabeledControlSection>
    </>
```

From `kol-mirror/src/components/hall-of-mirrors/PatchTableOverlay.jsx`:

```jsx
<ButtonGroup columns={1} className="mt-2">
            <Button size="sm" disabled={!canAdd} onClick={add}>Add cable</Button>
          </ButtonGroup>
```

From `kol-website/apps/foundry/src-c/components/foundry/FoundryTypefaceDetails.jsx`:

```jsx
<ButtonGroup align="center">
      <Button variant="accent">Download Font</Button>
      <Button variant="outline">View Specimen</Button>
    </ButtonGroup>
  ) : actions
  return (
    <section className={`w-full py-12 lg:py-16 ${className}`.trim()}>
      <div className="max-w-[var(--kol-container-max)] mx-auto flex flex-col gap-8">
        <SpecimenSectionHeader label={label} icon={icon} size="md" showDropdown={false} />
```
