import { useState } from 'react'
import Button from '../atoms/Button.jsx'
import Input from '../atoms/Input.jsx'
import ToggleCheckbox from '../atoms/ToggleCheckbox.jsx'
import Dropdown from '../molecules/Dropdown.jsx'
import LabeledControl from '../molecules/LabeledControl.jsx'
import { ModalDialog, useModal } from '../molecules/Modal.jsx'

/* WindowSaveAs — the save-as window, lifted from kol-fxr (editor/shell/windows/WindowSaveAs.jsx,
   plan-2026-12-08-ds-owns-the-ui 3.2): movable by its header, Cancel and Save at its foot. The name; where it goes (a
   folder, Drafts by default, or a new folder made here, asked through useModal's prompt, so a ModalProvider is above it);
   what is kept with it: its media and its theme; the fonts as a line.
   engine (the app's): `layers` the file's layers, `currentPresetId`, `currentPresetName`, `layerFamily(layer)` a text
   layer's font family, `saveAs({ name, folder, keep })` → Promise<boolean>, `listFolders()` → [{ id, name }],
   `createFolder(name)` → id, `placeOf(fileId)` → folder id, `keepOf(fileId)` → { media, theme }, `DRAFTS` { id },
   `KEEP_DEFAULT` { media, theme }. The caller re-renders it when the folders change. */
const NEW = '__new'

function Keep({ label, hint, checked, onChange }) {
  return (
    <label className="flex min-w-0 cursor-pointer items-start gap-2" data-keep={label}>
      <ToggleCheckbox checked={checked} onChange={onChange} aria-label={label} />
      <span className="flex min-w-0 flex-col gap-0.5 pt-0.5">
        <span className="kol-ui-label text-surface-on-primary">{label}</span>
        <span className="kol-ui-help text-oq-64">{hint}</span>
      </span>
    </label>
  )
}

function fontsOf(layers, layerFamily) {
  const out = new Set()
  const walk = (ls) => (ls ?? []).forEach((l) => { if (l.type === 'text' || l.type === 'kinetic') { const f = layerFamily(l); if (f) out.add(f) } walk(l.children) })
  walk(layers)
  return [...out]
}

export default function WindowSaveAs({ onClose, engine }) {
  const { layers, currentPresetId, currentPresetName, layerFamily, saveAs, listFolders, createFolder, placeOf, keepOf, DRAFTS, KEEP_DEFAULT } = engine
  const modal = useModal()
  const [name, setName] = useState(currentPresetName ? `${currentPresetName} copy` : '')
  const [folder, setFolder] = useState(currentPresetId ? placeOf(currentPresetId) : DRAFTS.id)
  const [keep, setKeep] = useState(currentPresetId ? keepOf(currentPresetId) : KEEP_DEFAULT)
  const [busy, setBusy] = useState(false)
  const fonts = fontsOf(layers, layerFamily)
  const folders = [...listFolders().map((f) => ({ value: f.id, label: f.name })), { value: NEW, label: 'New folder…' }]

  const pick = async (v) => {
    if (v !== NEW) { setFolder(v); return }
    const n = (await modal.prompt('New folder', '', { okLabel: 'Create', placeholder: 'Folder name' }))?.trim()
    if (n) setFolder(createFolder(n))
  }
  const submit = async () => {
    if (busy) return
    setBusy(true)
    try { if (await saveAs({ name, folder, keep })) onClose() } finally { setBusy(false) }
  }

  return (
    <ModalDialog
      open
      movable="save-as"
      onClose={onClose}
      title="Save as"
      footer={(
        <>
          <span className="flex-1" />
          <Button onClick={onClose}>Cancel</Button>
          <Button tone="primary" disabled={busy} onClick={submit}>Save</Button>
        </>
      )}
    >
      <form className="flex flex-col gap-4 px-4 pb-4" data-window="save-as" onSubmit={(e) => { e.preventDefault(); submit() }}>
        <LabeledControl label="Name">
          <Input size="sm" aria-label="Name" placeholder="Untitled" value={name} onChange={(e) => setName(e.target.value)} autoFocus className="w-full" />
        </LabeledControl>
        <LabeledControl label="Location">
          <Dropdown ariaLabel="Location" options={folders} value={folder} onChange={pick} className="w-full" />
        </LabeledControl>
        <div className="flex flex-col gap-3" data-keeps>
          <span className="kol-ui-label text-oq-64">Keep with the file</span>
          <Keep label="Media" hint="Photos and video clips are written into the file, so it opens anywhere." checked={keep.media} onChange={(v) => setKeep((k) => ({ ...k, media: v }))} />
          <Keep label="Theme" hint="The palette travels with the file. Off, it opens in the current palette." checked={keep.theme} onChange={(v) => setKeep((k) => ({ ...k, theme: v }))} />
          <p className="kol-ui-help text-oq-64" data-keep="Fonts">
            {fonts.length ? `Fonts: ${fonts.join(', ')}. They ship with KOL, so the file always opens with them.` : 'Fonts: no text in this file.'}
          </p>
        </div>
        <button type="submit" hidden />
      </form>
    </ModalDialog>
  )
}
