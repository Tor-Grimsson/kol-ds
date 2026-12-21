import { useEffect, useState } from 'react'
import { Button, MenuDropdown, LabeledControl, clearDraft, listDrafts, mediaSettingsSections, useModal } from '@kolkrabbi/kol-component'

const VIEWS = [
  { value: 'columns', label: 'Columns' },
  { value: 'rows', label: 'Rows' },
  { value: 'grid', label: 'Grid' },
]
const viewPatch = (v) => ({ view: v, folderView: v === 'rows' ? 'rows' : 'columns', ...(v === 'grid' && { layout: 'grid' }) })

export function useSettings({ client, media, view, setView, resetView }) {
  const modal = useModal()
  const bucket = media.bucketId
  const [data, setData] = useState({ objects: [], folders: {} })
  const [nonce, setNonce] = useState(0)
  useEffect(() => {
    let live = true
    Promise.all([client.listMedia('', { bucket }), client.folderInfo(bucket)])
      .then(([objects, folders]) => live && setData({ objects, folders }))
    return () => { live = false }
  }, [bucket, nonce, media.refreshKey]) // eslint-disable-line react-hooks/exhaustive-deps

  const setDefaultView = (v) => setView({ ...view, ...viewPatch(v) })

  const counts = {}
  for (const o of data.objects) for (const t of o.tags ?? []) counts[t] = (counts[t] ?? 0) + 1
  for (const f of Object.values(data.folders)) for (const t of f.tags ?? []) counts[t] = (counts[t] ?? 0) + 1
  const tags = Object.entries(counts).sort((a, b) => a[0].localeCompare(b[0]))
  const renameTag = async (from) => {
    const to = (await modal.prompt(`Rename #${from} everywhere (an existing tag's name merges the two):`, from, { okLabel: 'Rename' }))?.trim().toLowerCase()
    if (!to || to === from) return
    const swap = (list) => [...new Set(list.map((t) => (t === from ? to : t)))]
    for (const o of data.objects) if (o.tags?.includes(from)) await client.setTags(o.key, swap(o.tags), bucket)
    for (const [path, f] of Object.entries(data.folders)) if (f.tags?.includes(from)) await client.setTags(path, swap(f.tags), bucket)
    setNonce((n) => n + 1)
  }
  const removeTag = async (tag) => {
    if (!(await modal.confirm(`Remove #${tag} from ${counts[tag]} item${counts[tag] === 1 ? '' : 's'}? The files stay.`, { okLabel: 'Remove' }))) return
    for (const o of data.objects) if (o.tags?.includes(tag)) await client.setTags(o.key, o.tags.filter((t) => t !== tag), bucket)
    for (const [path, f] of Object.entries(data.folders)) if (f.tags?.includes(tag)) await client.setTags(path, f.tags.filter((t) => t !== tag), bucket)
    setNonce((n) => n + 1)
  }

  const clearDrafts = async () => {
    const all = listDrafts(bucket)
    if (!all.length) { await modal.alert('No unsaved drafts in this bucket.'); return }
    if (!(await modal.confirm(`Throw away ${all.length} unsaved draft${all.length === 1 ? '' : 's'}? Saved files are not touched.`, { okLabel: 'Throw away' }))) return
    for (const d of all) clearDraft(bucket, d.key)
  }

  const sections = [
    { label: 'Browse', rows: [
      { label: 'Default view', hint: 'where Browse opens, for this bucket',
        render: () => <MenuDropdown options={VIEWS} value={view.view ?? 'columns'} onChange={setDefaultView} ariaLabel="Default view" className="w-full" /> },
      { label: 'Default bucket', hint: 'which store Browse opens on',
        render: () => <MenuDropdown options={media.buckets.map((b) => ({ value: b.id, label: b.label }))} value={bucket} onChange={(v) => media.switchBucket(v)} ariaLabel="Default bucket" className="w-full" /> },
    ] },
    { label: 'Data', rows: [
      { label: 'Unsaved drafts', hint: 'kept in this browser only, never sent anywhere',
        render: () => <Button size="xs" onClick={clearDrafts}>Throw away drafts</Button> },
      { label: 'Clear changes', hint: "the fixture's files, tags and favourites back to the seed",
        render: () => <Button size="xs" onClick={() => { media.clearChanges(); setNonce((n) => n + 1) }}>Clear changes</Button> },
      { label: 'Reset preferences', hint: "this bucket's display rows back to the defaults",
        render: () => <Button size="xs" onClick={resetView}>Reset preferences</Button> },
    ] },
    ...mediaSettingsSections({ settings: view, onChange: setView }),
  ]

  const tagsTab = {
    value: 'tags', label: 'TAGS', title: 'Tags', subtitle: `${tags.length} in ${media.bucket.label}`,
    content: (
      <div className="flex flex-col gap-2 max-w-[720px]">
        {tags.length === 0 && <p className="kol-mono-12 text-fg-48">No tags yet — add them in Browse, in a file's preview.</p>}
        {tags.map(([t, n]) => (
          <LabeledControl key={t} label={`#${t}`} hint={`${n} item${n === 1 ? '' : 's'}`} align="end">
            <span className="flex items-center gap-2">
              <Button size="xs" variant="ghost" onClick={() => renameTag(t)}>Rename</Button>
              <Button size="xs" variant="ghost" onClick={() => removeTag(t)}>Remove</Button>
            </span>
          </LabeledControl>
        ))}
      </div>
    ),
  }

  return { sections, tabs: [tagsTab], themeIn: 'masthead', page: true, filters: true }
}
