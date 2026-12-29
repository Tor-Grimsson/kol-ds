import { useState } from 'react'
import { EXT_KINDS, KIND_LABEL, KindPreview, MediaTile, MediaViewer } from '@kolkrabbi/kol-component'
import { DocSection } from '@kolkrabbi/kol-workshop'
import notes from '../samples/harbour-notes.md?url'

const ASSETS = import.meta.glob([
  '../../../media-fixture/src/assets/{package.json,pnpm-workspace.yaml,kol-kerner.pdf,TGRotVF.ttf,readme.zip}',
  '../../../media-fixture/src/assets/{credits,client.js,gitignore}.txt',
], { query: '?url', import: 'default', eager: true })
const asset = (file) => ASSETS[`../../../media-fixture/src/assets/${file}`]
const extsOf = (kind) => Object.keys(EXT_KINDS).filter((ext) => EXT_KINDS[ext] === kind)

const DRAWN = [
  { kind: 'image', exts: ['jpg', 'png', 'webp', 'gif', 'avif', ...extsOf('image')], file: { key: 'tt-01.jpg', contentType: 'image/jpeg', url: '/samples/photos/tt-01.jpg' } },
  { kind: 'video', exts: ['mp4', 'mov', 'webm'], poster: '/samples/media/softforms-poster.jpg', file: { key: 'softforms.mp4', contentType: 'video/mp4', url: '/samples/media/softforms.mp4' } },
  { kind: 'playlist', exts: extsOf('playlist'), text: 'A stream. It plays without controls.', poster: '/samples/media/softforms-poster.jpg', file: { key: 'index.m3u8', url: '/samples/media/softforms-hls/index.m3u8' } },
  { kind: 'audio', exts: ['mp3', 'wav', 'flac', 'm4a', 'ogg'], text: 'Its cover, or the file icon when it has none.', file: { key: 'casino.mp3', contentType: 'audio/mpeg', url: '/samples/media/casino.mp3' } },
  { kind: 'pdf', exts: extsOf('pdf'), file: { key: 'kol-kerner.pdf', url: asset('kol-kerner.pdf') } },
  { kind: 'markdown', exts: extsOf('markdown'), text: 'The written page, its frontmatter above it.', file: { key: 'harbour-notes.md', url: notes } },
  { kind: 'text', exts: extsOf('text'), file: { key: 'credits.txt', url: asset('credits.txt') } },
  { kind: 'json', exts: extsOf('json'), file: { key: 'package.json', url: asset('package.json') } },
  { kind: 'yaml', exts: extsOf('yaml'), file: { key: 'pnpm-workspace.yaml', url: asset('pnpm-workspace.yaml') } },
  { kind: 'code', exts: extsOf('code'), file: { key: 'client.js', url: asset('client.js.txt') } },
  { kind: 'font', exts: extsOf('font'), file: { key: 'TGRotVF.ttf', url: asset('TGRotVF.ttf') } },
]
const ICONS = [
  { kind: 'archive', exts: extsOf('archive'), text: 'Shows its icon: what it holds has to be unpacked first.', file: { key: 'readme.zip', url: asset('readme.zip') } },
  { kind: 'segments', exts: ['ts'], text: 'The pieces of a stream, counted as one file. Shows a placeholder.', file: { key: 'segment_000.ts', forcedKind: 'segments', segmentCount: 4 } },
  { kind: 'system', exts: ['.DS_Store', 'Thumbs.db', 'desktop.ini', '.bzEmpty'], text: 'Shows its icon: a file the system left behind.', file: { key: 'Thumbs.db' } },
  { kind: 'other', exts: ['any other'], text: 'Shows its icon with the extension on it.', file: { key: '.gitignore', url: asset('gitignore.txt') } },
]
const ALL = [...DRAWN, ...ICONS]
const FILES = ALL.map((t) => t.file)
const labelOf = (file) => KIND_LABEL[ALL.find((t) => t.file === file).kind]

const tileOf = ({ kind, poster, file }) => (kind === 'image' ? <img src={file.url} alt="" loading="lazy" /> : <span className="kol-media-thumb flex size-full items-center justify-center overflow-hidden"><KindPreview fit="tile" o={file} poster={poster} /></span>)

/** One kind of file: as it stands in the file browser, and as Quick Look opens it. */
function Type({ type, onOpen }) {
  const { kind, exts, text, poster, file } = type
  return (
    <li data-kind={kind} className="flex min-w-0 flex-col gap-3">
      <div>
        <h3 className="kol-ui-title">{KIND_LABEL[kind]}</h3>
        <p className="kol-ui-body text-body">{exts.join(', ')}</p>
      </div>
      <div className="grid grid-cols-[160px_minmax(0,1fr)] items-start gap-4 max-sm:grid-cols-1">
        <MediaTile name={file.key} onClick={onOpen} onDoubleClick={onOpen} preview={tileOf(type)} />
        <div data-quick-look className="flex h-64 flex-col overflow-hidden rounded-[var(--kol-radius-8)] border border-fg-08 bg-surface-secondary">
          <span className="kol-ui-body truncate border-b border-fg-08 px-3 py-2 text-emphasis">{file.key}</span>
          <div className="flex min-h-0 flex-1 items-center-safe justify-center overflow-x-hidden overflow-y-auto">
            {kind === 'image' ? <img src={file.url} alt="" loading="lazy" className="size-full object-contain" /> : <KindPreview o={file} poster={poster} />}
          </div>
        </div>
      </div>
      {text && <p className="kol-ui-body text-meta">{text}</p>}
    </li>
  )
}

/** Every kind of file KindPreview knows, in the file browser and in Quick Look. A press opens it in MediaViewer's window. */
export default function FileTypes() {
  const [index, setIndex] = useState(null)
  return (
    <DocSection id="file-types" title="File types">
      <p className="kol-doc-body">Every kind of file KOL can preview, with a sample of each: in the file browser at the left, in Quick Look at the right. Press one to open it.</p>
      <ul className="m-0 mt-4 grid grid-cols-[repeat(auto-fill,minmax(min(100%,440px),1fr))] gap-x-8 gap-y-10">
        {ALL.map((type) => <Type key={type.kind} type={type} onOpen={() => setIndex(FILES.indexOf(type.file))} />)}
      </ul>
      <MediaViewer variant="window" files={FILES} index={index} onIndex={setIndex} meta={labelOf} onClose={() => setIndex(null)} />
    </DocSection>
  )
}
