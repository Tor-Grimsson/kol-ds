# FullscreenOverlay

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Real-world usages found:** 7 across 6 files in 3 apps
- **Weighted inbound:** 18★ across 6 edges — 6×3★
- **Used in:** kol-branding, kol-chess, kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-branding/packages/kol-deck/src/DeckEditor.jsx` |
| 3 | 1 | `kol-branding/packages/kol-deck/src/DeckSettings.jsx` |
| 3 | 1 | `kol-branding/packages/kol-styleguide/src/LayoutGuide.jsx` |
| 3 | 1 | `kol-chess/src/App.jsx` |
| 3 | 1 | `kol-fxr/src/editor/library/FilesDialog.jsx` |
| 3 | 1 | `kol-fxr/src/editor/params/RollScopesDialog.jsx` |

## Import

```jsx
import { FullscreenOverlay } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/packages/kol-deck/src/DeckEditor.jsx`:

```jsx
<FullscreenOverlay open={present != null} onClose={() => setPresent(null)}>
        <div className="w-[92vw] max-w-[1800px] pt-[50px] pr-[38px]">
          {present != null && slides[present] && <SlideThumb doc={slides[present].doc} />
```

From `kol-chess/src/App.jsx`:

```jsx
<FullscreenOverlay open={archiveOpen} onClose={() => setArchiveOpen(false)} closeButton={false}>
        <div className="max-h-[88dvh] w-[min(1100px,calc(100vw-48px))] overflow-y-auto rounded bg-surface-primary p-4 md:p-6">
          <div className="-mr-2 -mt-1 mb-2 flex items-center justify-end gap-2">
            <PasteGame
              onLoad={(game) => {
                setLoadedGame(game)
                setArchiveOpen(false)
              }}
            />
```

From `kol-fxr/src/editor/library/FilesDialog.jsx`:

```jsx
<FullscreenOverlay open scrim onClose={onClose} initialFocus={focusName ? saveRef : undefined}>
      <ModalShell className="kol-media-picker kol-files-dialog max-md:rounded-none gap-4">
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

From `kol-branding/packages/kol-deck/src/DeckSettings.jsx`:

```jsx
<FullscreenOverlay open={open} scrim onClose={onClose}>
      {open && <SettingsForm onClose={onClose} slides={slides} greys={greys} absoluteBlack={absoluteBlack} onApply={onApply} />
```

From `kol-branding/packages/kol-styleguide/src/LayoutGuide.jsx`:

```jsx
<FullscreenOverlay open={!!zoom} onClose={() => setZoom(null)}>
        {zoom && <span className="inline-flex items-center p-12" style={{ color: zoom.ink, width: 'min(60vw, 480px)' }}>{zoom.row.preview}</span>}
      </FullscreenOverlay>
    </>
```
