# RailFile

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-chess` `used-by/kol-fxr` `used-by/kol-monitor`
- **Real-world usages found:** 5 across 4 files in 3 apps
- **Weighted inbound:** 12★ across 4 edges: 4×3★
- **Used in:** kol-chess, kol-fxr, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-monitor/src/pages/files.jsx` |
| 3 | 1 | `kol-chess/src/screens/Games.jsx` |
| 3 | 1 | `kol-fxr/src/editor/pages/Home.jsx` |
| 3 | 1 | `kol-fxr/src/editor/pages/Library.jsx` |

## Import

```jsx
import { RailFile } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-chess/src/screens/Games.jsx`:

```jsx
<RailFile
            key={railGame.id}
            title="Game"
            file={{
              id: railGame.id,
              name: titleOf(railGame),
              details: [
                { label: 'Opening', value: openingOf(railGame) },
                { label: 'Result', value: RESULT_LABEL[railGame
```

From `kol-fxr/src/editor/pages/Home.jsx`:

```jsx
<RailFile
          key={railFile.id}
          file={{ ...railFile, details: details(railFile) }}
          onClose={() => setRailId(null)}
          onRename={(name) => verbs.rename(railFile, name)}
          onTags={(t) => putExtra(railFile.id, { tags: t })}
          onNote={(n) => putExtra(railFile.id, { note: n })}
          onCover={() => verbs.cover(railFile)}
          onDownload={() => verbs.download(railFile)}
          onDuplicate={() => verbs.duplicate(railFile)}
          onRemove={() => verbs.remove(railFile)}
        />
```

From `kol-monitor/src/pages/files.jsx`:

```jsx
<RailFile key={open.id} file={{ id: open.id, name: open.name, tags: open.tags, note: open.note, details: open.details, images: open.images, cover: open.cover, back: open.back }} onClose={() => setFileId(null)}
      onImages={(images) => home.onImages(open, images)} onCover={(src) => home.onCover(open, src)} onBack={(src) => home.onBack(open, src)}
      onRename={(name) => home.onRename(open, name)} onTags={(tags) => home.onTags(open, tags)} onNote={(text) => home.onNote(open, text)}
      onDownload={() => home.onDownload(open)} onDuplicate={() => home.onDuplicate(open)}
      onRemove={() => remove(open, () => setFileId(null))} />
```

From `kol-monitor/src/pages/files.jsx`:

```jsx
<RailFile key={open.id} file={{ id: open.id, name: open.name, tags: open.tags, note: open.note, details: open.details, ...(open.images ? { images: open.images, cover: open.cover, back: open.back } : null) }} onClose={() => setFileId(null)}
      onRename={verbs.verbs.rename} onTags={verbs.onTags} onNote={verbs.onNote}
      {...(open.images ? { onImages: verbs.onImages, onCover: verbs.onCover, onBack: verbs.onBack } : null)}
      onDownload={verbs.download} onDuplicate={verbs.verbs.duplicate}
      onRemove={() => remove(open, () => setFileId(null))} />
```
