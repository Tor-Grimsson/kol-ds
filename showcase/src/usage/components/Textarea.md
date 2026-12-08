# Textarea

- **Package:** `@kolkrabbi/kol-component`
- **Category:** atoms
- **Real-world usages found:** 17 across 16 files in 3 apps
- **Weighted inbound:** 48★ across 16 edges — 16×3★
- **Used in:** kol-branding, kol-chess, kol-fxr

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
| 3 | 1 | `kol-branding/packages/kol-styleguide/src/PrintStudio.jsx` |
| 3 | 1 | `kol-chess/src/lib/PasteGame.jsx` |
| 3 | 1 | `kol-fxr/src/deck/DeckScreen.jsx` |
| 3 | 1 | `kol-fxr/src/editor/compose/inspectors/KineticPanel.jsx` |
| … | | _4 more_ |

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

From `kol-chess/src/lib/PasteGame.jsx`:

```jsx
<Textarea
            value={input}
            onChange={(event) => setInput(event.target.value)}
            rows={6}
            placeholder={'Paste a PGN (chess.com Share → PGN)\nor a chess.com URL of one of your own games'}
          />
```

From `kol-fxr/src/editor/compose/inspectors/KineticPanel.jsx`:

```jsx
<Textarea
              variant="filled" size={cs} rows={2} axis="y"
              value={insts[idx]?.text ?? ''}
              onChange={(e) => patchInstance(idx, { text: e.target.value })}
            />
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

From `kol-branding/apps/brand/src/studiolab/components/brand/import-css-button.jsx`:

```jsx
<Textarea
            value={css}
            onChange={(event) => setCss(event.target.value)}
            aria-label={t("brand.css.label")}
            placeholder={CSS_PLACEHOLDER}
            spellCheck={false}
            className="h-40 font-mono text-xs"
          />
```
