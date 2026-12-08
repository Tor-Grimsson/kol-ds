import { useEffect, useMemo, useState } from 'react';
import { PageShell } from '@kolkrabbi/kol-shell';
import MediaLibrary from '@kolkrabbi/kol-component/organisms/MediaLibrary';
import MediaPicker from '@kolkrabbi/kol-component/organisms/MediaPicker';
import IconFrame from '@kolkrabbi/kol-component/atoms/IconFrame';
import { Tooltip } from '@kolkrabbi/kol-component/utilities/Popover';
import { useTheme } from '@kolkrabbi/kol-framework/src/theme.js';
import { kindOf } from '@kolkrabbi/kol-component/utilities/mediaKinds';
import { useModal } from '@kolkrabbi/kol-component/molecules/Modal';
import { SettingsPanel, SettingsSections, SettingsFooter, TabsRow } from '@kolkrabbi/kol-component';
import { mediaSettingsSections } from '@kolkrabbi/kol-component/organisms/MediaLibraryPages';
import { isOptimisable, prepareUpload } from '@kolkrabbi/kol-media-client';
import KindOverview from './KindOverview';
import { BUCKETS, setBucket, publicUrl, uploadFile, renameObject, deleteObject, mediaClient } from './lib/fixture';
import { getSession, signIn, signOut, loadPrefs, savePref } from './lib/session';
import { DEFAULTS, loadSettings, saveSettings, resetSettings, loadUploadChoice, saveUploadChoice } from './lib/settings';
// The folder tree, read off the fixture's store (kol-website bakes it to data/folder-tree.json): folders per bucket,
// so the columns draw with no fetch. The explorer takes it as the `folderTree` seam.
const bakedTree = mediaClient.folderTree();

/* ON THE CURRENT MEDIA PACKAGES (2026-10-06) — the shape of kol-ds-ui's own apps/media, on the live
 * API instead of its fixture: `PageShell` is the tool frame (app anatomy § Tool frame), and
 * `MediaLibrary variant="explorer"` is ONE surface with the browser and the files wall as two views
 * behind a switch and its own keys (B F R C G · K). `phoneTabs` stays off, as in the DS's own app — on, its pill sat over the crumb line at 390. This file used to stack
 * `browse` and `library` as two full-height surfaces and carry the phone tabs itself. */

const TITLE = 'KOL-R2B2';

// Only stills make a useful 44px tile. Against a LIVE bucket a video thumb pulls the whole object
// for a 44px tile, and some of those are 400 MB — the DS draws a kind glyph for everything else.
const THUMBABLE = new Set(['image']);

/* How a date READS is ours, not the DS's — that is why `formatDate` is a seam beside
 * `formatSize` (component 0.209.0). Short local date (`28.8.2026`), because the meta line
 * cannot wrap and an ISO stamp fills it alone. */
const formatDate = (iso) => {
  if (!iso) return '';
  const d = new Date(iso);
  return Number.isNaN(+d) ? iso : `${d.getDate()}.${d.getMonth() + 1}.${d.getFullYear()}`;
};

/* THE THEME TOGGLE — in the settings drawer's footer, beside the reset icon, in the SAME chip
 * (user 2026-08-28), through the `settingsFooter` seam. Same `IconFrame variant="nav" size="sm"`
 * as reset, driven by the framework's own `useTheme`. */
function ThemeChip() {
  const { theme, cycle } = useTheme();
  const dark = theme === 'dark';
  return (
    <IconFrame
      name="mode-toggle-01"
      variant="nav"
      size="sm"
      onClick={cycle}
      title={dark ? 'Switch to light' : 'Switch to dark'}
      aria-label={dark ? 'Switch to light' : 'Switch to dark'}
    />
  );
}

/* The Shortcuts tab of the settings rail — the explorer's keys. N is left out: this API has
 * no create-folder endpoint, so the explorer never binds it. */
const SHORTCUTS = [
  { section: 'Views', items: [
    { id: 'b', label: 'Browse', combo: 'B' },
    { id: 'f', label: 'Files', combo: 'F' },
    { id: 'r', label: 'Rows', combo: 'R' },
    { id: 'c', label: 'Columns', combo: 'C' },
    { id: 'g', label: 'Grid', combo: 'G' },
  ] },
  { section: 'Tool', items: [
    { id: 'info', label: 'Get info', combo: '⌘I' },
    { id: 'k', label: 'What is in this bucket', combo: 'K' },
    { id: 'comma', label: 'Settings', combo: ',' },
    { id: 's', label: 'Shortcuts', combo: 'S' },
    { id: 'esc', label: 'Close', combo: 'Esc' },
  ] },
];

/* THE SETTINGS RAIL — Settings · Shortcuts tabs, the hub rail's anatomy (kol-shell HubSettingsRail) from the same
 * kol-component parts. Not HubSettingsRail itself: its footer is theme + reset only, and media's footer carries the
 * sign-in, store and kinds icons. MediaLibrary hands its gear over through `onOpenSettings`. */
const RAIL_TABS = [{ id: 'settings', label: 'Settings' }, { id: 'shortcuts', label: 'Shortcuts' }];

function MediaSettingsRail({ open, onClose, tab, onTab, settings, onChange, onReset, footer }) {
  if (!open) return null;
  return (
    <SettingsPanel variant="rail" title="Settings" onClose={onClose} footer={<SettingsFooter onReset={onReset} resetLabel="Reset preferences">{footer}</SettingsFooter>}>
      <TabsRow look="text" size={12} tracked overflow="wrap" className="gap-x-6" tabs={RAIL_TABS} value={tab} onChange={onTab} ariaLabel="Settings tabs" />
      {tab === 'settings'
        ? <SettingsSections sections={[...mediaSettingsSections({ settings, onChange }), skinSection({ settings, onChange })]} divided />
        : <SettingsSections divided sections={SHORTCUTS.map((s) => ({ label: s.section, rows: s.items.map((k) => ({ id: k.id, label: k.label, type: 'key', value: k.combo })) }))} />}
    </SettingsPanel>
  );
}

/* THE SKIN (plan-2026-12-06-folio-in-kolbox W6.0): a second look for the whole app, never a replacement. Kolbox stamps
 * `data-theme-variant="kolbox"` on <html> and the theme's variables do the rest; Default removes it. Light and dark stay
 * the footer's toggle. */
const SKINS = [{ value: 'default', label: 'Default' }, { value: 'kolbox', label: 'Kolbox' }];
const skinSection = ({ settings, onChange }) => ({ rows: [
  { label: 'Skin', align: 'fill',
    render: () => <TabsRow variant="track" choice tabs={SKINS} value={settings.skin} onChange={(v) => onChange({ ...settings, skin: v })} ariaLabel="Skin" /> },
] });

// The last-used bucket survives a reload (localStorage; falls back to r2).
const BUCKET_KEY = 'kol-r2b2:bucket';
const initialBucket = () => {
  try { const v = localStorage.getItem(BUCKET_KEY); if (v && BUCKETS[v]) { setBucket(v); return v; } } catch { /* private mode */ }
  return 'r2';
};

export default function App() {
  /* THE ONE SIGN-IN (lib/session.js): the private bucket shows only signed in, and which buckets
     show at all is the owner's setting in D1, so it follows him to another device. */
  const [signed, setSigned] = useState(false);
  const [shown, setShown] = useState(null); // bucket ids, null = all
  useEffect(() => {
    getSession().then(async (ok) => {
      setSigned(ok);
      if (ok) setShown((await loadPrefs()).buckets ?? null);
    });
  }, []);
  const visible = useMemo(
    () => Object.values(BUCKETS).filter((b) => (signed || !b.signedIn) && (!shown || shown.includes(b.id))),
    [signed, shown],
  );
  /* MediaLibrary memoises `client.buckets()` on the client's identity — a new list is a new client. */
  const client = useMemo(() => ({ ...mediaClient, buckets: () => visible }), [visible]);

  // The folder path lives in the URL hash (#img/04-collections/) so browser
  // Back/Forward walk folders and a reload lands where you were.
  const [prefix, setPrefixState] = useState(() => decodeURIComponent(location.hash.slice(1)));
  const setPrefix = (next) => {
    setPrefixState(next);
    const hash = next ? `#${encodeURIComponent(next).replace(/%2F/g, '/')}` : '';
    if (location.hash !== hash) history.pushState(null, '', hash || location.pathname);
  };
  useEffect(() => {
    const onPop = () => setPrefixState(decodeURIComponent(location.hash.slice(1)));
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);
  const [refreshKey, setRefreshKey] = useState(0);
  /* THE BAKED TREE, LIVE-EDITED: the explorer unions it with the live listing, so a folder deleted, renamed or moved here
   * stayed on screen until the next `pnpm media-manifest` (user 2026-10-30: "I tried to delete a folder but it didnt
   * get deleted"). Each folder verb rewrites the paths under it, for the session; the next bake makes it permanent. */
  const [folderTree, setFolderTree] = useState(bakedTree);
  const retree = (from, to) => setFolderTree((t) => {
    const b = t[bucketId];
    if (!b || !from.endsWith('/')) return t;
    const move = (k) => (k.startsWith(from) ? (to ? to + k.slice(from.length) : null) : k);
    const folders = b.folders.map(move).filter(Boolean);
    const counts = Object.fromEntries(Object.entries(b.counts ?? {}).map(([k, v]) => [move(k), v]).filter(([k]) => k));
    return { ...t, [bucketId]: { ...b, folders, counts } };
  });
  const touched = () => setRefreshKey((k) => k + 1);
  const [bucketId, setBucketId] = useState(initialBucket);
  const [settings, setSettings] = useState(() => loadSettings(bucketId));
  const [overviewOpen, setOverviewOpen] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [railTab, setRailTab] = useState(null); // null = the rail is closed
  const bucket = BUCKETS[bucketId];
  useEffect(() => {
    if (settings.skin === 'kolbox') document.documentElement.setAttribute('data-theme-variant', 'kolbox');
    else document.documentElement.removeAttribute('data-theme-variant');
  }, [settings.skin]);
  useEffect(() => {
    if (visible.length && !visible.some((b) => b.id === bucketId)) switchBucket(visible[0].id);
  }, [visible]); // eslint-disable-line react-hooks/exhaustive-deps

  /* , — the settings rail; S — the same rail on its Shortcuts tab. Ignored while typing or with a modifier. */
  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
      const el = e.target;
      if (el?.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el?.tagName ?? '')) return;
      const want = e.key === ',' ? 'settings' : e.key === 's' ? 'shortcuts' : null;
      if (!want) return;
      e.preventDefault();
      setRailTab((cur) => (cur === want ? null : want));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Persist on every change. `null` is the panel's reset signal.
  const applySettings = (next) => {
    if (next === null) {
      const back = resetSettings(bucketId);
      setSettings(back);
      return;
    }
    setSettings(next);
    saveSettings(bucketId, next);
  };

  const switchBucket = (id) => {
    if (!BUCKETS[id]) return;
    const next = loadSettings(id);
    setBucket(id);
    setBucketId(id);
    try { localStorage.setItem(BUCKET_KEY, id); } catch { /* private mode */ }
    setSettings(next);
    setPrefix('');
    touched();
  };

  /* Multi-bucket browse prefixes every key with a virtual root (`KOL-R2B2/<bucket label>/`) so the
   * three stores share one tree. The seams are handed those prefixed paths and need the
   * bucket-relative key back — the counts are keyed that way and `publicUrl` builds from it. */
  const unroot = (p) => {
    const vroot = `${TITLE}/${bucket.label}/`;
    return p.startsWith(vroot) ? p.slice(vroot.length) : p;
  };

  /* A folder's own meta line, a lookup in the baked tally — never a count over 3443 keys. */
  const folderMeta = (path) => {
    const c = folderTree[bucketId]?.counts?.[unroot(path)];
    return c ? `${c.files} item${c.files === 1 ? '' : 's'}` : '';
  };

  /* The 44px tile: both stores serve ORIGINALS, held back by `loading="lazy"`. */
  const thumbnailFor = (o) =>
    THUMBABLE.has(kindOf(o))
      /* `storageKey` is the permanent R2 key the bytes live at; `key` is the path (2026-10-13) */
      ? <img src={publicUrl(o.storageKey ?? unroot(o.key))} alt="" loading="lazy" decoding="async" className="w-full h-full object-cover" />
      : null;

  /* THE FILE VERBS, on the live API (R2 only — the B2 adapter is read-only). `move` is `rename`
   * with a new parent; the endpoints are `/api/rename` and `/api/object`. No create-folder, no
   * trash — R2 has neither, and the explorer shows only the verbs it is given. */
  const fileActions = bucket.writable ? {
    rename: async (from, to) => { await renameObject(unroot(from), unroot(to)); retree(unroot(from), unroot(to)); touched(); },
    move: async (path, destFolder) => {
      const name = path.replace(/\/$/, '').split('/').pop();
      const to = `${unroot(destFolder)}${name}${path.endsWith('/') ? '/' : ''}`;
      await renameObject(unroot(path), to);
      retree(unroot(path), to);
      touched();
    },
    remove: async (path) => { await deleteObject(unroot(path)); retree(unroot(path), null); touched(); },
  } : undefined;

  /* THE UPLOAD QUESTION (kol-media-client 0.5.0 + component 0.248.0, ticket
   * upload-dialog-optimise-and-keep-originals): a batch holding a raster still asks once — web-optimise,
   * keep originals — defaulting to this bucket's last answer. No raster, no question: as-is. `null` =
   * cancelled. The shape is kol-ds-ui apps/media-fixture `wiring.jsx` `onDropFiles`. */
  const modal = useModal();
  const askUpload = async (files) => {
    if (!files.some(isOptimisable)) return { optimise: false, keepOriginals: false };
    const last = loadUploadChoice(bucketId);
    const { ok, values } = await modal.confirm('Web-optimise raster images?', {
      okLabel: 'Upload',
      options: [
        { id: 'optimise', label: 'Optimise', hint: '≤2560 px, ≤500 KB', defaultValue: last.optimise },
        { id: 'keepOriginals', label: 'Keep originals', hint: 'original/<name>', defaultValue: last.keepOriginals },
      ],
    });
    if (!ok) return null;
    saveUploadChoice(bucketId, values);
    return values;
  };

  /* Desktop files dropped on a folder go up through the same `/api/upload` the drop pool uses. */
  const onDropFiles = bucket.writable ? async (files, folder) => {
    const list = Array.from(files);
    const opts = await askUpload(list);
    if (!opts) return;
    for (const f of list) {
      for (const { key, blob } of await prepareUpload(f, { folder: unroot(folder), ...opts })) await uploadFile(blob, key);
    }
    touched();
  } : undefined;

  /* THE SETTINGS FOOTER, the DS media app's arrangement (kol-ds-ui apps/media-fixture tool.jsx): the kind
   * overview is a reference, not a daily control, so it sits in the drawer beside the theme chip, not
   * in the header. Uploads are the explorer's own — a desktop drop on a folder, or right-click
   * "Upload into …" — both through `onDropFiles`; the header Upload button and its drop pool
   * (UploadZone, pre-explorer) retired 2026-10-09. */
  const onLock = async () => {
    if (signed) {
      await signOut();
      setSigned(false);
      setShown(null);
      return;
    }
    const password = await modal.prompt('Password', '', { type: 'password', okLabel: 'Sign in' });
    if (!password) return;
    if (!(await signIn(password))) return modal.alert('Wrong password');
    setSigned(true);
    setShown((await loadPrefs()).buckets ?? null);
  };

  /* Which buckets show — one toggle each, saved to D1 (signed in only: prefs sit behind the sign-in). */
  const onStores = async () => {
    const all = Object.values(BUCKETS).filter((b) => signed || !b.signedIn);
    const { ok, values } = await modal.confirm('Store', {
      options: all.map((b) => ({ id: b.id, label: b.label, defaultValue: !shown || shown.includes(b.id) })),
    });
    if (!ok) return;
    const next = all.filter((b) => values[b.id]).map((b) => b.id);
    if (!next.length) return;
    setShown(next);
    await savePref('buckets', next);
  };

  const settingsFooter = (
    <>
      <ThemeChip />
      <Tooltip label={signed ? 'Sign out' : 'Sign in'}>
        <IconFrame name={signed ? 'user' : 'lock'} variant="nav" size="sm" onClick={onLock} aria-label={signed ? 'Sign out' : 'Sign in'} />
      </Tooltip>
      {signed && (
        <Tooltip label="Store">
          <IconFrame name="database" variant="nav" size="sm" onClick={onStores} aria-label="Store" />
        </Tooltip>
      )}
      <Tooltip label="What is in this bucket">
        <IconFrame name="grid" variant="nav" size="sm" onClick={() => setOverviewOpen(true)} aria-label="What is in this bucket" />
      </Tooltip>
    </>
  );

  return (
    /* THE TOOL FRAME: PageShell fixed · bleed — the page the tool gets inside a hub, so alone and
       in a shell are one geometry. `gap-10` IS the page rhythm (user 2026-08-27: the air goes
       BETWEEN the units, never inside one). `r2b2-browse` is the count-line hook. */
    /* the page's ground is the theme's media ground (kolbox the panel, as kol-fxr's media window), unset the surface */
    <PageShell mode="fixed" className="gap-10 [--kol-shell-page-wash:var(--kol-media-page-ground,var(--kol-surface-primary))]">
      <MediaLibrary
        variant="explorer"
        client={client}
        title={TITLE}
        bucket={bucketId}
        onBucketChange={switchBucket}
        bucketLevel
        settings={settings}
        /* the page resolves "reset" from these — without them it falls back to its own base */
        defaults={DEFAULTS}
        onSettingsChange={applySettings}
        onOpenSettings={() => setRailTab('settings')}
        refreshKey={refreshKey}
        folderTree={folderTree}
        folderMeta={folderMeta}
        thumbnailFor={thumbnailFor}
        formatDate={formatDate}
        fileActions={fileActions}
        onDropFiles={onDropFiles}
        keys
        onKinds={() => setOverviewOpen((v) => !v)}
        onMedia={() => setPickerOpen(true)}
        prefix={prefix}
        onPrefix={setPrefix}
        autoFocus
        className="gap-10 r2b2-browse"
      />


      {/* the Media window every app opens to pick a file (plan-2026-12-06-media-kolbox 3.2); here it shows the pick's URL copied */}
      {/* the compact window in every skin (his 2026-12-08: "I just wanted to see this in default"); Default opened the explorer layout until then */}
      <MediaPicker open={pickerOpen} onClose={() => setPickerOpen(false)} client={client} accept={() => true}
        onSelect={(url) => navigator.clipboard?.writeText(url)} />

      {/* A tile opens that kind's file large, inside the same dialog — the grid is a step, not a filter. */}
      <KindOverview
        open={overviewOpen}
        onClose={() => setOverviewOpen(false)}
        client={client}
        buckets={visible}
      />

      <MediaSettingsRail
        open={railTab != null}
        onClose={() => setRailTab(null)}
        tab={railTab ?? 'settings'}
        onTab={setRailTab}
        settings={settings}
        onChange={applySettings}
        onReset={() => applySettings(null)}
        footer={settingsFooter}
      />
    </PageShell>
  );
}
