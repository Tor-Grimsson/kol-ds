# ButtonGroup

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-branding` `used-by/kol-foundry` `used-by/kol-fxr` `used-by/kol-website`
- **Origin:** `kol-monorepo/packages/ui/src/molecules/ButtonGroup.jsx#L1-L51`
- **Real-world usages found:** 35 across 20 files in 4 apps
- **Weighted inbound:** 62★ across 20 edges — 2×4★ · 18×3★
- **Used in:** kol-branding, kol-foundry, kol-fxr, kol-website
- **Drawn by:** AlignmentGrid, BrowseBar, BrowseControls, CompareGrid, EditBar, EffectBody, EffectChips, EffectSourceCard, EndPointSelect, EnvelopeGenerator, EnvelopeModeToggle, FontBar and 41 more, which reach kol-atlas, kol-hq, kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 4 | 9 | `kol-foundry/tg-tools/kol-typelab/src/pages/Workspace.jsx` |
| 4 | 3 | `kol-fxr/src/editor/labs/Generative.jsx` |
| 3 | 2 | `kol-branding/packages/kol-deck/src/SlideInspector.jsx` |
| 3 | 2 | `kol-fxr/src/editor/shell/Properties.jsx` |
| 3 | 2 | `kol-fxr/src/editor/shell/properties/Effects.jsx` |
| 3 | 2 | `kol-fxr/src/editor/shell/properties/Typography.jsx` |
| 3 | 2 | `kol-website/apps/web/src/components/sections/foundry/FoundryNextKolbox.jsx` |
| 3 | 1 | `kol-branding/packages/kol-resume/src/components/LangToggle.jsx` |
| 3 | 1 | `kol-branding/packages/kol-resume/src/pages/CoverLetter.jsx` |
| 3 | 1 | `kol-fxr/src/editor/labs/Generate.jsx` |
| 3 | 1 | `kol-fxr/src/editor/labs/Params.jsx` |
| 3 | 1 | `kol-fxr/src/editor/shell/properties/AutoLayout.jsx` |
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

From `kol-fxr/src/editor/labs/Generate.jsx`:

```jsx
<ButtonGroup layout="wrap">
          <Button tone="accent" className="flex-1" onClick={roll}>Randomize</Button>
          <Button onClick={reset}>Reset</Button>
        </ButtonGroup>
      </LabeledControlSection>
    </>
```

From `kol-website/apps/foundry/src/TypefacePageNext.jsx`:

```jsx
<ButtonGroup layout="joined" variant="icons" tone="sunken"
                      options={['left', 'center', 'right'].map((a) => ({ icon: `text-align-${a}`, ariaLabel: `Align ${a}`, pressed: align === a, onPress: () => setAlign(a) }))} />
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
