import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Button, CanvasRuler, MenuDropdown, Input, LabeledControl, LabeledControlSection, ModalShell, PickerFill, Stepper as KolStepper, Toggle, TreeRow } from '@kolkrabbi/kol-component'
import { useSettings } from './settings.js'
import { drawingOf, imageOf, inkDrawings } from './drawing.js'
import GOOGLE from './google-fonts.json'

const SYSTEM = [['Inter', 'Sans Serif', '400 400i 700 700i'], ['Arial', 'Sans Serif', '400 400i 700 700i'], ['Georgia', 'Serif', '400 400i 700 700i'], ['Helvetica', 'Sans Serif', '400 400i 700 700i'], ['Times New Roman', 'Serif', '400 400i 700 700i']]
const SYSTEM_NAMES = new Set(SYSTEM.map(([f]) => f))
const SIZES = [8, 9, 10, 11, 12, 14, 16, 18, 20, 24, 28, 32, 36, 48, 64, 72]
export const FONTS = [...SYSTEM, ...GOOGLE.filter(([f]) => !SYSTEM_NAMES.has(f))]
const WEIGHT = { 100: 'Thin', 200: 'Extra Light', 300: 'Light', 400: 'Regular', 500: 'Medium', 600: 'Semi Bold', 700: 'Bold', 800: 'Extra Bold', 900: 'Black' }
const styleName = (v) => { const w = parseInt(v, 10); const i = v.endsWith('i'); return w === 400 && i ? 'Italic' : `${WEIGHT[w] ?? w}${i ? ' Italic' : ''}` }
const isGoogle = (family) => !SYSTEM_NAMES.has(family) && GOOGLE.some(([f]) => f === family)
const cssUrl = (families) => `https://fonts.googleapis.com/css2?${families.map((f) => {
  const v = (GOOGLE.find(([g]) => g === f)?.[2] ?? '400').split(' ')
  const pairs = v.map((x) => [x.endsWith('i') ? 1 : 0, parseInt(x, 10)]).sort((a, b) => a[0] - b[0] || a[1] - b[1])
  return `family=${encodeURIComponent(f).replace(/%20/g, '+')}:ital,wght@${pairs.map((p) => p.join(',')).join(';')}`
}).join('&')}&display=swap`
const loaded = new Set()
export function loadFont(family) {
  if (!isGoogle(family) || loaded.has(family)) return
  loaded.add(family)
  document.head.appendChild(Object.assign(document.createElement('link'), { rel: 'stylesheet', href: cssUrl([family]) }))
}
const FONT_LINK = /^<link rel="stylesheet" href="https:\/\/fonts\.googleapis\.com[^>]*>\n?/
export const familiesIn = (html) => [...new Set([...html.matchAll(/font-family:\s*&quot;([^&]+)&quot;|font-family:\s*"([^"]+)"|font-family:\s*([^;",]+)/g)].map((m) => (m[1] ?? m[2] ?? m[3]).trim()))].filter(isGoogle)
export const withFonts = (html) => { const f = familiesIn(html); return f.length ? `<link rel="stylesheet" href="${cssUrl(f)}">\n${html}` : html }
export const withoutFonts = (html) => html.replace(FONT_LINK, '')

const run = (cmd, value) => { document.execCommand('styleWithCSS', false, true); document.execCommand(cmd, false, value) }
function styleSelection(page, css) {
  const sel = getSelection()
  if (!sel.rangeCount || !page.contains(sel.anchorNode)) return
  if (sel.isCollapsed) { const b = blockOf(page, sel.anchorNode); if (b) Object.assign(b.style, css); page.dispatchEvent(new Event('input', { bubbles: true })); return }
  run('backColor', MARK)
  for (const el of page.querySelectorAll('[style]')) if (el.style.backgroundColor === MARK) { el.style.backgroundColor = ''; Object.assign(el.style, css) }
  page.dispatchEvent(new Event('input', { bubbles: true }))
}
const MARK = 'rgb(1, 2, 3)'
const MARKER = 'rgba(245, 165, 36, 0.4)'
export function caretOf(page) {
  const sel = getSelection()
  if (!page || !sel.rangeCount || !page.contains(sel.anchorNode)) return null
  page.normalize()
  const path = [sel.anchorOffset]
  for (let n = sel.anchorNode; n !== page; n = n.parentNode) path.unshift([...n.parentNode.childNodes].indexOf(n))
  return path
}
function toCaret(page, path) {
  const steps = path.slice(0, -1)
  const at = steps.reduce((n, i) => n?.childNodes[i], page)
  if (at) getSelection().collapse(at, Math.min(path.at(-1), at.nodeType === 3 ? at.length : at.childNodes.length))
}
const blockOf = (page, node) => { let n = node?.nodeType === 1 ? node : node?.parentElement; while (n && n.parentElement !== page) n = n.parentElement; return n === page ? null : n }
function blocksIn(page) {
  const sel = getSelection()
  if (!sel.rangeCount) return []
  const r = sel.getRangeAt(0)
  return [...page.children].filter((b) => r.intersectsNode(b))
}

const LOREM = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.'.split(' ')
export function lorem(n) {
  const paras = []
  for (let i = 0; i < n; i += 60) {
    const w = Array.from({ length: Math.min(60, n - i) }, (_, k) => LOREM[(i + k) % LOREM.length])
    w[0] = w[0][0].toUpperCase() + w[0].slice(1)
    w[w.length - 1] = w[w.length - 1].replace(/[,.]$/, '') + '.'
    paras.push(w.join(' '))
  }
  return paras.join('\n')
}
export const LOREM_SENTENCE = 8, LOREM_PARAGRAPH = 69, LOREM_WRAP = 400

const itemsIn = (page) => {
  const sel = getSelection()
  if (!sel.rangeCount || !page.contains(sel.anchorNode)) return []
  const r = sel.getRangeAt(0)
  const own = (li) => [...li.childNodes].filter((n) => !['UL', 'OL'].includes(n.nodeName))
  const touched = [...page.querySelectorAll('li')].filter((li) => own(li).some((n) => r.intersectsNode(n)) || (r.collapsed && r.startContainer === li))
  return touched.filter((li) => !touched.some((o) => o !== li && o.contains(li)))
}
const listDepth = (li) => { let n = 0; for (let el = li; el; el = el.parentElement?.closest('li')) n++; return n }
function listLevel(page, deeper) {
  const items = itemsIn(page)
  if (!items.length) return false
  const sel = getSelection(), { startContainer, startOffset, endContainer, endOffset } = sel.getRangeAt(0)
  for (const li of deeper ? items : [...items].reverse()) {
    const list = li.parentElement
    if (deeper) {
      const before = li.previousElementSibling
      if (before?.tagName !== 'LI') continue
      let sub = before.lastElementChild
      if (!(sub && sub.tagName === list.tagName)) { sub = document.createElement(list.tagName); before.appendChild(sub) }
      sub.appendChild(li)
    } else {
      const owner = list.parentElement?.closest('li')
      if (!owner || !page.contains(owner)) continue
      const after = [...list.children].slice([...list.children].indexOf(li) + 1)
      if (after.length) { const sub = document.createElement(list.tagName); after.forEach((x) => sub.appendChild(x)); li.appendChild(sub) }
      owner.after(li)
      if (!list.children.length) list.remove()
    }
  }
  sel.setBaseAndExtent(startContainer, startOffset, endContainer, endOffset)
  return true
}

const Nav = ({ children, className = '', ...rest }) => (
  <Button size="xs" variant="ghost" onMouseDown={(e) => e.preventDefault()} {...rest} className={className}>{children}</Button>
)
const Drop = ({ w, label, options, ...rest }) => (
  <MenuDropdown size="xs" tone="primary" ariaLabel={label} options={options.map(([value, text]) => ({ value, label: text }))} {...rest} className={`shrink-0 justify-between ${w}`} />
)
const Rule = () => <span className="mx-2.5 h-6 w-px shrink-0 bg-(--kol-ui-line)" />
const ALIGN_ICON = { left: 'text-align-left', center: 'text-align-center', right: 'text-align-right', justify: 'text-justify-left' }
const Align = ({ kind, on, onClick }) => (
  <Toggle icon={ALIGN_ICON[kind]} label={`Align ${kind}`} pressed={on} onMouseDown={(e) => e.preventDefault()} onChange={() => onClick()} />
)
const Mark = ({ icon, label, on, onClick }) => (
  <Toggle icon={icon} label={label} pressed={on} onMouseDown={(e) => e.preventDefault()} onChange={() => onClick()} />
)
const Dialog = ({ title, onClose, children, footer }) => (
  <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/32 px-4 pt-[12vh]" onMouseDown={onClose}>
    <ModalShell title={title} width={480} onClose={onClose} onMouseDown={(e) => e.stopPropagation()} onKeyDown={(e) => e.key === 'Escape' && onClose()} className="max-w-full">
      {children}
      {footer}
    </ModalShell>
  </div>
)
const Stepper = ({ label, sub, unit, value, onChange, step = 1 }) => (
  <div className="flex h-13 items-center px-4">
    <span className="kol-ui-row w-42.5">{label}</span>
    <span className="kol-ui-row w-26.5 text-oq-64">{sub}</span>
    <KolStepper icons={['minus', 'plus']} aria-label={`${label || ''} ${sub || ''}`.trim()} labels={[`Less ${label || sub}`, `More ${label || sub}`]}
      value={+value || 0} min={0} max={999} step={step} unit={unit} onChange={(e) => onChange(String(+Number(e.target.value).toFixed(2)))} className="ml-auto w-40" />
  </div>
)

function FontChooser({ family, variant, size, onDone, onClose }) {
  const [q, setQ] = useState('')
  const [f, setF] = useState(family)
  const [v, setV] = useState(variant)
  const list = useMemo(() => { const n = q.trim().toLowerCase(); return (n ? FONTS.filter(([x]) => x.toLowerCase().includes(n)) : FONTS).slice(0, 200) }, [q])
  const styles = (FONTS.find(([x]) => x === f)?.[2] ?? '400').split(' ')
  useEffect(() => { loadFont(f) }, [f])
  const pick = (name) => { setF(name); const s = (FONTS.find(([x]) => x === name)?.[2] ?? '400').split(' '); if (!s.includes(v)) setV(s.includes('400') ? '400' : s[0]) }
  return (
    <Dialog title="Fonts" onClose={onClose}>
      <div className="px-4 pt-4">
        <Input type="search" autoFocus aria-label="Search fonts" placeholder="Search fonts" value={q} onChange={(e) => setQ(e.target.value)} className="w-full" />
      </div>
      <div className="mt-4 grid h-49 grid-cols-[16.5rem_1fr]">
        <div className="flex min-h-0 flex-col border-r border-ui-line">
          <p className="px-4 pb-2.5 kol-ui-help text-oq-64">Family, {FONTS.length} on Google Fonts</p>
          <div aria-label="Family" className="min-h-0 flex-1 overflow-y-auto px-2.5">
            {list.map(([name, cat]) => <TreeRow list key={name} size="xs" label={name} active={name === f} trailing={!SYSTEM_NAMES.has(name) && <span className="shrink-0 kol-ui-help text-oq-64">{cat}</span>} onClick={() => pick(name)} className="w-full" />)}
            {!list.length && <p className="px-3 py-2 kol-ui-help text-oq-64">No family matches “{q}”.</p>}
          </div>
        </div>
        <div className="flex min-h-0 flex-col">
          <p className="px-4 pb-2.5 kol-ui-help text-oq-64">Style</p>
          <div aria-label="Style" className="min-h-0 flex-1 overflow-y-auto pr-4 pl-2.5">
            {styles.map((s) => <TreeRow list key={s} size="xs" active={s === v} onClick={() => setV(s)} className="w-full"
              label={<span style={{ fontFamily: `"${f}"`, fontWeight: parseInt(s, 10), fontStyle: s.endsWith('i') ? 'italic' : 'normal' }}>{styleName(s)}</span>} />)}
          </div>
        </div>
      </div>
      <div className="mt-3 flex items-end justify-between border-t border-ui-line px-4 pt-4 pb-6">
        <div>
          <p className="text-xl/7" style={{ fontFamily: `"${f}"`, fontWeight: parseInt(v, 10), fontStyle: v.endsWith('i') ? 'italic' : 'normal' }}>The quick brown fox</p>
          <p className="mt-2 kol-ui-help text-oq-64">{`${f} ${styleName(v)}, ${size} pt`}</p>
        </div>
        <Button size="xs" variant="accent" onClick={() => onDone(f, v)}>Done</Button>
      </div>
    </Dialog>
  )
}

function SpacingDialog({ initial, onApply, onClose }) {
  const [s, set] = useState(initial)
  const field = (k) => ({ value: s[k], onChange: (v) => set({ ...s, [k]: v }) })
  return (
    <Dialog title="Paragraph spacing" onClose={onClose} footer={
      <div className="flex h-20 items-center justify-end gap-7 border-t border-ui-line pr-4">
        <Nav onClick={onClose}>Cancel</Nav>
        <Button size="xs" variant="accent" onClick={() => onApply(s)}>Apply</Button>
      </div>
    }>
      <div className="py-4">
        <Stepper label="Line height multiple" unit="times" step={0.05} {...field('multiple')} />
        <Stepper label="Minimum line height" unit="pt" {...field('min')} />
        <Stepper label="Maximum line height" unit="pt" {...field('max')} />
        <Stepper label="Inter-line spacing" unit="pt" {...field('inter')} />
        <span className="mx-4 my-2.5 block h-px bg-(--kol-ui-line)" />
        <Stepper label="Paragraph spacing" sub="Before" unit="pt" {...field('before')} />
        <Stepper label="" sub="After" unit="pt" {...field('after')} />
      </div>
    </Dialog>
  )
}
function applySpacing(blocks, { multiple, min, max, inter, before, after }) {
  for (const b of blocks) {
    const fs = parseFloat(getComputedStyle(b).fontSize)
    let lh = (+multiple || 1) * fs * 1.25 + (+inter || 0)
    if (+min) lh = Math.max(lh, +min)
    if (+max) lh = Math.min(lh, +max)
    Object.assign(b.style, { lineHeight: `${Math.round(lh * 100) / 100}px`, marginTop: `${+before || 0}px`, marginBottom: `${+after || 0}px` })
    b.dataset.spacing = multiple
  }
}

function PageRuler({ spans, onDrag }) {
  return (
    <div className="relative h-4.5 shrink-0 overflow-hidden bg-surface-secondary">
      <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-(--kol-ui-line)" />
      <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-(--kol-ui-line)" />
      {spans?.map((s, i) => <RulerSpan key={i} {...s} onDrag={onDrag} />)}
    </div>
  )
}
function RulerSpan({ at, frame, virtual, l, r, onDrag }) {
  const box = useRef(null)
  return (
    <div ref={box} className="absolute inset-y-0" style={at}>
      <div data-canvas-frame className="pointer-events-none absolute top-0 h-0" style={frame} />
      <CanvasRuler variant="plain" containerRef={box} virtualWidth={virtual} axes="h" />
      {[['l', 'Left margin', l], ['r', 'Right margin', r]].map(([side, label, x]) => (
        <span key={side} role="slider" aria-label={label} aria-valuenow={Math.round(x)} onPointerDown={onDrag(side)}
          className="absolute top-0 z-10 -translate-x-1/2 cursor-ew-resize touch-none text-[10px] leading-3 text-accent-primary" style={{ left: x }}>▼</span>
      ))}
    </div>
  )
}

const VIEWS = [['wrap', 'Wrap'], ['one', 'One up'], ['two', 'Two up']]
const BLOCKS = [['p', 'Body'], ['h1', 'Heading 1'], ['h2', 'Heading 2'], ['h3', 'Heading 3'], ['h4', 'Heading 4']]
const PAGE = 794
const SHEETS = 24
const HALF = `calc(50% - ${SHEETS / 2}px)`
const sheetLines = (t) => ({
  backgroundImage: Array(8).fill('linear-gradient(var(--kol-ui-line), var(--kol-ui-line))').join(', '),
  backgroundRepeat: 'no-repeat',
  backgroundSize: [`${HALF} ${t}px`, `${HALF} ${t}px`, `${t}px 100%`, `${t}px 100%`, `${HALF} ${t}px`, `${HALF} ${t}px`, `${t}px 100%`, `${t}px 100%`].join(', '),
  backgroundPosition: ['0 0', '0 100%', '0 0', `calc(50% - ${SHEETS / 2}px - ${t}px) 0`, '100% 0', '100% 100%', `calc(50% + ${SHEETS / 2}px) 0`, '100% 0'].join(', '),
})

const PLACES = [
  ['inline', 'In line', {}],
  ['left', 'Left, text wraps', { float: 'left', margin: '4px 16px 8px 0' }],
  ['right', 'Right, text wraps', { float: 'right', margin: '4px 0 8px 16px' }],
  ['center', 'Center', { display: 'block', margin: '8px auto' }],
  ['full', 'Full width', { display: 'block', margin: '8px 0', width: '100%' }],
]
const placeOf = (el) => el.dataset.place ?? 'inline'
const setPlace = (el, kind) => {
  if (placeOf(el) === 'full' && kind !== 'full') el.style.width = el.naturalWidth > 320 ? '320px' : ''
  Object.assign(el.style, { float: '', margin: '', display: '' }, PLACES.find(([k]) => k === kind)[2], { maxWidth: '100%', height: 'auto' })
  el.dataset.place = kind
}
const setWide = (el, px) => {
  if (placeOf(el) === 'full') setPlace(el, 'center')
  Object.assign(el.style, { width: `${Math.round(px)}px`, maxWidth: '100%', height: 'auto' })
}
function ImageFrame({ img, scale, within, onWide, onDone }) {
  const [box, setBox] = useState(null)
  const read = () => {
    const r = img.getBoundingClientRect(), w = within.current.getBoundingClientRect()
    const next = r.bottom < w.top || r.top > w.bottom ? null : { left: r.left, top: r.top, width: r.width, height: r.height }
    setBox((b) => (b && next ? (['left', 'top', 'width', 'height'].every((k) => b[k] === next[k]) ? b : next) : next))
  }
  useLayoutEffect(read)
  useLayoutEffect(() => {
    const ro = new ResizeObserver(read); ro.observe(img); ro.observe(within.current)
    const sc = within.current
    sc.addEventListener('scroll', read); window.addEventListener('resize', read)
    return () => { ro.disconnect(); sc.removeEventListener('scroll', read); window.removeEventListener('resize', read) }
  }, [img, within])
  if (!box) return null
  const drag = (e) => {
    e.preventDefault()
    const el = e.currentTarget, x0 = e.clientX, w0 = box.width / scale
    el.setPointerCapture(e.pointerId)
    const move = (ev) => onWide(Math.max(40, w0 + (ev.clientX - x0) / scale))
    const up = () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up); onDone() }
    el.addEventListener('pointermove', move); el.addEventListener('pointerup', up)
  }
  return (
    <div className="pointer-events-none fixed z-10 outline-1 outline-accent-primary" style={box}>
      <span role="separator" aria-label="Image width" onPointerDown={drag} className="pointer-events-auto absolute -right-1 -bottom-1 size-2 cursor-nwse-resize bg-accent-primary" />
    </div>
  )
}

export const CANVASES = { light: { paper: '#FFFFFF', ink: '#000000' }, dark: { paper: '#212121', ink: '#FFFFFF' } }
const lightness = (hex) => { const h = String(hex).replace('#', ''); const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255); return 0.2126 * r + 0.7152 * g + 0.0722 * b }
export const paperTheme = (p) => (p?.paper ? (lightness(p.paper) > 0.5 ? 'light' : 'dark') : null)
export const groundOf = (p) => {
  const theme = paperTheme(p)
  if (!theme && !p?.ink) return {}
  return { ...(theme ? { 'data-theme-variant': 'kolbox', 'data-theme': theme } : {}), style: { ...(p.paper ? { '--kol-surface-primary': p.paper } : {}), ...(p.ink ? { '--kol-surface-on-primary': p.ink } : {}) } }
}

export default function Rich({ source, sheet, onSheet, onInput, find, repl, matchCase, onFind, onSave, onPlain, urlOf = (f) => f?.url ?? '', ImagePicker, hideRuler, mobile = false, onDraw, drawFirst, ink, caret, keptView, onKeepView, scrollerRef, children }) {
  const page = useRef(null)
  const canvas = useRef(null)
  const { hidden: folioHidden = {} } = useSettings()
  const hidden = { ...folioHidden, ...(hideRuler != null || mobile ? { ruler: hideRuler || mobile } : {}) }
  const ground = groundOf(sheet)
  const [st, setSt] = useState({})
  const [keptPage, setView] = useState(() => { try { return localStorage.getItem('folio-rich-view') || 'wrap' } catch { return 'wrap' } })
  const view = mobile ? 'wrap' : keptPage
  const [zoom, setZoomTo] = useState(keptView?.zoom ?? 100)
  const [fit, setFit] = useState(keptView?.fit ?? true)
  useEffect(() => { onKeepView?.({ zoom, fit }) }, [zoom, fit])
  const pickView = (v) => { setView(v); setFit(v !== 'wrap') }
  const setZoom = (z) => { setFit(false); setZoomTo(Math.max(10, Math.min(400, Math.round(z)))) }
  const zoomIn = () => setZoom(pct + 10)
  const zoomOut = () => setZoom(pct - 10)
  const [dialog, setDialog] = useState(null)
  const [color, setColor] = useState('#262922')
  const [inkOpen, setInkOpen] = useState(false)
  const inkAt = useRef(null)
  const saved = useRef(null)
  const [img, setImg] = useState(null)
  const [picking, setPicking] = useState(false)
  const [, redraw] = useState(0)
  const margins = sheet?.margins ?? {}
  const setMargins = (fn) => onSheet((p) => ({ ...p, margins: fn(p?.margins ?? {}) }))
  useEffect(() => { try { localStorage.removeItem('write-rich-margins') } catch {   } }, [])

  useEffect(() => {
    const html = withoutFonts(source || '')
    page.current.innerHTML = html.trim() ? html : '<p><br></p>'
    familiesIn(html).forEach(loadFont)
    document.execCommand('defaultParagraphSeparator', false, 'p')
    page.current.focus()
    if (caret) toCaret(page.current, caret)
    if (drawFirst?.()) onDraw({ put: putDrawing(null) })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  const inkAll = () => page.current.querySelectorAll('img[src^="data:image/svg"]').forEach((x) => { const src = inkDrawings(x.src, ink); if (src !== x.src) x.src = src })
  useEffect(inkAll, [ink])
  useEffect(() => { try { localStorage.setItem('folio-rich-view', keptPage) } catch {   } }, [keptPage])
  const [room, setRoom] = useState(1440)
  useEffect(() => {
    const ro = new ResizeObserver(() => { if (canvas.current) setRoom(canvas.current.clientWidth) })
    ro.observe(canvas.current)
    return () => ro.disconnect()
  }, [])

  const keys = useRef(null)
  keys.current = { zoomIn, zoomOut, setZoom, fit: () => view !== 'wrap' && setFit(true) }
  useEffect(() => {
    const on = (e) => {
      const k = keys.current
      if ((e.metaKey || e.ctrlKey) && !e.altKey) {
        if (e.key === '=' || e.key === '+') { e.preventDefault(); k.zoomIn() }
        else if (e.key === '-' || e.key === '_') { e.preventDefault(); k.zoomOut() }
        else if (e.key === '0') { e.preventDefault(); k.setZoom(100) }
        return
      }
      if (e.shiftKey && e.code === 'Digit1' && !e.altKey && !e.target?.closest?.('input, textarea, select, [contenteditable="true"], [contenteditable=""]')) { e.preventDefault(); k.fit() }
    }
    addEventListener('keydown', on)
    return () => removeEventListener('keydown', on)
  }, [])

  useEffect(() => {
    const read = () => {
      const sel = getSelection()
      if (!sel.rangeCount || !page.current?.contains(sel.anchorNode)) return
      saved.current = sel.getRangeAt(0).cloneRange()
      const r = saved.current, one = r.startContainer === r.endContainer && r.endOffset === r.startOffset + 1 ? r.startContainer.childNodes?.[r.startOffset] : null
      setImg(one?.tagName === 'IMG' ? one : null)
      const el = sel.anchorNode.nodeType === 1 ? sel.anchorNode : sel.anchorNode.parentElement
      if (one?.tagName === 'IMG' || el === page.current) return
      const cs = getComputedStyle(el)
      const q = (c) => document.queryCommandState(c)
      const block = blockOf(page.current, el)
      setSt({
        marked: document.queryCommandValue('backColor') === MARKER, linked: !!el.closest('a'), bold: q('bold'), italic: q('italic'), underline: q('underline'), strike: q('strikeThrough'),
        align: q('justifyCenter') ? 'center' : q('justifyRight') ? 'right' : q('justifyFull') ? 'justify' : 'left',
        list: q('insertUnorderedList') ? 'ul' : q('insertOrderedList') ? 'ol' : 'none',
        family: cs.fontFamily.split(',')[0].replace(/["']/g, '').trim(),
        weight: parseInt(cs.fontWeight, 10), ital: cs.fontStyle === 'italic',
        size: Math.round(parseFloat(cs.fontSize)),
        spacing: block?.dataset.spacing ?? '1.0',
        block: BLOCKS.some(([t]) => t === block?.tagName.toLowerCase()) ? block.tagName.toLowerCase() : 'p',
      })
    }
    document.addEventListener('selectionchange', read)
    return () => document.removeEventListener('selectionchange', read)
  }, [])

  const changed = () => { if (page.current) { inkAll(); onInput(inkDrawings(page.current.innerHTML)) } }
  const act = (fn) => () => {
    const away = document.activeElement !== page.current
    page.current.focus()
    if (away && saved.current) { const s = getSelection(); s.removeAllRanges(); s.addRange(saved.current) }
    fn(); changed()
    setTimeout(() => {
      const at = document.activeElement
      if (!page.current || at === page.current || at?.closest?.('input, textarea, [role=dialog], [role=menu]')) return
      page.current.focus()
      if (saved.current) { const s = getSelection(); s.removeAllRanges(); s.addRange(saved.current) }
    })
  }
  const cmd = (c, v) => act(() => run(c, v))
  const fill = (kind) => act(() => {
    const sel = getSelection()
    if (!sel.rangeCount) return
    const r = sel.getRangeAt(0), block = blockOf(page.current, r.startContainer)
    const side = (start) => { if (!block) return ''; const x = document.createRange(); x.selectNodeContents(block); if (start) x.setEnd(r.startContainer, r.startOffset); else x.setStart(r.endContainer, r.endOffset); return x.toString() }
    const before = side(true), after = side(false)
    if (kind === 'sentence') { run('insertText', `${before && !/\s$/.test(before) ? ' ' : ''}${lorem(LOREM_SENTENCE)}`); return }
    const own = (n) => `${before.trim() ? '\n' : ''}${lorem(n)}${after.trim() ? '\n' : ''}`
    if (kind === 'paragraph' || view === 'wrap') { run('insertText', own(kind === 'paragraph' ? LOREM_PARAGRAPH : LOREM_WRAP)); return }
    const box = page.current.getBoundingClientRect()
    const foot = box.top + (1123 - parseFloat(getComputedStyle(page.current).paddingBottom)) * scale
    const caretAt = () => { const c = getSelection().getRangeAt(0); const rect = c.getClientRects()[0] ?? c.getBoundingClientRect(); return rect.height ? rect : blockOf(page.current, c.startContainer)?.getBoundingClientRect() ?? rect }
    const sheet = (x) => (view === 'two' ? Math.floor((x - box.left) / (box.width / 2)) : 0)
    const on = sheet(caretAt().left)
    const fits = (n) => {
      run('insertText', own(n))
      const end = caretAt(), at = blockOf(page.current, getSelection().anchorNode)
      const ok = end.bottom + (at ? parseFloat(getComputedStyle(at).marginBottom) * scale : 0) <= foot + 0.5 && sheet(end.left) === on
      document.execCommand('undo')
      return ok
    }
    let lo = 0, hi = 4000
    while (lo < hi) { const mid = Math.ceil((lo + hi) / 2); if (fits(mid)) lo = mid; else hi = mid - 1 }
    if (lo) run('insertText', own(lo))
  })
  const fitImages = () => page.current.querySelectorAll('img:not([data-place])').forEach((el) => {
    setPlace(el, 'inline')
    const narrow = () => { if (el.naturalWidth > 320) { setWide(el, 320); changed(); redraw((n) => n + 1) } }
    if (el.complete) narrow(); else el.addEventListener('load', narrow, { once: true })
  })
  const pickImage = (f) => { setPicking(false); act(() => { run('insertImage', urlOf(f)); fitImages() })() }
  const onImage = (fn) => { fn(img); changed(); redraw((n) => n + 1) }
  const putDrawing = (el) => (drawing, src) => act(() => {
    const sel = getSelection(), r = document.createRange()
    if (el && page.current.contains(el)) {
      r.selectNode(el); sel.removeAllRanges(); sel.addRange(r)
      if (!drawing) { run('delete'); return }
      const next = el.cloneNode()
      next.src = src
      run('insertHTML', next.outerHTML)
    } else if (drawing) {
      if (!sel.rangeCount || !page.current.contains(sel.anchorNode)) { r.selectNodeContents(page.current); r.collapse(false); sel.removeAllRanges(); sel.addRange(r) }
      run('insertHTML', `<p>${imageOf(src)}</p><p><br></p>`)
    }
    page.current.querySelectorAll('img[data-drawing]').forEach((x) => { if (x.style.maxWidth !== '100%') Object.assign(x.style, { display: x.style.display || (placeOf(x) === 'center' ? 'block' : ''), maxWidth: '100%', height: 'auto' }) })
  })()
  const pick = (e) => { if (e.target.tagName !== 'IMG') return; const drawing = onDraw && drawingOf(e.target.src); if (drawing) { onDraw({ drawing, put: putDrawing(e.target) }); return } const r = document.createRange(); r.selectNode(e.target); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r) }
  const variant = `${st.weight ?? 400}${st.ital ? 'i' : ''}`
  const setFont = (family, v = variant) => act(() => { loadFont(family); styleSelection(page.current, { fontFamily: `"${family}"`, fontWeight: parseInt(v, 10), fontStyle: v.endsWith('i') ? 'italic' : 'normal' }) })()
  const setStyle = (v) => act(() => styleSelection(page.current, { fontWeight: parseInt(v, 10), fontStyle: v.endsWith('i') ? 'italic' : 'normal' }))()
  const setSize = (px) => act(() => styleSelection(page.current, { fontSize: `${px}px` }))()
  const setSpacing = (s) => act(() => applySpacing(blocksIn(page.current).length ? blocksIn(page.current) : [blockOf(page.current, saved.current?.startContainer)].filter(Boolean), s))()
  const marker = () => run('backColor', document.queryCommandValue('backColor') === MARKER ? 'unset' : MARKER)
  const text = page.current?.innerText ?? withoutFonts(source).replace(/<[^>]+>/g, ' ')
  const stats = { words: (text.match(/[\p{L}\p{N}’'-]+/gu) ?? []).length, chars: text.replace(/\n/g, '').length, lines: page.current ? page.current.children.length : 1 }

  const look = (back) => window.find(find, matchCase, back, false) && page.current.contains(getSelection().anchorNode)
  const next = (back = false) => { if (!find) return; page.current.focus(); if (!look(back)) { const r = document.createRange(); r.selectNodeContents(page.current); r.collapse(!back); const s = getSelection(); s.removeAllRanges(); s.addRange(r); look(back) } }
  const same = (a) => (matchCase ? a === find : a.toLowerCase() === find.toLowerCase())
  const replaceOne = () => { const s = getSelection(); if (find && same(s.toString()) && page.current.contains(s.anchorNode)) { document.execCommand('insertText', false, repl); changed() } next() }
  const replaceAll = () => { if (!find) return; page.current.focus(); getSelection().collapse(page.current, 0); let n = 0; while (n < 2000 && look(false)) { document.execCommand('insertText', false, repl); n++ } changed() }
  const found = find ? (text.match(new RegExp(find.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), matchCase ? 'g' : 'gi')) ?? []).length : null

  const onKey = (e) => {
    if (e.key === 'Tab' && !e.metaKey && !e.ctrlKey && !e.altKey) {
      e.preventDefault()
      if (itemsIn(page.current).length) { listLevel(page.current, !e.shiftKey); changed() } else if (!e.shiftKey) { run('insertText', '\t'); changed() }
      return
    }
    const k = e.key.toLowerCase()
    if (!(e.metaKey || e.ctrlKey)) return
    if (k === 't' && e.shiftKey) { e.preventDefault(); onPlain(); return }
    if (k === 's') { e.preventDefault(); onSave() }
    if (k === 'f') { e.preventDefault(); onFind() }
    if (k === 'u') { e.preventDefault(); cmd('underline')() }
    if (k === 'k') { e.preventDefault(); link() }
  }
  const link = act(() => { const u = prompt('Link to'); if (u) run('createLink', u) })

  const sizeOptions = SIZES.map((n) => [n, `${n} pt`])
  const styleOptions = [...new Set([...(FONTS.find(([f]) => f === st.family)?.[2] ?? '400 400i 700 700i').split(' '), variant])].map((v) => [v, styleName(v)])
  const menus = {
    edit: [['Cut', cmd('cut'), '⌘X'], ['Copy', cmd('copy'), '⌘C'], ['Select all', cmd('selectAll'), '⌘A']],
    insert: [['Link…', link, '⌘K'], ['Image…', () => setPicking(true)], ...(onDraw ? [['Drawing', () => onDraw({ put: putDrawing(null) })]] : []), ['Image from a link…', act(() => { const u = prompt('Image link'); if (u) { run('insertImage', u); fitImages() } })], ['Horizontal rule', cmd('insertHorizontalRule')], '-', ['Bulleted list', cmd('insertUnorderedList')], ['Numbered list', cmd('insertOrderedList')], { heading: 'Placeholder text' }, ['A sentence', fill('sentence')], ['A paragraph', fill('paragraph')], ['A page', fill('page')]],
    format: [['Bold', cmd('bold'), '⌘B'], ['Italic', cmd('italic'), '⌘I'], ['Underline', cmd('underline'), '⌘U'], ['Strikethrough', cmd('strikeThrough')], '-', ['Heading 1', cmd('formatBlock', 'h1')], ['Heading 2', cmd('formatBlock', 'h2')], ['Heading 3', cmd('formatBlock', 'h3')], ['Heading 4', cmd('formatBlock', 'h4')], ['Paragraph', cmd('formatBlock', 'p')], ['Quote', cmd('formatBlock', 'blockquote')], '-', ['Align left', cmd('justifyLeft'), '', (st.align ?? 'left') === 'left'], ['Align center', cmd('justifyCenter'), '', st.align === 'center'], ['Align right', cmd('justifyRight'), '', st.align === 'right'], ['Align justify', cmd('justifyFull'), '', st.align === 'justify'], '-', ['Paragraph spacing…', () => setDialog('spacing')], ['Fonts…', () => setDialog('fonts')], ['Clear formatting', cmd('removeFormat')], '-', ['List level deeper', act(() => listLevel(page.current, true)), '⇥'], ['List level back', act(() => listLevel(page.current, false)), '⇧⇥'], '-', { label: 'Size', items: sizeOptions.map(([n, l]) => [l, () => setSize(n), '', (st.size ?? 16) === n]) }, { label: 'Style', items: styleOptions.map(([v, l]) => [l, () => setStyle(v), '', variant === v]) }, ['Text colour', () => setInkOpen(true)]],
    view: [...VIEWS.map(([v, l]) => [l, () => pickView(v), '', view === v]), '-', ['Zoom in', zoomIn], ['Zoom out', zoomOut], ['Actual size', () => setZoom(100)]],
    help: [['Bold, italic, underline', null, '⌘B ⌘I ⌘U']],
  }

  const inkAnchor = inkOpen && inkAt.current?.inert ? { current: inkAt.current.closest('[role="toolbar"]') ?? inkAt.current } : inkAt
  const toolbar = <>
    <Drop label="Paragraph style" w="w-27.5" value={st.block ?? 'p'} onChange={(t) => cmd('formatBlock', t)()} options={BLOCKS} />
    <Drop label="Font" w="w-27.5" value={st.family ?? 'Inter'} onChange={(v) => (v === '…' ? setDialog('fonts') : setFont(v))} options={[...new Set([st.family ?? 'Inter', 'Inter', 'Arial', 'Georgia', 'Helvetica', 'Times New Roman'])].map((f) => [f, f]).concat([['…', 'More fonts…']])} />
    <Drop label="Style" w="w-24" value={variant} onChange={setStyle} options={styleOptions} />
    <Drop label="Size" w="w-20" value={st.size ?? 16} onChange={setSize} options={sizeOptions} />
    <Rule />
    <div className="flex gap-0.5">
      <Mark icon="bold" label="Bold" on={!!st.bold} onClick={cmd('bold')} />
      <Mark icon="italic" label="Italic" on={!!st.italic} onClick={cmd('italic')} />
      <Mark icon="underline" label="Underline" on={!!st.underline} onClick={cmd('underline')} />
      <Mark icon="strikethrough" label="Strikethrough" on={!!st.strike} onClick={cmd('strikeThrough')} />
    </div>
    {onDraw && <Nav iconOnly="pen-scribble" aria-label="Drawing" onClick={() => onDraw({ put: putDrawing(null) })} />}
    <span ref={inkAt} className="flex shrink-0">
      <Button iconOnly="text-color" aria-label="Text colour" aria-expanded={inkOpen} onMouseDown={(e) => e.preventDefault()} onClick={() => setInkOpen((o) => !o)} data-write-ink style={{ '--kol-folio-write-ink': color }} />
    </span>
    <PickerFill anchor={inkAnchor} open={inkOpen} onClose={() => setInkOpen(false)} placement="bottom-start" color={color} onChange={({ value }) => {
      setColor(value)
      setTimeout(() => { const back = document.activeElement; cmd('foreColor', value)(); if (back !== page.current) back?.focus?.() })
    }} />
    <Rule />
    <div className="flex gap-0.5">{['left', 'center', 'right', 'justify'].map((a) => <Align key={a} kind={a} on={(st.align ?? 'left') === a} onClick={cmd({ left: 'justifyLeft', center: 'justifyCenter', right: 'justifyRight', justify: 'justifyFull' }[a])} />)}</div>
    <span className="w-1.5 shrink-0" />
    <Drop label="List" w="w-25.5" value={st.list ?? 'none'} onChange={(v) => cmd(v === 'ol' || (v === 'none' && st.list === 'ol') ? 'insertOrderedList' : 'insertUnorderedList')()} options={[['none', '•  List'], ['ul', '•  Bulleted'], ['ol', '1.  Numbered']]} />
    <Drop label="Spacing" w="w-34" value={st.spacing ?? '1.0'} onChange={(v) => (v === 'custom' ? setDialog('spacing') : setSpacing({ multiple: v, min: 0, max: 0, inter: 0, before: 0, after: 0 }))} options={[['1.0', 'Spacing  1.0'], ['1.15', 'Spacing  1.15'], ['1.5', 'Spacing  1.5'], ['2.0', 'Spacing  2.0'], ['custom', 'Custom…']]} />
    <Nav onClick={() => setDialog('fonts')}>Fonts…</Nav>
  </>

  const pageClass = view === 'wrap' ? 'min-h-full w-full'
    : view === 'one' ? 'mx-auto min-h-[1123px] border border-ui-line'
      : 'mx-auto h-[1123px] [column-count:2] [column-fill:auto]'
  const pageWidth = view === 'wrap' ? undefined : view === 'one' ? PAGE : PAGE * 2 + SHEETS
  const scale = mobile ? 1 : fit && pageWidth ? Math.min(1, (room - 48) / pageWidth) : zoom / 100
  const pct = Math.round(scale * 100)
  const margin = (k, wrap) => (mobile ? { l: 16, r: 16, t: 8, b: 48 }[k] : margins[k] ?? (view === 'wrap' ? wrap : 80))
  const ml = margin('l', 56)
  const mr = margin('r', 56)
  const mt = margin('t', 32)
  const mb = margin('b', 32)

  const rulerAt = useRef(null)
  const scroller = useRef(null)
  const [geo, setGeo] = useState(null)
  useLayoutEffect(() => {
    const measure = () => {
      const c = canvas.current?.getBoundingClientRect(), p = page.current?.getBoundingClientRect()
      if (!c || !p) return
      const x0 = p.left - c.left + (view === 'one' ? Math.max(1, 1 / scale) * scale : 0)
      const next = view === 'two'
        ? [0, 1].map((i) => { const w = PAGE * scale, lead = 12; return { at: { left: x0 + i * (PAGE + SHEETS) * scale - lead, width: w + lead }, frame: { left: lead, width: w }, virtual: PAGE, l: lead + ml * scale, r: lead + w - mr * scale } })
        : [{ left: x0 + ml * scale, width: Math.max(0, p.width - (ml + mr) * scale - 2 * (x0 - p.left + c.left)) }].map((f) => ({ at: { left: 0, right: 0 }, frame: f, virtual: f.width / scale, l: f.left, r: f.left + f.width }))
      setGeo((g) => (JSON.stringify(g) === JSON.stringify(next) ? g : next))
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(page.current); ro.observe(canvas.current)
    const sc = scroller.current
    sc?.addEventListener('scroll', measure)
    return () => { ro.disconnect(); sc?.removeEventListener('scroll', measure) }
  }, [ml, mr, scale, view, hidden.ruler])
  const dragMargin = (side) => (e) => {
    e.preventDefault()
    const el = e.currentTarget, x0 = e.clientX, base = side === 'l' ? ml : mr
    el.setPointerCapture(e.pointerId)
    const move = (ev) => { const d = (ev.clientX - x0) / scale; setMargins((m) => ({ ...m, l: m.l ?? ml, r: m.r ?? mr, [side]: Math.round(Math.max(0, Math.min(400, base + (side === 'l' ? d : -d)))) })) }
    const up = () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up) }
    el.addEventListener('pointermove', move); el.addEventListener('pointerup', up)
  }

  const shown = img && page.current?.contains(img) ? img : null
  const surface = (
    <div ref={canvas} className="flex min-h-0 flex-1 flex-col overflow-hidden">
      {!hidden.ruler && <PageRuler spans={geo} onDrag={dragMargin} />}
      <div ref={(el) => { scroller.current = el; if (scrollerRef) scrollerRef.current = el }} {...ground} className={`min-h-0 flex-1 overflow-auto bg-surface-primary text-surface-on-primary ${mobile ? 'overscroll-contain' : 'p-6'}`}>
        <div ref={page} contentEditable suppressContentEditableWarning spellCheck aria-label="Document" role="textbox" aria-multiline
          onInput={changed} onKeyDown={onKey} onBlur={changed} onClick={pick}
          style={{ zoom: scale, width: pageWidth, paddingLeft: ml, paddingRight: mr, paddingTop: mt, paddingBottom: mb, ...(view === 'two' ? { ...sheetLines(Math.max(1, 1 / scale)), columnGap: mr + SHEETS + ml } : view === 'one' ? { borderWidth: Math.max(1, 1 / scale) } : {}) }}
          className={`rich-page kol-folio-write flow-root bg-surface-primary text-surface-on-primary caret-surface-on-primary outline-none [&_a]:text-surface-on-primary [&_a]:underline [&_blockquote]:border-l-2 [&_blockquote]:border-ui-line [&_blockquote]:pl-4 [&_hr]:my-4 [&_hr]:border-ui-line [&_img]:max-w-full [&_ol]:pl-6 [&_ul]:pl-6 ${pageClass}`} />
      </div>
      {shown && <ImageFrame img={shown} scale={scale} within={scroller} onWide={(w) => { setWide(shown, w); redraw((n) => n + 1) }} onDone={changed} />}
    </div>
  )

  const rail = shown && (
    <LabeledControlSection variant="editor" label="Image">
      <LabeledControl horizontal label="Placement">
        <MenuDropdown size="xs" ariaLabel="Placement" className="min-w-0 flex-1" value={placeOf(shown)} onChange={(k) => onImage((el) => setPlace(el, k))} options={PLACES.map(([value, label]) => ({ value, label }))} />
      </LabeledControl>
      <LabeledControl horizontal label="Width">
        <KolStepper icons={['minus', 'plus']} aria-label="Image width" labels={['Narrower', 'Wider']} value={Math.round(shown.getBoundingClientRect().width / scale)} min={40} max={2000} step={10} unit="px" onChange={(e) => onImage((el) => setWide(el, Number(e.target.value)))} className="min-w-0 flex-1" />
      </LabeledControl>
    </LabeledControlSection>
  )

  const status = <>
    <MenuDropdown tone="primary" size="xs" ariaLabel="Page view" value={view} onChange={pickView} options={VIEWS.map(([value, label]) => ({ value, label }))} />
  </>

  const marks = [
    { icon: 'bold', label: 'Bold', on: st.bold, run: cmd('bold') },
    { icon: 'italic', label: 'Italic', on: st.italic, run: cmd('italic') },
    { icon: 'underline', label: 'Underline', on: st.underline, run: cmd('underline') },
    { icon: 'strikethrough', label: 'Strikethrough', on: st.strike, run: cmd('strikeThrough') },
    { icon: 'highlighter', label: 'Highlight', on: st.marked, run: act(marker) },
    { icon: 'link', label: 'Link', on: st.linked, run: link },
    { icon: 'list-bullet', label: 'Bulleted list', on: st.list === 'ul', run: cmd('insertUnorderedList') },
    { text: '1.', label: 'Numbered list', on: st.list === 'ol', run: cmd('insertOrderedList') },
  ]
  const phoneTools = {
    marks, styles: BLOCKS.map(([t, label]) => ({ label, checked: (st.block ?? 'p') === t, run: cmd('formatBlock', t) })),
    onImage: () => setPicking(true), onDraw: onDraw && (() => onDraw({ put: putDrawing(null) })),
  }

  return <>
    {children({ menus, phoneTools, toolbar, surface, rail, status, stats, zoom: { value: pct, set: setZoom, in: zoomIn, out: zoomOut, fit: pageWidth ? () => setFit(true) : null },
      margins: { l: ml, r: mr, t: mt, b: mb, sheet: view !== 'wrap' }, undo: cmd('undo'), redo: cmd('redo'), find: { count: find ? (found ? `${found} found` : 'none') : '', next: () => next(), prev: () => next(true), replaceOne, replaceAll } })}
    {picking && ImagePicker && <ImagePicker urlOf={urlOf} onPick={pickImage} onClose={() => setPicking(false)} />}
    {dialog === 'fonts' && <FontChooser family={st.family ?? 'Inter'} variant={variant} size={st.size ?? 16} onClose={() => setDialog(null)} onDone={(f, v) => { setDialog(null); setFont(f, v) }} />}
    {dialog === 'spacing' && <SpacingDialog initial={{ multiple: st.spacing ?? '1.0', min: '0', max: '0', inter: '0', before: '0', after: '0' }} onClose={() => setDialog(null)} onApply={(s) => { setDialog(null); setSpacing(s) }} />}
  </>
}
