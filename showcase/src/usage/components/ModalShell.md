# ModalShell

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Family:** Core
- **Tags:** `family/core` `used-by/kol-branding` `used-by/kol-fxr`
- **Real-world usages found:** 4 across 4 files in 2 apps
- **Weighted inbound:** 12★ across 4 edges — 4×3★
- **Used in:** kol-branding, kol-fxr
- **Drawn by:** CategoryScreen, ChessAnalysisLayout, ControlSection, DetailsOverlay, Dialog, EffectScreen, EntryScreen, InspectorSection, LabeledControlSection, MediaLibrary, MediaLibraryProvider, ModalColorModes and 16 more, which reach kol-atlas, kol-chess, kol-foundry, kol-hq, kol-mirror, kol-monitor, kol-website

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-branding/packages/kol-deck/src/DeckFile.jsx` |
| 3 | 1 | `kol-branding/packages/kol-deck/src/DeckSettings.jsx` |
| 3 | 1 | `kol-fxr/src/editor/app/LabsStartPicker.jsx` |
| 3 | 1 | `kol-fxr/src/editor/library/FilesDialog.jsx` |

## Import

```jsx
import { ModalShell } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-branding/packages/kol-deck/src/DeckFile.jsx`:

```jsx
<ModalShell className="w-[520px] max-w-[92vw] gap-5 p-6"
        header={<p className="kol-eyebrow text-fg-80">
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

From `kol-branding/packages/kol-deck/src/DeckSettings.jsx`:

```jsx
<ModalShell className="w-[520px] max-w-[92vw] gap-5 p-6"
      header={<p className="kol-eyebrow text-fg-80">Deck settings</p>}
      footer={(
        <div className="flex justify-end gap-2">
          <Button size="sm" tone="ghost" onClick={onClose}>Cancel</Button>
          <Button size="sm" onClick={() => onApply?.({ name, date, background })}>Apply to deck</Button>
        </div>
      )}>

      <LabeledControlSection label="Identity">
          <LabeledControl label="Deck name">
            <Input size="sm" className="w-full" value={name} onChange={(e) => setName(e.target.value)} />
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
