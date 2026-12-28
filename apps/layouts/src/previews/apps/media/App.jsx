import { useEffect, useState } from 'react';
import MediaLibrary from '@kolkrabbi/kol-component/organisms/MediaLibrary';
import { createFixtureClient } from 'media-fixture';
import { useFixtureMedia, useMediaTool, TOOL_SHORTCUTS } from 'media-fixture/wiring';

const fixtureClient = createFixtureClient();
import { PageShell, ShortcutsOverlay } from '@kolkrabbi/kol-shell';
import { Button, SectionText, MediaTile, MediaViewer } from '@kolkrabbi/kol-component';

const TITLE = 'MEDIA';

function PickerPage({ variant }) {
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState(null);
  const media = useFixtureMedia({ client: fixtureClient, title: TITLE });
  const { title, folderMeta, thumbnailFor, formatDate, folderTree } = media.props;
  return (
    <PageShell className="gap-10">
      <SectionText level="page"
        headline={`variant="${variant}"`}
        body={variant === 'picker'
          ? 'The browse surface in the modal card: columns · rows · grid, select a file, Use'
          : 'The modal library: its own grid | list listing'}
       
       
      />
      <div className="flex flex-col items-start gap-6">
        <Button variant="primary" size="xs" onClick={() => setOpen(true)}>Pick media</Button>
        {picked && (
          <div className="flex items-start gap-4">
            {picked.kind === 'video'
              ? <video src={picked.url} muted controls className="w-48 rounded border border-oq-08" />
              : <img src={picked.url} alt="" className="w-48 rounded border border-oq-08" />}
            <dl className="kol-mono-12 flex flex-col gap-1">
              <div><dt className="text-fg-32 inline">url </dt><dd className="inline break-all">{picked.url}</dd></div>
              <div><dt className="text-fg-32 inline">contentType </dt><dd className="inline">{picked.contentType}</dd></div>
              <div><dt className="text-fg-32 inline">kind </dt><dd className="inline">{picked.kind}</dd></div>
            </dl>
          </div>
        )}
      </div>
      <MediaLibrary
        variant={variant}
        open={open}
        client={fixtureClient}
        accept={['image', 'video']}
        onClose={() => setOpen(false)}
        onSelect={(url, meta) => setPicked({ url, ...meta })}
        {...(variant === 'picker' ? { title, folderMeta, thumbnailFor, formatDate, folderTree } : {})}
      />
    </PageShell>
  );
}

function ViewerPage() {
  const [items, setItems] = useState([]);
  const [current, setCurrent] = useState(null);
  useEffect(() => {
    let on = true;
    fixtureClient.listMedia('img/01-shoots/', { bucket: 'r2' }).then((objs) => {
      if (!on) return;
      setItems(objs
        .filter((o) => /^image\//.test(o.contentType ?? ''))
        .map((o) => ({ url: fixtureClient.mediaUrl(o.key, 'r2'), alt: o.key.split('/').pop(), kind: 'image', caption: o.key.split('/').pop() })));
    });
    return () => { on = false; };
  }, []);
  return (
    <PageShell className="gap-10">
      <SectionText level="page"
        headline="Viewer"
        body="Framed tiles that open the fullscreen viewer at the tile, paged across the set"
       
       
      />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {items.map((item, i) => (
          <MediaTile key={item.url} preview={<img src={item.url} alt={item.alt} loading="lazy" />} name={item.caption} onClick={() => setCurrent(i)} />
        ))}
      </div>
      <MediaViewer open={current != null} media={items} index={current ?? 0} onIndexChange={setCurrent} onClose={() => setCurrent(null)} />
    </PageShell>
  );
}

const route = () => location.pathname.slice(import.meta.env.BASE_URL.length).replace(/\/+$/, '');

export default function App() {
  const r = route();
  if (r === 'picker' || r === 'picker/a') return <PickerPage variant="picker" />;
  if (r === 'picker/b') return <PickerPage variant="modal" />;
  if (r === 'viewer') return <ViewerPage />;
  return <Library variant={r === 'library' ? r : 'explorer'} />;
}

function Library({ variant }) {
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
  const media = useFixtureMedia({ client: fixtureClient, title: TITLE, setPrefix });
  const tool = useMediaTool({ client: fixtureClient, media });
  const [shortcutsOpen, setShortcutsOpen] = useState(false);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 's' || e.metaKey || e.ctrlKey || e.altKey) return;
      const el = e.target;
      if (el?.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el?.tagName ?? '')) return;
      e.preventDefault();
      setShortcutsOpen((v) => !v);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <PageShell mode="fixed" className="gap-10">
      <MediaLibrary
        variant={variant}
        {...media.props}
        {...tool.props}
        prefix={prefix}
        onPrefix={setPrefix}
        autoFocus
        className="gap-10 media-browse"
      />

      {shortcutsOpen && <ShortcutsOverlay shortcuts={TOOL_SHORTCUTS} onClose={() => setShortcutsOpen(false)} />}

      {tool.overlay}
    </PageShell>
  );
}
