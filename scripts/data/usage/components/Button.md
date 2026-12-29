# Button

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-branding` `used-by/kol-chess` `used-by/kol-chrome-vcap` `used-by/kol-foundry` `used-by/kol-fxr` `used-by/kol-hq` `used-by/kol-mirror` `used-by/kol-monitor` `used-by/kol-website`
- **Origin:** `kol-theme 0.299.0 kol-components-molecules.css:34-38`
- **Real-world usages found:** 687 across 267 files in 9 apps
- **Weighted inbound:** 905★ across 267 edges: 18×5★ · 68×4★ · 181×3★
- **Used in:** kol-branding, kol-chess, kol-chrome-vcap, kol-foundry, kol-fxr, kol-hq, kol-mirror, kol-monitor, kol-website
- **Drawn by:** AccountForm, Alert, AlertDialog, AppItemMenuProvider, AppLanding, AudioTile, Bezier, BrowserTopBar, ButtonExpand, ButtonGroup, ButtonSplit, Calendar and 220 more

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 5 | 8 | `kol-branding/apps/brand/src/studiolab/components/export/asset-exports.jsx` |
| 5 | 8 | `kol-branding/apps/brand/src/studiolab/components/export/brand-asset-exports.jsx` |
| 5 | 8 | `kol-branding/apps/brand/src/studiolab/components/social/social-export-panel.jsx` |
| 5 | 7 | `kol-foundry/tg-media/repos/typelab-ref/prototypo/stories/Button.story.js` |
| 5 | 7 | `kol-foundry/tg-tools/kol-typelab/_ref/prototypo/stories/Button.story.js` |
| 5 | 4 | `kol-branding/apps/brand/src/studiolab/components/backgrounds/background-output.jsx` |
| 5 | 4 | `kol-branding/apps/brand/src/studiolab/components/export/token-output.jsx` |
| 5 | 4 | `kol-branding/apps/brand/src/studiolab/components/guidelines/guideline-export-panel.jsx` |
| 5 | 3 | `kol-branding/apps/brand/src/studiolab/components/effects/shadow-controls.jsx` |
| 5 | 3 | `kol-branding/apps/brand/src/studiolab/components/social/social-pack-picker.jsx` |
| 5 | 3 | `kol-branding/apps/brand/src/studiolab/components/typography/specimen-preview.jsx` |
| 5 | 3 | `kol-chess/src/chess/apparatus/NotationPanel.jsx` |
| … | | _255 more_ |

## Import

```jsx
import { Button } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/apps/brand/src/deck/DeckEditor.jsx`:

```jsx
<Button size="xs" variant="ghost" iconLeft="chevron-left" onClick={onClose}>Decks</Button>}
          <ToggleGroup track ariaLabel="Edit or lock" value={locked ? 'lock' : 'edit'} onChange={(v) => setLocked(v === 'lock')}
            options={[{ value: 'edit', ariaLabel: 'Edit', icon: 'pen-nib' }, { value: 'lock', ariaLabel: 'Lock', icon: 'lock' }]} />
```

From `kol-branding/apps/brand/src/deck/DeckEditor.jsx`:

```jsx
<Button size="xs" disabled={!dirty} onClick={() => save().catch(() => {})}>Save</Button>
        </div>
      </div>

      <div ref={stageRef} className="mt-4 mx-auto w-full"
        style={{ maxWidth: `calc((100vh - ${stageTop + RAIL_H + STAGE_GUTTER}px) * 16 / 9)` }}>
        {slide ? (locked
          ? <SlideThumb doc={slide.doc} />
```

From `kol-branding/apps/brand/src/deck/DeckFile.jsx`:

```jsx
<Button size="xs" variant="ghost" iconLeft="folder" disabled={!!busy} onClick={() => fileRef.current?.click()}>{label('import', 'Open deck file', 'Reading')}</Button>
            <span className="kol-mono-10 text-fg-48">Replaces the slides in the editor.</span>
          </div>
          <input ref={fileRef} type="file" accept="application/json,.json" hidden
            onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ''; if (f) importJson(f) }} />
```

From `kol-branding/apps/brand/src/deck/DeckSettings.jsx`:

```jsx
<Button size="xs" variant="ghost" onClick={onClose}>Cancel</Button>
          <Button size="xs" onClick={() => onApply?.({ name, date, background })}>Apply to deck</Button>
        </div>
      )}>

      <LabeledControlSection label="Identity">
          <LabeledControl label="Deck name">
            <Input size="xs" className="w-full" value={name} onChange={(e) => setName(e.target.value)} />
```

From `kol-branding/apps/brand/src/deck/DeckSettings.jsx`:

```jsx
<Button size="xs" onClick={() => onApply?.({ name, date, background })}>Apply to deck</Button>
        </div>
      )}>

      <LabeledControlSection label="Identity">
          <LabeledControl label="Deck name">
            <Input size="xs" className="w-full" value={name} onChange={(e) => setName(e.target.value)} />
```
