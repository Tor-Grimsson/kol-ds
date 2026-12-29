# MediaLibrary

- **Package:** `@kolkrabbi/kol-component`
- **Category:** organisms
- **Family:** Media
- **Tags:** `family/media` `used-by/kol-branding` `used-by/kol-fxr` `used-by/kol-monitor` `used-by/kol-website`
- **Origin:** `kol-ds-fxr/src/editor/library/{mediaLibrary.js,MediaPicker.jsx,LibraryProvider.jsx}: plus 3 more forks, see Provenance`
- **Real-world usages found:** 10 across 9 files in 4 apps
- **Weighted inbound:** 27★ across 9 edges: 9×3★
- **Used in:** kol-branding, kol-fxr, kol-monitor, kol-website
- **Drawn by:** AppHub, CollectionTable, which reach kol-mirror

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-fxr/src/editor/pages/Library.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/deck/SlideInspector.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/hub/App.jsx` |
| 3 | 1 | `kol-branding/fixtures/media-fixture/src/tool.jsx` |
| 3 | 1 | `kol-branding/fixtures/media-fixture/src/wiring.jsx` |
| 3 | 1 | `kol-branding/packages/kol-resume/src/pages/ResumeLibrary.jsx` |
| 3 | 1 | `kol-fxr/src/editor/library/FilesDialog.jsx` |
| 3 | 1 | `kol-monitor/src/chassis/AppFrame.jsx` |
| 3 | 1 | `kol-website/apps/media/src/App.jsx` |

## Import

```jsx
import { MediaLibrary } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/apps/brand/src/deck/SlideInspector.jsx`:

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
      titled={!phone}
      client={client}
      title={TITLE}
      bucket={bucketId}
      onBucketChange={switchBucket}
      bucketLevel
      settings={settings}
      /* the page resolves "reset" from these: without them it falls back to its own base */
      defaul
```

From `kol-monitor/src/chassis/AppFrame.jsx`:

```jsx
<MediaLibrary variant="picker" open={media} client={mediaClient} accept={['image']} onClose={() => setMedia(false)} onSelect={(url) => { setMedia(false); onMediaPick(url) }} />
```

From `kol-branding/apps/brand/src/hub/App.jsx`:

```jsx
<MediaLibrary variant="explorer" {...media.props} {...tool.props} settings={view} onSettingsChange={setView} prefix={prefix} onPrefix={setPrefix} className="gap-10" />
```
