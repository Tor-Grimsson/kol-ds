# Textarea

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-branding` `used-by/kol-chess` `used-by/kol-fxr` `used-by/kol-website`
- **Real-world usages found:** 16 across 15 files in 4 apps
- **Weighted inbound:** 45★ across 15 edges: 15×3★
- **Used in:** kol-branding, kol-chess, kol-fxr, kol-website
- **Drawn by:** AppItemMenuProvider, DeckScreenChrome, DocumentEditor, KineticPanel, Questionnaire, RailFile, RailFileDetails, RailFileImages, RailFileInfo, which reach kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-branding/apps/brand/src/studiolab/components/guidelines/guideline-mission-panel.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/accessibility/a11y-type-panel.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/brand/fields/brand-identity-fields.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/brand/import-css-button.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/colors/palette-import-dialog.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/guidelines/guideline-voice-panel.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/logo/logo-editor-panel.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/studiolab/components/svg/svg-document-panel.jsx` |
| 3 | 1 | `kol-chess/src/chess/apparatus/GamePaste.jsx` |
| 3 | 1 | `kol-fxr/src/editor/labs/Params.jsx` |
| 3 | 1 | `kol-fxr/src/morfx/MorfxScreen.jsx` |
| 3 | 1 | `kol-fxr/src/typelab/RailSections.jsx` |
| … | | _3 more_ |

## Import

```jsx
import { Textarea } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/apps/brand/src/studiolab/components/accessibility/a11y-type-panel.jsx`:

```jsx
<Textarea
          id="a11y-sample"
          value={sample}
          onChange={(event) => setSample(event.target.value)}
          className="min-h-28"
        />
```

From `kol-chess/src/chess/apparatus/GamePaste.jsx`:

```jsx
<Textarea
        value={input}
        onChange={(event) => setInput(event.target.value)}
        rows={6}
        placeholder={'Paste a PGN (chess.com Share → PGN)\nor a chess.com URL of one of your own games'}
      />
```

From `kol-fxr/src/editor/labs/Params.jsx`:

```jsx
<Textarea
          rows={p.rows ?? 2}
          aria-label={p.label}
          value={value ?? ''}
          placeholder={p.placeholder}
          onChange={(e) => setProp(p.key, e.target.value)}
        />
```

From `kol-website/apps/foundry/src/pages/InfoPage.jsx`:

```jsx
<Textarea name="message" placeholder="Message*" aria-label="Message" required rows={4} />
```

From `kol-branding/apps/brand/src/studiolab/components/brand/fields/brand-identity-fields.jsx`:

```jsx
<Textarea
          id="brand-description"
          value={profile.description}
          maxLength={240}
          onChange={(event) => updateProfile({ description: event.target.value })}
          className="min-h-16"
        />
```
