# StatusBar

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Real-world usages found:** 3 across 3 files in 2 apps
- **Weighted inbound:** 9★ across 3 edges — 3×3★
- **Used in:** kol-fxr, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-fxr/src/typelab/views/CodeEditor.jsx` |
| 3 | 1 | `kol-fxr/src/writer/Writer.jsx` |
| 3 | 1 | `kol-website/apps/record/src/folio/FolioWrite.jsx` |

## Import

```jsx
import { StatusBar } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/writer/Writer.jsx`:

```jsx
<StatusBar left={`${m.stats.words} words      ${m.stats.chars} characters      ${m.stats.lines} ${isRich ? 'paragraphs' : 'lines'}`}>
            {kindOf(format) === 'code' && <Dropdown variant="kolbox" tone="grey" size="xs" ariaLabel="Language" value={isMd ? 'md' : ext} disabled={!canConvert} onChange={(e) => convertTo('code', e)} options={LANGUAGES.map(([value, label]) => ({ value, label }))} />
```

From `kol-website/apps/record/src/folio/FolioWrite.jsx`:

```jsx
<StatusBar left={`${m.stats.words} words      ${m.stats.chars} characters      ${m.stats.lines} ${isRich ? 'paragraphs' : 'lines'}`}>
        <span title={canConvert ? 'Change the format' : 'A library Markdown file stays Markdown'}>
          <Choice label="Format" align="bottom-right" value={kindOf(format)} disabled={!canConvert} onChange={convertTo} options={FORMATS} />
```

From `kol-fxr/src/typelab/views/CodeEditor.jsx`:

```jsx
<StatusBar left={draft == null ? 'Recipe live, follows the parameters' : 'Edited, the recipe is not parsed yet'} />
```
