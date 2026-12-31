import { useLayoutEffect, useMemo, useState, useSyncExternalStore } from 'react'
import MediaLibrary from './MediaLibrary.jsx'
import { SETTINGS_BASE, useHotkey } from './MediaLibraryPages.jsx'

/* taxonomy-ok: organism, MediaLibrary's explorer with the state a host would hold for it. */

const KEY = 'kol-media'
const EMPTY = {}
const BASE = { ...SETTINGS_BASE, columnHeight: 'fill' }
const baseOf = (defaults, bucket) => ({ ...BASE, ...(defaults?.[bucket] ?? defaults) })

const STORE = (globalThis[Symbol.for('@kolkrabbi/kol-component/MediaFeatureStore')] ??= createStore())

function createStore() {
  const kept = new Map()
  const listeners = new Set()
  const tell = () => listeners.forEach((l) => l())
  if (typeof window !== 'undefined') window.addEventListener('storage', (e) => {
    if (e.key === null) kept.clear()
    else if (!kept.delete(e.key)) return
    tell()
  })
  const read = (key) => {
    if (!kept.has(key)) {
      let found = null
      try { found = JSON.parse(localStorage.getItem(key)) } catch {   }
      kept.set(key, found ?? EMPTY)
    }
    return kept.get(key)
  }
  return {
    read,
    write: (key, change) => {
      const next = change(read(key))
      kept.set(key, next)
      try { localStorage.setItem(key, JSON.stringify(next)) } catch {   }
      tell()
    },
    subscribe: (l) => { listeners.add(l); return () => listeners.delete(l) },
  }
}

/**
 * useMediaFeatureSettings: The bucket and the settings MediaFeature keeps, for a host that shows them too. It gives
 * `{ bucket, setBucket, settings, setSettings, reset }`. Every caller on one `storageKey` stays in step, in this tab and
 * in others. The settings are per bucket, in localStorage.
 *
 * `mediaSettingsSections({ settings, onChange: setSettings })` is their rows, for the host's own Settings.
 *
 * @param {string} [storageKey='kol-media']  the same key the MediaFeature has
 * @param {Object} [options]                 `{ defaults }`, the same defaults the MediaFeature has
 */
export function useMediaFeatureSettings(storageKey = KEY, { defaults } = {}) {
  const kept = useSyncExternalStore(STORE.subscribe, () => STORE.read(storageKey), () => EMPTY)
  const bucket = kept.bucket ?? null
  const id = bucket ?? ''
  const settings = { ...baseOf(defaults, bucket), ...kept.settings?.[id] }
  const keep = (own) => STORE.write(storageKey, (k) => ({ ...k, settings: { ...k.settings, [id]: own(k.settings?.[id]) } }))
  return {
    bucket,
    settings,
    setBucket: (next) => STORE.write(storageKey, (k) => ({ ...k, bucket: next })),
    setSettings: (next) => {
      const patch = Object.fromEntries(Object.entries(next).filter(([k, v]) => v !== settings[k]))
      /* the view is said twice, by the toolbar as `view` and by the Columns row as `folderView`: one follows the other */
      if (patch.view && patch.view !== 'grid') patch.folderView = patch.view === 'columns' ? 'columns' : 'rows'
      else if (!patch.view && patch.folderView) patch.view = patch.folderView
      keep((own) => Object.fromEntries(Object.entries({ ...own, ...patch }).filter(([k]) => k in next)))
    },
    reset: () => keep(() => ({})),
  }
}

/**
 * MediaFeature: Media as a place inside another app. The media explorer in the host's frame: no title of its own, because
 * the frame names the place, and it fills the host's canvas, a flex column.
 *
 * It holds what the media app holds by hand: the picked bucket and the settings of each bucket, kept in localStorage. The
 * package names no bucket: the host hands in its own `client`. On its own, media is `MediaLibrary variant="explorer"`; to
 * pick one file over a page it is `MediaPicker`.
 *
 * @param {Object}   client           the media client, as MediaLibrary's and MediaPicker's: `{ listMedia, mediaUrl, buckets? }`
 * @param {string}   [storageKey='kol-media']  where the bucket and the settings are kept
 * @param {Object}   [defaults]       first settings, for every bucket or by bucket id
 * @param {string}   [prefix]         the open folder, when the host holds it
 * @param {Function} [onPrefix]       `(prefix) => void`
 * @param {Function} [onOpenSettings] opens the host's Settings, from the library's settings button and the comma key; unset, the library opens its own
 * @param {Object}   [fileActions]    the writes: `{ rename, move, remove, createFolder, createFile }`; unset, no writes
 * @param {Function} [onDropFiles]    `(files, folder) => void`, for files dropped on a folder
 * @param {Function} [mobilePage]     draws the whole head on mobile, as MediaLibrary's
 * @param {string}   [title='Media']  the first name in the path
 * @param {string}   [className]      extra classes
 *
 * Every other prop goes to MediaLibrary.
 */
export default function MediaFeature({ client, storageKey = KEY, defaults, prefix, onPrefix, onOpenSettings, settingsKey = ',', title = 'Media', className = '', ...library }) {
  const buckets = useMemo(() => client?.buckets?.() ?? [], [client])
  const { bucket, setBucket, settings, setSettings } = useMediaFeatureSettings(storageKey, { defaults })
  const [ownPrefix, setOwnPrefix] = useState('')
  const lost = buckets.length > 0 && !buckets.some((b) => b.id === bucket)
  useLayoutEffect(() => { if (lost) setBucket(buckets[0].id) }, [lost, buckets]) // eslint-disable-line react-hooks/exhaustive-deps
  useHotkey(settingsKey, !!onOpenSettings, onOpenSettings)
  return (
    <div className={`flex min-h-0 flex-1 flex-col overflow-y-auto ${className}`.trim()} data-media-feature>
      <MediaLibrary
        {...library}
        variant="explorer"
        framed
        client={client}
        title={title}
        bucket={bucket ?? undefined}
        onBucketChange={setBucket}
        settings={settings}
        defaults={baseOf(defaults, bucket)}
        onSettingsChange={setSettings}
        view={settings.view}
        onViewChange={(view) => setSettings({ ...settings, view })}
        prefix={prefix ?? ownPrefix}
        onPrefix={(next) => { setOwnPrefix(next); onPrefix?.(next) }}
        onOpenSettings={onOpenSettings}
        settingsKey={settingsKey}
        className={`px-8 pt-3 pb-8 mobile:py-0 ${library.mobilePage ? 'mobile:px-0' : 'mobile:px-(--kol-phone-margin)'}`}
      />
    </div>
  )
}

/**
 * mediaPage: MediaFeature as a host's page, `{ id, icon, label, path, element }`: the shape Folio's `pages` takes, and any
 * app that lists its places as data.
 *
 * @param {Object} props  MediaFeature's props, and `id`, `icon`, `label` or `path` to change the page's own
 */
export function mediaPage({ id = 'media', icon = 'image', label = 'Media', path = '/media', ...props }) {
  return { id, icon, label, path, element: <MediaFeature {...props} /> }
}
