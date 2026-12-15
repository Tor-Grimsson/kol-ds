# FullscreenOverlay

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Editor
- **Tags:** `family/editor` `used-by/kol-branding` `used-by/kol-chess` `used-by/kol-fxr` `used-by/kol-website`
- **Origin:** `kol-fxr — LabsShortcuts.jsx:80 · BatchExportModal.jsx:73 · PaletteModal.jsx:131 · MediaPicker.jsx:82,208 · EditorFooter.jsx:259`
- **Real-world usages found:** 11 across 10 files in 4 apps
- **Weighted inbound:** 30★ across 10 edges — 10×3★
- **Used in:** kol-branding, kol-chess, kol-fxr, kol-website
- **Drawn by:** ChessAnalysisLayout, ControlSection, DetailsOverlay, DocumentEditor, InspectorSection, LabeledControlSection, LoaderOverlay, MediaInspector, MediaLibrary, MediaLibraryProvider, MediaViewer, ModalColorModes and 17 more, which reach kol-atlas, kol-foundry, kol-hq, kol-mirror, kol-monitor

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 2 | `kol-branding/packages/kol-deck/src/DeckEditor.jsx` |
| 3 | 1 | `kol-branding/fixtures/media-fixture/src/FileFormats.jsx` |
| 3 | 1 | `kol-branding/packages/kol-deck/src/DeckFile.jsx` |
| 3 | 1 | `kol-branding/packages/kol-deck/src/DeckSettings.jsx` |
| 3 | 1 | `kol-branding/packages/kol-styleguide/src/LayoutGuide.jsx` |
| 3 | 1 | `kol-chess/src/App.jsx` |
| 3 | 1 | `kol-chess/src/play/NewGameDialog.jsx` |
| 3 | 1 | `kol-fxr/src/editor/library/FilesDialog.jsx` |
| 3 | 1 | `kol-website/apps/media/src/KindOverview.jsx` |
| 3 | 1 | `kol-website/apps/web/src/components/workshop/shell/ShellLayout.jsx` |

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

From `kol-website/apps/web/src/components/workshop/shell/ShellLayout.jsx`:

```jsx
<FullscreenOverlay open={isTreeOpen} onClose={() =>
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
