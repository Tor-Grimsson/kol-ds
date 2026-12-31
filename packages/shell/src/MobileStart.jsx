import { useMemo, useRef, useState } from 'react'
import { Button, Input, PhoneRail } from '@kolkrabbi/kol-component'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { Press } from './HomeSections.jsx'
import MobileFileList from './MobileFileList.jsx'
import MobileTools from './MobileTools.jsx'
import { PhoneStack } from './PhoneScreen.jsx'

/* taxonomy-ok: organism, an app's whole first screen on mobile, with its files in a rail */

const TEXT_1 = 'text-(length:--kol-phone-text-1) leading-(--kol-phone-text-1-lh)'
const TEXT_2 = 'text-(length:--kol-phone-text-2) leading-(--kol-phone-text-2-lh)'
const isFolder = (f) => !!(f.folder || f.files)
const inside = (files) => files.flatMap((f) => [f, ...(f.files ? inside(f.files) : [])])
const lineOf = (f) => f.sub ?? (isFolder(f) ? `${f.count ?? f.files?.length ?? 0} ${(f.count ?? f.files?.length) === 1 ? 'item' : 'items'}` : undefined)

function FileGrid({ files, onOpen }) {
  return (
    <div className="grid grid-cols-3 gap-x-4 gap-y-6 px-(--kol-phone-margin)" data-mobile-file-grid>
      {files.map((f) => (
        <button key={f.id} type="button" onClick={() => onOpen(f)} data-file-id={f.id} className="flex min-w-0 flex-col items-center outline-none active:opacity-70">
          {f.cover
            ? <span className="flex size-[76px] items-center"><img src={f.cover} alt="" className="max-h-full w-full rounded-(--kol-radius-8) object-cover" /></span>
            : <IconLoader name={isFolder(f) ? 'folder' : f.glyph ?? 'file'} variant={isFolder(f) ? 'solid' : 'outline'} size={76} className="text-oq-48" />}
          <span className={`mt-1 max-w-full truncate ${TEXT_1}`} data-name>{f.name}</span>
          {lineOf(f) && <span className={`max-w-full truncate ${TEXT_2} text-oq-64`}>{lineOf(f)}</span>}
        </button>
      ))}
    </div>
  )
}

/**
 * MobileStart: An app's first screen on mobile. After Apple's Preview. The app's name, a line under it and its icon; its big buttons; then its files in a rail, whose
 * head goes back, names the open folder, and has the grid, the dots and the search joined. A folder opens in the rail; the search looks in all of them.
 *
 * @param {ReactNode} name
 * @param {ReactNode} [line]
 * @param {string|ReactNode} [icon]  the app's icon, a src or a node, 112 square
 * @param {Array}     presses        HomeSections' `presses`, two
 * @param {Array}     files          `[{ id, name, cover?, glyph?, sub?, count?, files? }]`; one with `files` is a folder
 * @param {Function}  [onOpen]       `(file)`, a file that is no folder
 * @param {string}    [title='All files']  the top of the files
 * @param {Array}     [more]         rows for the dots after Icons and List, groups of `{ label, icon?, run }`
 * @param {Function}  [menu]         `(file) => groups`, a file's own dots in the list
 * @param {'grid'|'list'} [defaultView='grid']
 * @param {string}    [placeholder='Search']
 */
export default function MobileStart({ name, line, icon, presses = [], files = [], onOpen, title = 'All files', more = [], menu, defaultView = 'grid', placeholder = 'Search', ...rest }) {
  const foot = useRef(null)
  const [height, setHeight] = useState('half')
  const [view, setView] = useState(defaultView)
  const [trail, setTrail] = useState([])
  const [query, setQuery] = useState(null)
  const at = trail.at(-1)
  const all = useMemo(() => inside(files), [files])
  const words = query?.trim().toLowerCase()
  const here = words ? all.filter((f) => f.name.toLowerCase().includes(words)) : at ? all.find((f) => f.id === at)?.files ?? [] : files
  const open = (f) => { if (!isFolder(f)) { onOpen?.(f); return } setQuery(null); setTrail((t) => (words ? [f.id] : [...t, f.id])) }
  const grid = view === 'grid'
  const looks = [{ label: 'Icons', icon: 'grid', checked: grid, run: () => setView('grid') }, { label: 'List', icon: 'list-bullet', checked: !grid, run: () => setView('list') }]
  const head = query != null
    ? (
      <>
        <Input type="search" autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder={placeholder} aria-label={placeholder} className="min-w-0 flex-1" />
        <Button variant="ghost" iconOnly="close" aria-label="Close the search" onClick={() => setQuery(null)} />
      </>
    )
    : (
      <>
        <Button variant="primary" iconOnly="chevron-left" aria-label="Back" disabled={!at} onClick={() => setTrail((t) => t.slice(0, -1))} />
        <span className="ml-2 min-w-0 flex-1 truncate text-(length:--kol-phone-title) leading-(--kol-phone-title-lh) [font-weight:var(--kol-phone-weight-strong)]" data-mobile-start-place>{at ? all.find((f) => f.id === at)?.name : title}</span>
        <MobileTools ariaLabel="Files" tools={[
          { icon: grid ? 'grid' : 'list-bullet', label: grid ? 'Show as a list' : 'Show as icons', onPress: () => setView(grid ? 'list' : 'grid') },
          { icon: 'more', label: 'More', menu: [looks, ...more] },
          { icon: 'search', label: 'Search', onPress: () => { setQuery(''); setHeight('full') } },
        ]} />
      </>
    )
  return (
    <div data-density="phone" className="fixed inset-0 overflow-hidden bg-surface-primary font-[family-name:var(--kol-font-family-sans)] text-surface-on-primary" data-mobile-screen data-mobile-start {...rest}>
      <div className="flex items-center justify-between gap-4 px-(--kol-phone-margin) pt-[calc(var(--kol-safe-top)+48px)] pb-6">
        <div className="min-w-0">
          <h1 className="m-0 truncate text-[48px] leading-[52px] font-bold">{name}</h1>
          {line && <p className={`m-0 mt-2 max-w-48 ${TEXT_1} text-oq-64`}>{line}</p>}
        </div>
        {typeof icon === 'string' ? <img src={icon} alt="" className="size-28 shrink-0 rounded-[26px]" /> : icon}
      </div>
      <PhoneStack>{presses.map((p) => <Press key={p.label} press={p} phone />)}</PhoneStack>
      <span ref={foot} aria-hidden="true" className="block h-8" />
      <PhoneRail label="Files" rest={height} onRest={setHeight} top="safe" half={foot} head={head}>
        <div key={words ? 'found' : at ?? 'top'} className="pt-4 pb-[91px]">
          {!here.length ? <p className={`m-0 px-(--kol-phone-margin) ${TEXT_1} text-oq-64`}>{words ? 'Nothing found' : 'No files here'}</p>
            : grid ? <FileGrid files={here} onOpen={open} /> : <MobileFileList files={here.map((f) => ({ ...f, folder: isFolder(f), sub: lineOf(f) }))} onOpen={open} menu={menu} />}
        </div>
      </PhoneRail>
    </div>
  )
}
