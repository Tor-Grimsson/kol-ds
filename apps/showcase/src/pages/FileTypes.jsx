import { useState } from 'react'
import { EXT_KINDS, KIND_LABEL, KindPreview, MediaTile, MediaViewer } from '@kolkrabbi/kol-component'
import { DocHeader, DocSection } from '@kolkrabbi/kol-workshop'
import useFullWidth from '../useFullWidth.js'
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

const Types = ({ types, onOpen }) => (
  <ul className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-x-4 gap-y-8">
    {types.map(({ kind, exts, text, poster, file }) => {
      const open = (e) => !e.target.closest('button') && onOpen(FILES.indexOf(file))
      return (
        <li key={kind} data-kind={kind} className="flex min-w-0 flex-col gap-2">
          <MediaTile name={KIND_LABEL[kind]} onClick={open} onDoubleClick={open}
            preview={kind === 'image' ? <img src={file.url} alt="" loading="lazy" /> : <span className="kol-media-thumb flex size-full items-center justify-center overflow-hidden"><KindPreview fit="tile" o={file} poster={poster} /></span>} />
          <p className="kol-ui-body text-center text-body">{exts.join(', ')}</p>
          {text && <p className="kol-ui-body text-center text-balance text-meta">{text}</p>}
        </li>
      )
    })}
  </ul>
)

/** Every kind of file KindPreview knows, a sample of each, opening in MediaViewer's window. */
export default function FileTypes() {
  const [index, setIndex] = useState(null)
  useFullWidth()
  return (
    <article className="flex w-full min-w-0 flex-col gap-10">
      <DocHeader title="File types" lede="Every kind of file KOL can preview, with a sample of each. Press one to open it." />
      <DocSection id="drawn" title="With a preview"><Types types={DRAWN} onOpen={setIndex} /></DocSection>
      <DocSection id="without-a-preview" title="Without a preview"><Types types={ICONS} onOpen={setIndex} /></DocSection>
      <MediaViewer variant="window" files={FILES} index={index} onIndex={setIndex} meta={labelOf} onClose={() => setIndex(null)} />
    </article>
  )
}
