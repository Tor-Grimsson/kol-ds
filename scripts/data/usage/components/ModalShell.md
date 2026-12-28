# ModalShell

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-branding` `used-by/kol-chess` `used-by/kol-fxr`
- **Real-world usages found:** 5 across 5 files in 3 apps
- **Weighted inbound:** 15★ across 5 edges: 5×3★
- **Used in:** kol-branding, kol-chess, kol-fxr
- **Drawn by:** AlertDialog, CategoryScreen, DetailsOverlay, EffectScreen, EntryScreen, LabeledControlSection, MediaLibrary, MediaLibraryProvider, ModalColorModes, ModalDialog, ModalProvider, QuickLookFrame and 5 more, which reach kol-foundry, kol-hq, kol-mirror, kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-branding/apps/brand/src/deck/DeckFile.jsx` |
| 3 | 1 | `kol-branding/apps/brand/src/deck/DeckSettings.jsx` |
| 3 | 1 | `kol-chess/src/chess/apparatus/ChessAnalysisLayout.jsx` |
| 3 | 1 | `kol-fxr/src/editor/app/LabsStartPicker.jsx` |
| 3 | 1 | `kol-fxr/src/editor/library/FilesDialog.jsx` |

## Import

```jsx
import { ModalShell } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/apps/brand/src/deck/DeckFile.jsx`:

```jsx
<ModalShell className="w-[520px] max-w-[92vw] gap-5 p-6"
        header={<p className="kol-eyebrow text-fg-80">
```

From `kol-chess/src/chess/apparatus/ChessAnalysisLayout.jsx`:

```jsx
<ModalShell variant="bordered" className="max-h-[88dvh] w-[min(1100px,calc(100vw-48px))] overflow-y-auto p-4 md:p-6">
          <div className="-mr-2 -mt-1 mb-2 flex items-center justify-end gap-2">
            {overlayActions}
            <Button variant="ghost" size="xs" iconLeft="x" onClick={() => setArchiveOpen(false)}>
              Close
            </Button>
          </div>
          <GameArchiveTable chessData={chessData} onGameLoad={handleGameLoad} />
```

From `kol-fxr/src/editor/app/LabsStartPicker.jsx`:

```jsx
<ModalShell title={section ? section.label : 'Labs'} width="var(--spacing-modal)" aria-modal="true" data-labs-start-picker="">
        <div className="flex flex-col gap-2 px-4 pb-4">
          {list.map((row) => (
            <Row
              key={row.key}
              icon={row.icon}
              label={row.label}
              onClick={() => {
                if (!section && MEDIA_DOORS.has(row.key) && !hasMedia && onNeedMedia) { onNeedMedia(row.key); return }
                if (!section && row.sub?.length) { setOpen(row.key); return }
                row.run?.()
                onPicked?.()
              }}
            />
```

From `kol-branding/apps/brand/src/deck/DeckSettings.jsx`:

```jsx
<ModalShell className="w-[520px] max-w-[92vw] gap-5 p-6"
      header={<p className="kol-eyebrow text-fg-80">Deck settings</p>}
      footer={(
        <div className="flex justify-end gap-2">
          <Button size="xs" variant="ghost" onClick={onClose}>Cancel</Button>
          <Button size="xs" onClick={() => onApply?.({ name, date, background })}>Apply to deck</Button>
        </div>
      )}>

      <LabeledControlSection label="Identity">
          <LabeledControl label="Deck name">
            <Input size="xs" className="w-full" value={name} onChange={(e) => setName(e.target.value)} />
```

From `kol-fxr/src/editor/library/FilesDialog.jsx`:

```jsx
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
