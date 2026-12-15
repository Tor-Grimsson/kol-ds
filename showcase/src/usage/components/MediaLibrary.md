# MediaLibrary

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Media
- **Tags:** `family/media` `used-by/kol-branding` `used-by/kol-fxr` `used-by/kol-website`
- **Origin:** `kol-ds-fxr/src/editor/library/{mediaLibrary.js,MediaPicker.jsx,LibraryProvider.jsx} — plus 3 more forks, see Provenance`
- **Real-world usages found:** 10 across 10 files in 3 apps
- **Weighted inbound:** 30★ across 10 edges — 10×3★
- **Used in:** kol-branding, kol-fxr, kol-website
- **Drawn by:** AppHub, CollectionTable, RecordManager, which reach kol-atlas, kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-branding/apps/brand/src/hub/App.jsx` |
| 3 | 1 | `kol-branding/fixtures/media-fixture/src/tool.jsx` |
| 3 | 1 | `kol-branding/fixtures/media-fixture/src/wiring.jsx` |
| 3 | 1 | `kol-branding/packages/kol-deck/src/SlideInspector.jsx` |
| 3 | 1 | `kol-branding/packages/kol-resume/src/pages/ResumeLibrary.jsx` |
| 3 | 1 | `kol-fxr/src/editor/library/FilesDialog.jsx` |
| 3 | 1 | `kol-fxr/src/editor/pages/Library.jsx` |
| 3 | 1 | `kol-website/apps/media/src/App.jsx` |
| 3 | 1 | `kol-website/apps/record/src/brand/pages/Library.jsx` |
| 3 | 1 | `kol-website/apps/record/src/brand/pages/LibraryBrowse.jsx` |

## Import

```jsx
import { MediaLibrary } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/packages/kol-deck/src/SlideInspector.jsx`:

```jsx
<MediaLibrary
                variant="modal"
                open={picking}
                client={mediaClient}
                accept="image"
                onClose={() => setPicking(false)}
                onSelect={(url) => set('src')(url)}
              />
```

From `kol-fxr/src/editor/library/FilesDialog.jsx`:

```jsx
<MediaLibrary
          variant="browse"
          client={client}
          title="Files"
          searchPlaceholder="Search files"
          refreshKey={refreshKey}
          prefix={prefix}
          onPrefix={setPrefix}
          view={view}
          onViewChange={onViewChange}
          settings={settings}
          onSettingsChange={setSettings}
          fileActions={fileActions}
          onPickFile={setPicked}
          thumbnailFor={thumbnailFor}
        />
```

From `kol-website/apps/media/src/App.jsx`:

```jsx
<MediaLibrary
        variant="explorer"
        client={client}
        title={TITLE}
        bucket={bucketId}
        onBucketChange={switchBucket}
        bucketLevel
        settings={settings}
        /* the page resolves "reset" from these — without them it falls back to its own base */
        defaults={
```

From `kol-website/apps/record/src/brand/pages/Library.jsx`:

```jsx
<MediaLibrary
        variant="library"
        client={mediaClient}
        title="Library"
        defaults={{ layout: 'grid' }}
        headerActions={
          <Button tone="inverted" size="sm" href="https://media.kolkrabbi.io" iconRight="external-link" iconSize={14} target="_blank" rel="noreferrer">
            Open admin
          </Button>
        }
      />
```

From `kol-branding/apps/brand/src/hub/App.jsx`:

```jsx
<MediaLibrary variant="explorer" {...media.props} {...tool.props} settings={view} onSettingsChange={setView} prefix={prefix} onPrefix={setPrefix} className="gap-10" />
```
