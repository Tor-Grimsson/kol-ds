import { useEffect, useMemo, useRef, useState } from 'react'
import { Button, CodeBlock, Toggle, ToggleGroup, Tree, copyText } from '@kolkrabbi/kol-component'
import PreviewFrame from './PreviewFrame.jsx'

const HEIGHT = 720
const NARROWEST = 340
const HANDLE = 16
const TABS = [{ value: 'preview', label: 'Preview' }, { value: 'code', label: 'Code' }]
const WIDTHS = [
  { icon: 'desktop', label: 'Desktop', width: null },
  { icon: 'tablet', label: 'Tablet, 768', width: 768 },
  { icon: 'mobile', label: 'Mobile, 390', width: 390 },
]
const DOTS = { backgroundImage: 'radial-gradient(var(--kol-fg-16) 1px, transparent 1px)', backgroundSize: '16px 16px' }

const treeOf = (files) => {
  const root = []
  for (const { path } of files) {
    let list = root
    const parts = path.split('/')
    parts.forEach((label, i) => {
      const id = parts.slice(0, i + 1).join('/')
      let at = list.find((x) => x.id === id)
      if (!at) list.push(at = i < parts.length - 1 ? { id, label, children: [] } : { id, label })
      list = at.children
    })
  }
  const order = (list) => list.sort((a, b) => (!a.children - !b.children) || a.label.localeCompare(b.label)).forEach((x) => x.children && order(x.children))
  order(root)
  return root
}
const parentsOf = (path) => path.split('/').slice(0, -1).map((_, i, all) => all.slice(0, i + 1).join('/'))

/** The files as a tree at the left, the picked one at the right with its path, its line numbers and a copy button. */
function Code({ files, main, edit }) {
  const [path, setPath] = useState(main)
  const [open, setOpen] = useState(() => parentsOf(main))
  const [read, setRead] = useState({})
  const tree = useMemo(() => treeOf(files), [files])
  useEffect(() => {
    let live = true
    files.find((f) => f.path === path)?.load().then((code) => { if (live) setRead({ path, code }) })
    return () => { live = false }
  }, [files, path])
  const toggle = (id) => setOpen((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]))
  return (
    <div className="flex h-full max-md:flex-col">
      <div className="shrink-0 overflow-auto border-fg-08 max-md:max-h-48 max-md:border-b md:w-64 md:border-r">
        <Tree size="sm" items={tree} selected={path} open={open} onOpenChange={setOpen} onSelect={(item) => (item.children ? toggle(item.id) : setPath(item.id))} />
      </div>
      <div className="min-h-0 min-w-0 flex-1 overflow-auto bg-(--kol-codeblock-bg) [&>*]:m-0 [&_.kol-codeblock]:min-h-full [&_.kol-codeblock]:rounded-none [&_.kol-codeblock]:border-0">
        {read.path === path && <CodeBlock numbers fold={false} language={path.split('.').pop()} filename={path} code={(path === main ? edit(read.code) : read.code).trim()} />}
      </div>
    </div>
  )
}

/** A block or a product live in a frame at the left of a dotted ground, with an edge to drag, and its files in the same place.
 *  The row over it holds Preview and Code, the name, the three widths, open in a new tab, refresh, and the install line. */
export default function BlockViewer({ src, title, install, files, main, edit = (code) => code }) {
  const [tab, setTab] = useState('preview')
  const [width, setWidth] = useState(null)
  const [turn, setTurn] = useState(0)
  const [dragging, setDragging] = useState(false)
  const body = useRef(null)
  const from = useRef(null)
  const widest = () => body.current.clientWidth - HANDLE
  const fit = (w) => { const max = widest(); return w >= max ? null : Math.max(NARROWEST, Math.round(w)) }
  const drag = {
    onPointerDown: (e) => { e.preventDefault(); e.currentTarget.setPointerCapture(e.pointerId); from.current = { x: e.clientX, w: width ?? widest() }; setDragging(true) },
    onPointerMove: (e) => { if (from.current) setWidth(fit(from.current.w + e.clientX - from.current.x)) },
    onPointerUp: () => { from.current = null; setDragging(false) },
    onPointerCancel: () => { from.current = null; setDragging(false) },
    onKeyDown: (e) => {
      const by = { ArrowLeft: -16, ArrowRight: 16 }[e.key]
      if (by) { e.preventDefault(); setWidth(fit((width ?? widest()) + by)) }
    },
  }
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3" data-preview-bar>
        <ToggleGroup size="md" value={tab} onChange={setTab} options={TABS} ariaLabel="Show" />
        <span className="kol-ui-body min-w-0 truncate text-emphasis">{title}</span>
        <div className="ml-auto flex min-w-0 items-center gap-3 max-md:ml-0">
          <div className="flex items-center gap-1">
            {WIDTHS.map((w) => <Toggle key={w.icon} size="md" icon={w.icon} label={w.label} className="max-md:hidden" pressed={tab === 'preview' && width === w.width} disabled={tab === 'code'} onChange={() => setWidth(w.width)} />)}
            <Button variant="ghost" size="md" iconOnly="external-link" aria-label="Open in a new tab" title="Open in a new tab" href={src} target="_blank" rel="noreferrer" />
            <Button variant="ghost" size="md" iconOnly="refresh" aria-label="Refresh" title="Refresh" disabled={tab === 'code'} onClick={() => setTurn(turn + 1)} />
          </div>
          <Button variant="outline" size="md" iconLeft="copy" confirmIcon="check" title={install} className="min-w-0 max-w-72 max-md:hidden [&>span]:truncate" onClick={() => copyText(install)}>{install}</Button>
        </div>
      </div>
      <div className="overflow-hidden rounded-[var(--kol-radius-12)] border border-fg-08" style={{ height: HEIGHT }}>
        {tab === 'code' ? <Code key={main} files={files} main={main} edit={edit} /> : (
          <div ref={body} className="flex h-full" style={DOTS}>
            <PreviewFrame key={`${src} ${turn}`} title={`${title} preview`} src={src} still={dragging} className="h-full shrink-0 border-r border-fg-08 max-md:w-full! max-md:border-r-0" style={{ width: width ?? `calc(100% - ${HANDLE}px)`, maxWidth: '100%' }} />
            <div role="separator" aria-orientation="vertical" aria-label="Resize the preview" aria-valuenow={width ?? undefined} tabIndex={0} {...drag} className="flex w-4 shrink-0 cursor-ew-resize touch-none items-center justify-center max-md:hidden">
              <span className="h-10 w-1.5 rounded-full bg-fg-24" />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
