import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Button from '../atoms/Button.jsx'
import Input from '../atoms/Input.jsx'
import Tag from '../atoms/Tag.jsx'
import Textarea from '../atoms/Textarea.jsx'
import LabeledControl from '../molecules/LabeledControl.jsx'
import RailHeader from '../molecules/RailHeader.jsx'
import { Tooltip } from '../utilities/Popover.jsx'
import { FileImages } from './AppItemMenuProvider.jsx'
import Rail from './Rail.jsx'
import {LabeledControlSection } from './SettingsPanel.jsx'

/* taxonomy-ok: organism, a docked Rail over a dim: a file's read and edit sections and its verbs */

/**
 * RailFile: A file's File rail. a file's FILE rail, from kol-fxr's `editor/home/RailFile.jsx` (kol-ds-ui plan-2026-12-09-fxr-forks-home
 * 3.17), word for word. It is KOL's `AppItemMenuProvider` drawer redrawn on the kolbox Rail; the two are not folded yet.
 *
 * The FILE rail (round 4, W13): the real file rail (kol-component AppItemMenuProvider, the drawer a card's cog opens)
 * on kolbox's Rail shell at the right edge, over the dim, as the real one sits over its scrim. Read mode first: Name,
 * Tags and Note when the file has them, then Details (Date, Size, Chrome, Layers, Aspect). The foot's pencil toggles
 * edit mode ("Edit", "Done editing"): the Name field (Enter or leaving it renames), Tags (each with its ×, then "Add a
 * tag"), Note ("Add a note", kept on leaving it) and Cover ("Upload image"). The foot: the pencil, Download, Duplicate,
 * Delete (its confirm is the caller's; the rail closes when it happens). Escape (when it is the last overlay) and a
 * press on the dim close it.
 * file: { id, name, tags, note, details: [{ label, value }] }; onRename(name), onTags(tags), onNote(text),
 * onCover(), onDownload(), onDuplicate(), onRemove() → true when it happened; onClose(). A verb is drawn only with its
 * handler (Edit with any handler that edits), and the Cover row only with onCover; `verbs` [{ icon, label, run }] follow them; `title` heads the rail (default
 * `File`).
 * PICTURES: a file with `images` [{ id, src, label? }] has a Files section, the one `AppItemMenuProvider` draws: a press opens
 * one, and in edit mode each has its × and an Upload tile (onImages(next), the whole list) with Cover and Back on it. Then
 * the Cover row goes, and onCover(src) and onBack(src) take the picked picture, null when it is removed; `file.cover` and
 * `file.back` are the pictures picked now.
 * SECTIONS: `children` are the sections in your order, `RailFileInfo`, `RailFileImages`, `RailFileDetails` (they read the
 * file from the Rail, no props) or a `LabeledControlSection variant="editor"` of your own; with none it draws those three.
 */
const Value = ({ children }) => <span className="min-w-0 flex-1 truncate text-right font-[family-name:var(--kol-type-text-font,var(--kol-font-family-mono))] text-[12px] leading-[16px] text-surface-on-primary">{children}</span>

const RailFileContext = (globalThis[Symbol.for('@kolkrabbi/kol-component/RailFileContext')] ??= createContext(null))

/** RailFileInfo: A File rail's first section. Name, Tags, Note and Cover; a section of `RailFile`, which gives it the file; a row takes edits only with its handler. */
export function RailFileInfo() {
  const { file, editing, onRename, onTags, onNote, onCover } = useContext(RailFileContext)
  const [name, setName] = useState(file.name)
  const [tags, setTags] = useState(file.tags ?? [])
  const [tag, setTag] = useState('')
  const [note, setNote] = useState(file.note ?? '')
  const commitName = () => { const n = name.trim(); if (n && n !== file.name) onRename(n); else setName(file.name) }
  const putTags = (next) => { setTags(next); onTags(next) }
  const addTag = () => { const t = tag.trim(); if (t && !tags.includes(t)) putTags([...tags, t]); setTag('') }
  const commitNote = () => { if (note.trim() !== (file.note ?? '').trim()) onNote(note.trim()) }
  const editTags = editing && onTags
  const editNote = editing && onNote
  return (
    <LabeledControlSection variant="editor">
      <LabeledControl horizontal label="Name">
        {editing && onRename
          ? <Input size="xs" aria-label="Name" value={name} onChange={(e) => setName(e.target.value)} onBlur={commitName} onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()} className="flex-1" />
          : <Value>{name}</Value>}
      </LabeledControl>
      {(editTags || tags.length > 0) && (
        <LabeledControl horizontal={!editTags} label="Tags">
          {editTags ? (
            <div className="flex w-full flex-col gap-2">
              {tags.length > 0 && <div className="flex flex-wrap gap-1">{tags.map((t) => <Tag key={t} variant="tertiary" hash={false} onRemove={() => putTags(tags.filter((x) => x !== t))} data-file-tag>{t}</Tag>)}</div>}
              <Input size="xs" aria-label="Add a tag" placeholder="Add a tag" value={tag} onChange={(e) => setTag(e.target.value)} onBlur={addTag} onKeyDown={(e) => e.key === 'Enter' && addTag()} />
            </div>
          ) : <span className="flex min-w-0 flex-1 flex-wrap justify-end gap-1">{tags.map((t) => <Tag key={t} variant="tertiary" hash={false} data-file-tag>{t}</Tag>)}</span>}
        </LabeledControl>
      )}
      {(editNote || note.trim()) && (
        <LabeledControl horizontal={!editNote} label="Note">
          {editNote
            ? <Textarea aria-label="Note" rows={3} placeholder="Add a note" value={note} onChange={(e) => setNote(e.target.value)} onBlur={commitNote} />
            : <span className="min-w-0 flex-1 text-right font-[family-name:var(--kol-type-text-font,var(--kol-font-family-mono))] text-[12px] leading-[16px] whitespace-pre-wrap text-surface-on-primary">{note.trim()}</span>}
        </LabeledControl>
      )}
      {editing && onCover && !Array.isArray(file.images) && (
        <LabeledControl horizontal label="Cover">
          <Button onClick={onCover}>Upload image</Button>
        </LabeledControl>
      )}
    </LabeledControlSection>
  )
}

/** RailFileImages: A file's pictures. A section of `RailFile`, which gives it the file; nothing when the file has no `images`. */
export function RailFileImages() {
  const { file, editing, onImages, onCover, onBack } = useContext(RailFileContext)
  if (!Array.isArray(file.images) || !(file.images.length > 0 || (editing && onImages))) return null
  return (
    <LabeledControlSection variant="editor" label="Files">
      <FileImages images={file.images} cover={file.cover} back={file.back} editing={editing} stacked onImages={onImages} onCover={onCover} onBack={onBack} />
    </LabeledControlSection>
  )
}

/** RailFileDetails: A file's details, one row each. A section of `RailFile`, which gives it the file. */
export function RailFileDetails() {
  const { file } = useContext(RailFileContext)
  return (
    <LabeledControlSection variant="editor" label="Details">
      {(file.details ?? []).map((d) => (
        <LabeledControl horizontal key={d.label} label={d.label}><Value>{d.value}</Value></LabeledControl>
      ))}
    </LabeledControlSection>
  )
}

export default function RailFile({ file, title = 'File', verbs = [], onClose, onRename, onTags, onNote, onImages, onCover, onBack, onDownload, onDuplicate, onRemove, children }) {
  const [editing, setEditing] = useState(false)
  const layer = useRef(null)
  const hasImages = Array.isArray(file.images)
  const editable = onRename || onTags || onNote || onCover || (hasImages && (onImages || onBack))

  useEffect(() => {
    const key = (e) => {
      const all = document.querySelectorAll('[data-kolbox-overlay]')
      if (e.key === 'Escape' && all[all.length - 1] === layer.current && !document.querySelector('.kol-overlay')) onClose()
    }
    document.addEventListener('keydown', key)
    return () => document.removeEventListener('keydown', key)
  }, [onClose])

  const verb = (icon, label, run) => <Tooltip label={label}><Button iconOnly={icon} aria-label={label} onClick={run}/></Tooltip>

  return createPortal(
    <div
      ref={layer}
      data-kolbox-overlay="rail"
      className="fixed inset-0 z-40 flex justify-end bg-(--kol-fg-ab-24)"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <Rail mode="docked"
        side="right"
        aria-label="File"
        header={<RailHeader docked title={title} actions={<Button iconOnly="x" aria-label="Close" onClick={onClose}/>} />}
        footer={(
          <div className="relative flex h-12 items-center justify-end gap-1 px-4 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-ui-line" data-rail-file-foot>
            {editable && verb('edit', editing ? 'Done editing' : 'Edit', () => setEditing((v) => !v))}
            {onDownload && verb('download', 'Download', onDownload)}
            {onDuplicate && verb('copy', 'Duplicate', onDuplicate)}
            {onRemove && verb('trash', 'Delete', async () => { if (await onRemove()) onClose() })}
            {verbs.map((v) => <span key={v.label} className="contents">{verb(v.icon, v.label, v.run)}</span>)}
          </div>
        )}
      >
        <RailFileContext.Provider value={{ file, editing, onRename, onTags, onNote, onImages, onCover, onBack }}>
        <div data-rail-file={file.id}>
          {children ?? <><RailFileInfo /><RailFileImages /><RailFileDetails /></>}
        </div>
        </RailFileContext.Provider>
      </Rail>
    </div>,
    document.body,
  )
}
