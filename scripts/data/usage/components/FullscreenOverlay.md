# FullscreenOverlay

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-branding` `used-by/kol-chess` `used-by/kol-fxr` `used-by/kol-website`
- **Origin:** `kol-fxr: LabsShortcuts.jsx:80 · BatchExportModal.jsx:73 · PaletteModal.jsx:131 · MediaPicker.jsx:82,208 · EditorFooter.jsx:259`
- **Real-world usages found:** 11 across 10 files in 4 apps
- **Weighted inbound:** 30★ across 10 edges: 10×3★
- **Used in:** kol-branding, kol-chess, kol-fxr, kol-website
- **Drawn by:** DetailsOverlay, DocumentEditor, LabeledControlSection, MediaInspector, MediaLibrary, MediaLibraryProvider, MediaViewer, ModalColorModes, SettingsFooter, SettingsMulti, SettingsPanel, ShellContentWidthContext and 4 more, which reach kol-chrome-vcap, kol-foundry, kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-branding/apps/brand/src/deck/DeckEditor.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/deck/DeckFile.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/deck/DeckSettings.jsx` |
| 3 | 1 | `kol-branding/fixtures/media-fixture/src/FileFormats.jsx` |
| 3 | 1 | `kol-branding/packages/kol-styleguide/src/LayoutGuide.jsx` |
| 3 | 1 | `kol-chess/src/chess/apparatus/ChessAnalysisLayout.jsx` |
| 3 | 1 | `kol-chess/src/chess/apparatus/GameArchiveOverlay.jsx` |
| 3 | 1 | `kol-fxr/src/editor/library/FilesDialog.jsx` |
| 3 | 1 | `kol-website/apps/media/src/KindOverview.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/workshop/shell/ShellLayout.jsx` |

## Import

```jsx
import { FullscreenOverlay } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/apps/brand/src/deck/DeckEditor.jsx`:

```jsx
<FullscreenOverlay open={present != null} onClose={() => setPresent(null)}>
        <div className="w-[92vw] max-w-[1800px] pt-[50px] pr-[38px]">
          {present != null && slides[present] && <SlideThumb doc={slides[present].doc} />
```

From `kol-chess/src/chess/apparatus/GameArchiveOverlay.jsx`:

```jsx
<FullscreenOverlay open={open} onClose={onClose} closeButton={false}>
      <div className="max-h-[88dvh] w-[min(1100px,calc(100vw-48px))] overflow-y-auto rounded bg-surface-primary p-4 md:p-6">
        <div className="-mr-2 -mt-1 mb-2 flex items-center justify-end gap-2">
          <Button variant="ghost" size="xs" iconLeft="x" onClick={onClose}>
            Close
          </Button>
        </div>
        <GameArchiveTable chessData={chessData} onGameLoad={onGameLoad} />
```

From `kol-website/apps/media/src/KindOverview.jsx`:

```jsx
<FullscreenOverlay open onClose={onClose}>{page}</FullscreenOverlay>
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

From `kol-branding/apps/brand/src/deck/DeckSettings.jsx`:

```jsx
<FullscreenOverlay open={open} scrim onClose={onClose}>
      {open && <SettingsForm onClose={onClose} slides={slides} greys={greys} absoluteBlack={absoluteBlack} onApply={onApply} />
```
