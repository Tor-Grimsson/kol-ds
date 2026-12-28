import { useState } from 'react'
import { createPortal } from 'react-dom'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { MenuCtx, useAsk, glyph } from '../molecules/AppItem.jsx'
import ContextMenu, { useContextMenu } from '../molecules/ContextMenu.jsx'
import { MenuList } from '../molecules/MenuList.jsx'
import Tag from '../atoms/Tag.jsx'
import Input from '../atoms/Input.jsx'
import Textarea from '../atoms/Textarea.jsx'
import Button from '../atoms/Button.jsx'
import Toggle from '../atoms/Toggle.jsx'
import { Tooltip } from '../utilities/Popover.jsx'
import { pickImage } from '../utilities/imageToDataUrl.js'
import SettingsPanel, { SettingsFooter, LabeledControlSection } from './SettingsPanel.jsx'
import SettingsSections from './SettingsSections.jsx'
import { MediaInspector } from './MediaLibraryPages.jsx'

/**
 * AppItemMenuProvider: One menu and one file rail. the page's ONE right-click menu and ONE file
 * rail for every `app` card and row (AppItem.jsx). CatalogPage and HubHome mount it.
 *
 * THE FILE RAIL IS THE SETTINGS DRAWER (studio-hub review 2, § 2.1, user: *"why is there border on the siderail? …
 * rethink this entire siderail based on settings rail and based on labs rail, convention, standards, padding,
 * width"*). It was a bare `Rail` with `backdrop={false}` (hence the edge) and its own section labels and buttons;
 * it is now `SettingsPanel variant="rail" title="File"`: the drawer the settings gear opens, 380 wide, the scrim, no
 * edge, the header row with its ×, holding `SettingsSections divided`: Name (an `Input` committing through
 * `verbs.rename` on Enter or blur), Tags (the chips with ×, then the add-a-tag `Input`, both through `onTags`),
 * Details (one row per `{ label, value }`). The foot is `SettingsFooter` with three icon buttons in reset's control:
 * download, duplicate, delete; Delete confirms through `useModal`. It lives here, an organism, because the drawer is
 * one; the card and row keep reading the context from the molecule.
 *
 * READ AND EDIT (user 2026-10-23): the rail opens read-only (name, tags, note, details as text) and the pencil on its
 * header line (Create's rename glyph, `IconFrame nav`) toggles edit mode. `note` / `onNote` arrived the same day: a plain
 * description on a file, HubHome's `note` and `onNote(file, text)`.
 *
 * DATE · SIZE · COVER (user 2026-10-24: *"why is date and size not included in file info? same with upload image?"* ·
 * *"why is edit 32px icon when others are 26px??"*): Details opens with the card's own Date and Size; in edit mode a
 * Cover row offers Upload image: the DS picker, a webp data URL, handed to the file's `onCover(src)` (HubHome's
 * `onCover(file, src)`); and the pencil is the rows' `sm` frame (24), as the × beside it.
 *
 * FILES (FileRailImages, kol-monitor 2026-10-24, user: *"it should show images associated with file … literally the
 * files that you could click and view with quicklook (like media) and you can remove them and upload new … You would
 * rather click/select which file or files go to thumbnail"*): a file that carries `images` `[{ id, src, label? }]` gets
 * a FILES section between the fields and Details: the images as square thumbnails, two across; a click opens them in
 * `MediaInspector`, the quicklook apps/media uses. Edit mode adds × on each and an Upload tile (the DS picker), both
 * writing `onImages(next)`: the WHOLE list, the rail naming a new image's id, so the consumer stores it and reads
 * nothing back (the item is a snapshot; add / remove by id would have the consumer's handler closing over a stale
 * file): and the cover is PICKED, not uploaded: Cover and Back on each caption (`onCover(src)` · `onBack(src)`, the
 * picked image's src: one argument type, the one `onCover` always took; `null` when the image that was it is removed),
 * the marks reading which image is which from the card's own `media` and `back`. With `images`, the Cover row's Upload
 * image goes (the tile is the upload); without `images`, the rail is as it was. Storage is the consumer's.
 * THE PENCIL IS A FOOT VERB (same ticket: *"the edit icon should move to the bottom row next to download duplicate and
 * trash icons"*): it leads the foot row's verbs; the header keeps only the ×.
 */
const extOfSrc = (src = '') => {
  const m = /^data:image\/([a-z0-9+.-]+)/i.exec(src)
  if (m) return m[1] === 'svg+xml' ? 'svg' : m[1]
  const base = src.split(/[?#]/)[0].split('/').pop() ?? ''
  const dot = base.lastIndexOf('.')
  return dot > 0 ? base.slice(dot + 1).toLowerCase() : 'png'
}
const EMPTY_KEYS = new Set()

export function FileImages({ images, cover, back, editing, stacked = false, onImages, onCover, onBack }) {
  const picks = stacked ? 'min-w-0 flex-1 px-1!' : ''
  const [look, setLook] = useState(null)
  const [draft, setDraft] = useState(images)
  const [dCover, setDCover] = useState(cover)
  const [dBack, setDBack] = useState(back)
  const files = draft.map((img, i) => ({ key: `${img.id}.${extOfSrc(img.src)}`, displayName: img.label ?? `Image ${i + 1}`, contentType: `image/${extOfSrc(img.src) === 'svg' ? 'svg+xml' : extOfSrc(img.src)}` }))
  const srcOf = Object.fromEntries(draft.map((img, i) => [files[i].key, img.src]))
  const canEdit = editing && !!onImages
  if (!draft.length && !canEdit) return null
  const step = (d) => setLook((i) => (i + d + draft.length) % draft.length)
  const setImages = (next) => { setDraft(next); onImages(next) }
  const pickCover = (src) => { setDCover(src); onCover?.(src) }
  const pickBack = (src) => { setDBack(src); onBack?.(src) }
  const remove = (img) => {
    setImages(draft.filter((x) => x.id !== img.id))
    if (dCover === img.src) pickCover(null)
    if (dBack === img.src) pickBack(null)
  }
  const add = async () => { const src = await pickImage(); if (src) setImages([...draft, { id: `img-${Date.now().toString(36)}`, src, label: `Image ${draft.length + 1}` }]) }
  return (
    <>
      <div className="grid grid-cols-2 gap-3">
        {draft.map((img, i) => {
          const isCover = !!dCover && img.src === dCover
          const isBack = !!dBack && img.src === dBack
          const label = img.label ?? `Image ${i + 1}`
          const role = [isCover && 'Cover', isBack && 'Back'].filter(Boolean).join(', ')
          return (
            <figure key={img.id} className="flex min-w-0 flex-col gap-1.5">
              <div className="relative">
                <button type="button" className="block aspect-square w-full overflow-hidden rounded-[var(--kol-radius-4)] bg-ui-field" onClick={() => setLook(i)} aria-label={`Open ${label}`}>
                  <img src={img.src} alt="" className="size-full object-cover" style={{ objectPosition: 'var(--kol-media-focus, center)' }} />
                </button>
                {canEdit && (
                  <div className="kol-frame-control">
                    <Button variant="primary" size="md" iconOnly="x" aria-label={`Remove ${label}`} onClick={() => remove(img)} />
                  </div>
                )}
              </div>
              <figcaption className={`kol-mono-12 flex justify-between ${stacked && editing ? 'flex-col gap-1.5' : 'items-center gap-2'}`}>
                <span className="truncate text-body">{label}</span>
                {editing && (onCover || onBack) ? (
                  <span className="flex shrink-0 gap-1">
                    {onCover && <Toggle variant="primary" className={picks} pressed={isCover} onChange={() => pickCover(img.src)} label={`Use ${label} as cover`}>Cover</Toggle>}
                    {onBack && <Toggle variant="primary" className={picks} pressed={isBack} onChange={() => pickBack(img.src)} label={`Use ${label} as back`}>Back</Toggle>}
                  </span>
                ) : role ? <span className="shrink-0 text-meta">{role}</span> : null}
              </figcaption>
            </figure>
          )
        })}
        {canEdit && (
          <figure className="flex min-w-0 flex-col gap-1.5">
            <button type="button" onClick={add} aria-label="Upload image"
              className="flex aspect-square w-full items-center justify-center rounded-[var(--kol-radius-4)] border border-dashed border-[var(--kol-fg-24)] bg-[var(--kol-fg-02)]">
              <IconLoader name="plus" size={20} className="text-oq-48" />
            </button>
            <figcaption className="kol-mono-12 text-meta">Upload image</figcaption>
          </figure>
        )}
      </div>
      {look != null && draft[look] && createPortal(
        <MediaInspector files={files} index={look} onClose={() => setLook(null)} onPrev={() => step(-1)} onNext={() => step(1)}
          mediaUrl={(k) => srcOf[k]} downloadUrl={(k) => srcOf[k]} keySet={EMPTY_KEYS} showNav={draft.length > 1} />,
        document.body,
      )}
    </>
  )
}

function FileRailBody({ item, editing, onRenamed }) {
  const { name, verbs, tags, details, note, onTags, onNote, mark, date, size, onCover, images, cover, back, onImages, onBack } = item
  const hasImages = Array.isArray(images)
  const [draftName, setDraftName] = useState(name ?? '')
  const [draftTags, setDraftTags] = useState(tags ?? [])
  const [newTag, setNewTag] = useState('')
  const [draftNote, setDraftNote] = useState(note ?? '')
  const commitName = (v) => {
    const next = (v ?? draftName).trim()
    if (next && next !== name && verbs?.rename) { verbs.rename(next); onRenamed?.(next) }
  }
  const setTags = (next) => { setDraftTags(next); onTags?.(next) }
  const addTag = (v) => {
    const t = (v ?? newTag).trim()
    if (t && !draftTags.includes(t)) setTags([...draftTags, t])
    setNewTag('')
  }
  const commitNote = () => { const next = draftNote.trim(); if (next !== (note ?? '').trim()) onNote?.(next) }
  const editName = editing && !!verbs?.rename
  const editTags = editing && !!onTags
  const editNote = editing && !!onNote
  const text = (v, cls = '') => <span className={`kol-mono-12 text-body ${cls}`.trim()}>{v}</span>
  const rows = [
    editName
      ? { label: 'Name', align: 'fill', render: () => <Input size="xs" className="w-full" value={draftName} onChange={(e) => setDraftName(e.target.value)} onCommit={commitName} aria-label="Name" /> }
      : { label: 'Name', text: true, value: text(name, 'truncate') },
    ...((editTags || draftTags.length > 0) ? [editTags
      ? { label: 'Tags', align: 'fill', render: () => (
        <div className="flex w-full flex-col gap-2">
          {draftTags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {draftTags.map((t) => <Tag key={t} size="sm" hash={false} onRemove={() => setTags(draftTags.filter((x) => x !== t))}>{t}</Tag>)}
            </div>
          )}
          <Input size="xs" className="w-full" placeholder="Add a tag" value={newTag} onChange={(e) => setNewTag(e.target.value)} onCommit={addTag} aria-label="Add a tag" />
        </div>
      ) }
      : { label: 'Tags', text: true, value: (
        <span className="flex flex-wrap justify-end gap-2">
          {draftTags.map((t) => <Tag key={t} size="sm" hash={false}>{t}</Tag>)}
        </span>
      ) }] : []),
    ...((editNote || draftNote.trim()) ? [editNote
      ? { label: 'Note', align: 'fill', render: () => <Textarea size="xs" rows={3} value={draftNote} onChange={(e) => setDraftNote(e.target.value)} onBlur={commitNote} placeholder="Add a note" aria-label="Note" /> }
      : { label: 'Note', text: true, value: text(draftNote.trim(), 'text-right') }] : []),
    ...((editing && onCover && !hasImages) ? [{ label: 'Cover', align: 'fill', render: () => (
      <Button size="xs" variant="primary" onClick={async () => { const src = await pickImage(); if (src) onCover(src) }}>Upload image</Button>
    ) }] : []),
  ]
  const detailSections = [
    ...((date || size || mark || details?.length) ? [{ label: 'Details', rows: [
      ...(date ? [{ label: 'Date', text: true, value: text(date) }] : []),
      ...(size ? [{ label: 'Size', text: true, value: text(size) }] : []),
      ...(mark ? [{ label: mark.of ?? 'Kind', text: true, value: text(mark.label) }] : []),
      ...(details ?? []).map(({ label, value }) => ({ label, text: true, value: text(value) })),
    ] }] : []),
  ]
  const filesNode = hasImages ? <FileImages images={images} cover={cover} back={back} editing={editing} onImages={onImages} onCover={onCover} onBack={onBack} /> : null
  return (
    <div className="flex flex-col gap-6">
      <SettingsSections sections={[{ rows }]} divided />
      {filesNode && <LabeledControlSection label="Files" divided>{filesNode}</LabeledControlSection>}
      {detailSections.length > 0 && <SettingsSections sections={detailSections} divided />}
    </div>
  )
}

function fileRailFoot(item, ask, onClose, edit) {
  const { name, verbs, download } = item
  if (!(edit || download || verbs?.duplicate || verbs?.remove)) return undefined
  const verb = (icon, label, onClick) => (
    <Tooltip label={label}><Button variant="ghost" size="xs" iconOnly={icon} onClick={onClick} aria-label={label} /></Tooltip>
  )
  return (
    <SettingsFooter>
      {edit && verb('edit', edit.editing ? 'Done editing' : 'Edit', edit.toggle)}
      {download && verb('download', 'Download', download)}
      {verbs?.duplicate && verb('copy', 'Duplicate', verbs.duplicate)}
      {verbs?.remove && verb('trash', 'Delete', async () => { if (await ask.remove(name, verbs)) onClose() })}
    </SettingsFooter>
  )
}

export default function AppItemMenuProvider({ children }) {
  const menu = useContextMenu()
  const ask = useAsk()
  const [info, setInfo] = useState(null)
  const [editing, setEditing] = useState(false)
  const close = () => setInfo(null)
  const editable = !!(info?.verbs?.rename || info?.onTags || info?.onNote || info?.onCover || info?.onImages || info?.onBack)
  return (
    <MenuCtx.Provider value={{ menu, openInfo: (item) => { setEditing(false); setInfo(item && { ...item, openId: Date.now() }) } }}>
      {children}
      <ContextMenu menu={menu}>
        {(item) => item && (
          <>
            <MenuList items={[
              ...(item.verbs?.rename ? [{ key: 'rename', rowClass: null, iconLeft: glyph('edit'), label: 'Rename', onClick: () => ask.rename(item.name, item.verbs) }] : []),
              ...(item.verbs?.duplicate ? [{ key: 'duplicate', rowClass: null, iconLeft: glyph('copy'), label: 'Duplicate', onClick: item.verbs.duplicate }] : []),
              ...(item.verbs?.remove ? [{ key: 'remove', rowClass: null, iconLeft: glyph('trash'), label: 'Delete', onClick: () => ask.remove(item.name, item.verbs) }] : []),
            ]} />
            {item.menuItems}
          </>
        )}
      </ContextMenu>
      <SettingsPanel
        open={!!info} variant="rail" title="File" onClose={close}
        footer={info ? fileRailFoot(info, ask, close, editable ? { editing, toggle: () => setEditing((v) => !v) } : null) : undefined}
      >
        {info && <FileRailBody key={info.openId} item={info} editing={editing} onRenamed={(name) => setInfo((i) => i && { ...i, name })} />}
      </SettingsPanel>
    </MenuCtx.Provider>
  )
}
