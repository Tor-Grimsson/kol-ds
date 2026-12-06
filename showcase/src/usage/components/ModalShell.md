# ModalShell

- **Package:** `@kolkrabbi/kol-component`
- **Category:** molecules
- **Real-world usages found:** 7 across 7 files in 2 apps
- **Weighted inbound:** 21★ across 7 edges — 7×3★
- **Used in:** kol-branding, kol-fxr

## Who depends on this

Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.

| ★ | uses | file |
|---|---|---|
| 3 | 1 | `kol-branding/packages/kol-deck/src/DeckSettings.jsx` |
| 3 | 1 | `kol-fxr/src/editor/app/LabsStartPicker.jsx` |
| 3 | 1 | `kol-fxr/src/editor/color/ModalColorModes.jsx` |
| 3 | 1 | `kol-fxr/src/editor/library/FilesDialog.jsx` |
| 3 | 1 | `kol-fxr/src/editor/params/RollScopesDialog.jsx` |
| 3 | 1 | `kol-fxr/src/editor/randomiser/Screens.jsx` |
| 3 | 1 | `kol-fxr/src/writer/Media.jsx` |

## Import

```jsx
import { ModalShell } from '@kolkrabbi/kol-component'
```

## Real usage

From `kol-fxr/src/editor/color/ModalColorModes.jsx`:

```jsx
<ModalShell variant="bordered" aria-label="Color Modes" data-editor-keep-selection className="kol-design-editor w-[360px] max-w-full shadow-[0_8px_24px_-8px_rgba(0,0,0,0.4),0_2px_6px_-2px_rgba(0,0,0,0.3)]">
        <div className="relative flex h-10 items-center justify-center border-b border-oq-08 px-4">
          <span className="font-sans text-[13px] text-emphasis">Color Modes</span>
          <CloseButton onClick={close} size="sm" className="!absolute right-3" />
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

From `kol-fxr/src/editor/params/RollScopesDialog.jsx`:

```jsx
<ModalShell variant="bordered" className="kol-roll-scopes gap-4 p-5" style={{ width: 'min(420px, calc(100vw - 32px))' }}>
        <p className="kol-eyebrow text-fg-96">Randomize all rolls</p>
        <LabeledControlSection divided>
          {scopes.map((s) => (
            <SettingsRow key={s.id} label={s.label}>
              <ToggleSwitch checked={rollScopeOn(s.id)} onChange={(v) => setRollScope(s.id, v)} aria-label={s.label} />
```

From `kol-fxr/src/editor/randomiser/Screens.jsx`:

```jsx
<ModalShell variant="kolbox" title={title} aria-label={title ?? 'Randomiser'} width={WIDTH} aria-modal="true" className="my-auto max-h-none! shrink-0" data-randomiser-card="">
        <div className="flex flex-col gap-4 px-4 pb-4">
          {children}
          {onBack && <Row icon="arrow-left" label="Back" tone="ghost" onClick={onBack} />
```

From `kol-fxr/src/writer/Media.jsx`:

```jsx
<ModalShell variant="kolbox" aria-label="Insert an image" width={820} onClose={onClose} onMouseDown={(e) => e.stopPropagation()} onKeyDown={(e) => e.key === 'Escape' && onClose()} className="max-h-[75vh] max-w-full"
        leading={<TabsRow variant="kolbox" tabs={BUCKETS.map((b) => ({ value: b.id, label: b.label }))} value={bucket} onChange={setBucket} className="mr-auto" />
```
