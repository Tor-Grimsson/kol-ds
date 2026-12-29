import { useEffect, useMemo, useState } from 'react';
import { HubSettingsRail, MobileBrowse, PageShell, PhoneLayout, useStyle } from '@kolkrabbi/kol-shell';
import MediaLibrary from '@kolkrabbi/kol-component/organisms/MediaLibrary';
import MediaPicker from '@kolkrabbi/kol-component/organisms/MediaPicker';
import Button from '@kolkrabbi/kol-component/atoms/Button';
import useMobile from '@kolkrabbi/kol-component/hooks/useMobile';
import { Tooltip } from '@kolkrabbi/kol-component/utilities/Popover';
import { kindOf } from '@kolkrabbi/kol-component/utilities/mediaKinds';
import { useModal } from '@kolkrabbi/kol-component/molecules/Modal';
import { mediaSettingsSections } from '@kolkrabbi/kol-component/organisms/MediaLibraryPages';
import { isOptimisable, prepareUpload } from '@kolkrabbi/kol-media-client';
import KindOverview from './KindOverview';
import { BUCKETS, setBucket, publicUrl, uploadFile, renameObject, deleteObject, mediaClient } from './lib/fixture';
import { getSession, signIn, signOut, loadPrefs, savePref } from './lib/session';
import { DEFAULTS, loadSettings, saveSettings, resetSettings, loadUploadChoice, saveUploadChoice } from './lib/settings';
const bakedTree = mediaClient.folderTree();

const TITLE = 'KOL-R2B2';

const THUMBABLE = new Set(['image']);

const formatDate = (iso) => {
  if (!iso) return '';
  const d = new Date(iso);
  return Number.isNaN(+d) ? iso : `${d.getDate()}.${d.getMonth() + 1}.${d.getFullYear()}`;
};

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
    { id: 'comma', label: 'Settings', combo: '⌘,' },
    { id: 's', label: 'Shortcuts', combo: 'S' },
    { id: 'esc', label: 'Close', combo: 'Esc' },
  ] },
];

const BUCKET_KEY = 'kol-r2b2:bucket';
const initialBucket = () => {
  try { const v = localStorage.getItem(BUCKET_KEY); if (v && BUCKETS[v]) { setBucket(v); return v; } } catch {   }
  return 'r2';
};

export default function App({ startSkin }) {
  const phone = useMobile();
  const [signed, setSigned] = useState(false);
  const [shown, setShown] = useState(null);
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
  const client = useMemo(() => ({ ...mediaClient, buckets: () => visible }), [visible]);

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
  const [settings, setSettings] = useState(() => loadSettings(bucketId, startSkin));
  const [overviewOpen, setOverviewOpen] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [railTab, setRailTab] = useState(null);
  const bucket = BUCKETS[bucketId];
  useStyle(settings.skin === 'kolbox' ? 'kolbox' : 'default');
  useEffect(() => {
    if (visible.length && !visible.some((b) => b.id === bucketId)) switchBucket(visible[0].id);
  }, [visible]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
      const el = e.target;
      if (el?.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el?.tagName ?? '')) return;
      const want = e.key === 's' ? 'shortcuts' : null;
      if (!want) return;
      e.preventDefault();
      setRailTab((cur) => (cur === want ? null : want));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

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
    const next = loadSettings(id, settings.skin);
    setBucket(id);
    setBucketId(id);
    try { localStorage.setItem(BUCKET_KEY, id); } catch {   }
    setSettings(next);
    setPrefix('');
    touched();
  };

  const unroot = (p) => {
    const vroot = `${TITLE}/${bucket.label}/`;
    return p.startsWith(vroot) ? p.slice(vroot.length) : p;
  };

  const folderMeta = (path) => {
    const c = folderTree[bucketId]?.counts?.[unroot(path)];
    return c ? `${c.files} item${c.files === 1 ? '' : 's'}` : '';
  };

  const thumbnailFor = (o) =>
    THUMBABLE.has(kindOf(o))
      ? <img src={publicUrl(o.storageKey ?? unroot(o.key))} alt="" loading="lazy" decoding="async" className="w-full h-full object-cover" />
      : null;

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

  const onDropFiles = bucket.writable ? async (files, folder) => {
    const list = Array.from(files);
    const opts = await askUpload(list);
    if (!opts) return;
    for (const f of list) {
      for (const { key, blob } of await prepareUpload(f, { folder: unroot(folder), ...opts })) await uploadFile(blob, key);
    }
    touched();
  } : undefined;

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
      <Tooltip label={signed ? 'Sign out' : 'Sign in'}>
        <Button iconOnly={signed ? 'user' : 'lock'} onClick={onLock} aria-label={signed ? 'Sign out' : 'Sign in'} />
      </Tooltip>
      {signed && (
        <Tooltip label="Store">
          <Button iconOnly="database" onClick={onStores} aria-label="Store" />
        </Tooltip>
      )}
      <Tooltip label="What is in this bucket">
        <Button iconOnly="grid" onClick={() => { if (phone) setRailTab(null); setOverviewOpen(true); }} aria-label="What is in this bucket" />
      </Tooltip>
    </>
  );

  const library = (
      <MediaLibrary
        variant="explorer"
        mobilePage={(parts) => <MobileBrowse title={TITLE} {...parts} />}
        client={client}
        title={TITLE}
        bucket={bucketId}
        onBucketChange={switchBucket}
        bucketLevel
        settings={settings}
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
  );
  const windows = (
    <>
      <MediaPicker open={pickerOpen} onClose={() => setPickerOpen(false)} client={client} accept={() => true}
        onSelect={(url) => navigator.clipboard?.writeText(url)} />

      {!phone && (
        <KindOverview
          open={overviewOpen}
          onClose={() => setOverviewOpen(false)}
          client={client}
          buckets={visible}
        />
      )}

      <HubSettingsRail
        frame="window"
        open={railTab != null}
        onOpen={() => setRailTab('settings')}
        onClose={() => setRailTab(null)}
        tab={railTab ?? 'settings'}
        onTabChange={setRailTab}
        sections={mediaSettingsSections({ settings, onChange: applySettings })}
        shortcuts={SHORTCUTS}
        onReset={() => applySettings(null)}
        foot={settingsFooter}
      />
    </>
  );

  if (phone) return (
    <>
      <PhoneLayout data-app="media"
        rail={overviewOpen ? { title: 'What is in the buckets', onClose: () => setOverviewOpen(false), content: <KindOverview phone open client={client} buckets={visible} /> } : undefined}>
        {library}
      </PhoneLayout>
      {windows}
    </>
  );
  return (
    <PageShell mode="fixed" className="gap-10 [--kol-shell-page-wash:var(--kol-page-ground)]">
      {library}
      {windows}
    </PageShell>
  );
}
