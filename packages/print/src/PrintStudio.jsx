import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { A4Canvas, Button, ColorInputRow, ChassisEditor, Input, LabeledControl, LabeledControlSection, Menu, MenuDropdown, PickerFill, Rail, RailHeader, Textarea, ToggleGroup, ZoomBar, useMobile } from '@kolkrabbi/kol-component'
import { FONTS, LAYOUTS, flow, footLine, pageOf, paginateInDocument, sheetHtml, sheetsDocument, sourceOf, toDocxBlob, toMarkdown } from './index.js'
import { logoOf, ownLogo } from './logo.js'
import { SAMPLE } from './sample.js'
import PrintSheet from './PrintSheet.jsx'

const KEY = 'kol-print-options'
const FRESH = { logo: 'studio', own: null, side: 'left', font: 'helvetica', margins: 'normal', color: null }
const readOptions = () => { try { return { ...FRESH, ...JSON.parse(localStorage.getItem(KEY)) } } catch { return FRESH } }
const FIELDS = {
  document: [['project', 'Project'], ['client', 'Client'], ['dates', 'Dates'], ['slug', 'File slug']],
  letter: [['client', 'Client'], ['contact', 'Contact'], ['date', 'Date'], ['project', 'Project'], ['slug', 'File slug']],
  invoice: [['client', 'Client'], ['contact', 'Contact'], ['number', 'Invoice nr.'], ['dates', 'Period'], ['date', 'Date'], ['due', 'Due date'], ['project', 'Project'], ['slug', 'File slug']],
}
const MARGIN_OPTIONS = [{ value: 'narrow', label: 'Narrow' }, { value: 'normal', label: 'Normal' }, { value: 'wide', label: 'Wide' }]
const SIDES = [{ value: 'left', label: 'Left' }, { value: 'right', label: 'Right' }]
const NONE = {}
const NO_TEMPLATES = []
const today = () => new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
const escaped = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
const nameOf = (s) => (s || 'document').toLowerCase().replace(/[^\p{L}\p{N}_]+/gu, '-').replace(/^-+|-+$/g, '') || 'document'

const sheetBody = (h) => {
  const styles = (h.match(/<style[\s\S]*?<\/style>/gi) ?? []).join('')
  return /<body[\s>]/i.test(h) ? styles + (h.match(/<body[^>]*>([\s\S]*)<\/body>/i) ?? [, h])[1] : h
}
const facesOf = (template) => template?.sheets.flatMap((h) => h.match(/@font-face\s*{[^}]*}/gi) ?? []).join('\n') ?? ''
const fontFaces = (family) => [...document.styleSheets].flatMap((sheet) => {
  let rules
  try { rules = [...sheet.cssRules] } catch { return [] }
  const base = sheet.href ?? document.baseURI
  const walk = (list) => list.flatMap((r) => (r instanceof CSSFontFaceRule ? [r] : r.cssRules ? walk([...r.cssRules]) : r.styleSheet ? walk([...r.styleSheet.cssRules]) : []))
  return walk(rules).filter((r) => r.style.getPropertyValue('font-family').replace(/["']/g, '') === family)
    .map((r) => r.cssText.replace(/url\("?([^")]+)"?\)/g, (_, u) => `url("${new URL(u, base).href}")`))
}).join('\n')
const download = (blob, name) => {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob); a.download = name
  document.body.appendChild(a); a.click(); a.remove()
  setTimeout(() => URL.revokeObjectURL(a.href), 1000)
}
/**
 * PrintStudio: a text as A4 pages, ready to send. It opens in the Chassis: the text and its options in the left rail, the
 * pages on their canvas, where they zoom and move.
 *
 * Three layouts take the same text: Document (the studio's header, numbered sections, tables, footnotes, the marks), Letter
 * and Invoice. The logo, the font, the margins and one colour are the same for the three, and are kept in this browser for
 * the next document. Press a line on a page and change it there, and the text in the rail changes with it; press the logo
 * to swap it, move it or take it away. PDF prints the pages as they are, DOCX has the same text, logo, font, margins and
 * colour, and MD is the source.
 *
 * With no `markdown` it opens with a sample text. An app's own finished boards (`templates`) join the layouts, shown and
 * printed as they are.
 *
 * @param {Object}   studio         `{ studio, designer, address, contacts }`: the sheet's header, the signature and the parties
 *                                  (the caller's: the package ships no studio's details)
 * @param {string}   logoSvg        the studio's logo, as markup
 * @param {string}   logoPngUrl     the studio's logo as a PNG url, for the DOCX; unset, it is drawn from `logoSvg`
 * @param {Object}   meta           the details: `{ project, slug, client, contact?, site?, dates, date?, due?, number? }`
 * @param {string}   markdown       the starting text (kol-docs markdown, frontmatter `title`)
 * @param {Array}    templates      `[{ id, label, sheets: [html] }]`, finished A4 boards (1190 by 1684)
 * @param {string}   [layout='document']  the layout it opens in: `document`, `letter`, `invoice` or a template's id
 * @param {Function} [onChange]     `({ markdown, meta, layout })` on every change, for a host that keeps them
 * @param {string}   [className]    extra classes
 */
export default function PrintStudio({ studio = NONE, logoSvg = '', logoPngUrl, meta: metaProp = NONE, markdown = '', templates = NO_TEMPLATES, layout: layoutProp = 'document', onChange, className = '' }) {
  const [layout, setLayout] = useState(layoutProp)
  const [md, setMd] = useState(() => (markdown.trim() ? markdown.replace(/\r\n?/g, '\n') : SAMPLE))
  const [meta, setMeta] = useState(() => ({ project: '', slug: 'doc', client: '', dates: '', date: today(), ...metaProp }))
  const [options, setOptions] = useState(readOptions)
  const [view, setView] = useState({ sheets: [], pages: [], css: '', doc: '', version: 0 })
  const [tick, setTick] = useState(0)
  const [zoom, setZoom] = useState(null)
  const [hidden, setHidden] = useState(false)
  const [menu, setMenu] = useState(null)
  const [error, setError] = useState(null)
  const mobile = useMobile()
  const file = useRef(null)
  const frame = useRef(null)
  const box = useRef(null)
  const session = useRef(null)
  const places = useRef([])
  const touched = useRef(false)
  const now = useRef(null)
  const template = templates.find((t) => t.id === layout)

  const set = (next) => setOptions((o) => {
    const all = { ...o, ...next }
    try { localStorage.setItem(KEY, JSON.stringify(all)) } catch { setError('The logo is too large to keep for the next document.') }
    return all
  })

  useLayoutEffect(() => {
    if (session.current) return
    if (template) {
      setView((v) => ({ sheets: template.sheets.map((h) => `<section class="sheet">${sheetBody(h)}</section>`), pages: [], css: '', doc: template.label, version: v.version + 1 }))
      return
    }
    const page = pageOf({ ...options, layout })
    const { html, doc, spots, keys } = flow(md, meta, studio, { layout, edit: true })
    const pages = md.trim() ? paginateInDocument(html, document, page.css, page) : ['']
    const logo = logoOf({ source: options.logo, own: options.own }, { logoSvg, logoPngUrl })
    const foot = footLine(studio, meta, doc, layout)
    const sheets = pages.map((p, i) => sheetHtml(p, i, pages.length, { studio, logo: logo?.html ?? '', foot: escaped(foot), page }))
    places.current = spots
    setView((v) => ({ sheets, pages, css: page.css, doc, keys, page, logo, foot, version: v.version + 1 }))
  }, [md, meta, studio, options, layout, template, logoSvg, logoPngUrl, tick])
  now.current = { md, meta, view }
  useEffect(() => { onChange?.({ markdown: md, meta, layout }) }, [md, meta, layout]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    let on = true
    const family = FONTS.find((f) => f.value === options.font)?.label ?? ''
    Promise.all(['', 'bold ', 'italic '].map((s) => document.fonts.load(`${s}18px "${family}"`))).then(() => on && setTick((n) => n + 1), () => {})
    return () => { on = false }
  }, [options.font])

  const faces = facesOf(template)
  useEffect(() => {
    if (!faces) return undefined
    const el = Object.assign(document.createElement('style'), { textContent: faces })
    document.head.append(el)
    return () => el.remove()
  }, [faces])

  const editing = () => [...(box.current?.querySelectorAll('[data-print-sheet]') ?? [])].some((h) => h.shadowRoot.activeElement?.matches('[data-e], [data-f]'))
  const hands = {
    start: (el) => {
      const was = session.current
      if (was?.el === el) return
      if (was?.spot && was.text != null) {
        const end = was.spot.start + was.text.length, by = end - was.spot.end, title = was.spot.kind === 'title'
        places.current = places.current.map((s, i) => (i === was.at ? { start: title ? s.start + 2 : s.start, end: title ? end - 2 : end, kind: title ? 'heading' : s.kind }
          : s.start >= was.spot.start ? { ...s, start: s.start + by, end: s.end + by } : s))
      }
      const { md: base, meta: details, view: v } = now.current
      session.current = { el, base, details, field: el.dataset.f, at: Number(el.dataset.e), spot: places.current[el.dataset.e], keys: v.keys, text: null }
    },
    write: (el) => {
      hands.start(el)
      const s = session.current
      touched.current = true
      if (s.field) { s.text = el.textContent.replace(/[\s\u00a0]+/g, ' ').trim(); setMeta({ ...s.details, [s.field]: s.text }); return }
      if (!s.spot) return
      const text = sourceOf(el, s.spot.kind === 'title' ? 'heading' : s.spot.kind, s.keys)
      s.text = s.spot.kind === 'title' ? `# ${text}\n\n` : text
      setMd(s.base.slice(0, s.spot.start) + s.text + s.base.slice(s.spot.end))
    },
    undo: () => { const s = session.current; if (s?.text == null) return; s.text = null; setMd(s.base); setMeta(s.details) },
    end: () => setTimeout(() => {
      if (!session.current || editing()) return
      session.current = null
      if (touched.current) { touched.current = false; setTick((n) => n + 1) }
    }),
    logo: (el) => { const at = el.getBoundingClientRect(); setMenu({ getBoundingClientRect: () => at }) },
  }

  const pick = async (e) => {
    const picked = e.target.files?.[0]
    e.target.value = ''
    if (!picked) return
    setError(null)
    try { set({ logo: 'own', own: await ownLogo(picked) }) } catch (err) { setError(err.message) }
  }
  const swap = () => file.current.click()
  const pickSource = (logo) => (logo === 'own' && !options.own ? swap() : set({ logo }))

  const fileName = template ? nameOf(template.label) : `${meta.slug}-${nameOf(view.doc)}`
  const printPdf = () => {
    const f = frame.current
    const css = template ? facesOf(template) : fontFaces(view.page.font) + view.css
    f.onload = async () => {
      await f.contentDocument.fonts.ready
      f.contentWindow.focus()
      const title = document.title
      document.title = fileName
      f.contentWindow.print()
      document.title = title
    }
    f.srcdoc = sheetsDocument(view.sheets, { title: escaped(fileName), css })
  }
  const saveDocx = async () => {
    setError(null)
    try {
      const { pages, foot, doc, page, logo } = view
      download(await toDocxBlob(pages, { foot, title: `${doc} ${meta.project}`.trim(), studio, page, logoPng: await logo?.png(), logoSize: logo?.size }), `${fileName}.docx`)
    } catch (err) { setError(err.message) }
  }
  const saveMd = () => download(new Blob([toMarkdown(md, { meta, studio, doc: view.doc })], { type: 'text/markdown' }), `${fileName}.md`)

  const count = view.sheets.length
  const sections = (
    <>
      <LabeledControlSection variant="editor" label="Layout">
        <MenuDropdown size="xs" value={layout} onChange={setLayout} ariaLabel="Layout" options={[...LAYOUTS, ...templates.map((t) => ({ value: t.id, label: t.label }))]} />
      </LabeledControlSection>
      {!template && (
        <>
          <LabeledControlSection variant="editor" label="Page">
            <LabeledControl horizontal label="Logo">
              <MenuDropdown size="xs" className="min-w-0 flex-1" value={options.logo} onChange={pickSource} ariaLabel="Logo" options={[{ value: 'studio', label: 'Studio' }, { value: 'own', label: 'Your own' }, { value: 'none', label: 'None' }]} />
            </LabeledControl>
            {options.logo !== 'none' && (
              <LabeledControl horizontal label="Side">
                <ToggleGroup className="w-full" ariaLabel="Side" value={options.side} onChange={(side) => set({ side })} options={SIDES} />
              </LabeledControl>
            )}
            <LabeledControl horizontal label="Font">
              <MenuDropdown size="xs" className="min-w-0 flex-1" value={options.font} onChange={(font) => set({ font })} ariaLabel="Font" options={FONTS.map(({ value, label }) => ({ value, label }))} />
            </LabeledControl>
            <LabeledControl label="Margins">
              <ToggleGroup className="w-full" ariaLabel="Margins" value={options.margins} onChange={(margins) => set({ margins })} options={MARGIN_OPTIONS} />
            </LabeledControl>
            <LabeledControl horizontal label="Colour">
              <div className="min-w-0 flex-1">
                <ColorInputRow variant="joined" picker={PickerFill} clearable label="Colour" value={options.color ?? view.page?.accent} resolved={options.color ?? view.page?.accent} opacity={null} onChange={(c) => set({ color: /^#[0-9a-f]{6}/i.test(c ?? '') ? c.slice(0, 7) : null })} />
              </div>
            </LabeledControl>
          </LabeledControlSection>
          <LabeledControlSection variant="editor" label="Details">
            {FIELDS[layout].map(([k, label]) => (
              <LabeledControl key={k} horizontal label={label}>
                <Input size="xs" className="min-w-0 flex-1" value={meta[k] ?? ''} onChange={(e) => setMeta((m) => ({ ...m, [k]: e.target.value }))} aria-label={label} />
              </LabeledControl>
            ))}
          </LabeledControlSection>
          <LabeledControlSection variant="editor" label="Markdown">
            <Textarea rows={16} axis="y" value={md} onChange={(e) => setMd(e.target.value)} aria-label="Markdown" className="kol-mono-12" />
          </LabeledControlSection>
        </>
      )}
    </>
  )
  const actions = (
    <>
      <div className="flex flex-wrap gap-2">
        <Button size="xs" variant="inverse" onClick={printPdf} disabled={!count}>PDF</Button>
        <Button size="xs" onClick={saveDocx} disabled={!!template || !md.trim()}>DOCX</Button>
        <Button size="xs" onClick={saveMd} disabled={!!template || !md.trim()}>MD</Button>
      </div>
      {error && <p role="alert" className="kol-ui-help m-0 text-emphasis">{error}</p>}
      <div className="flex items-center justify-between">
        <span className="kol-mono-10 text-meta">{count} {count === 1 ? 'sheet' : 'sheets'}, A4</span>
        {!mobile && <ZoomBar value={zoom ?? 1} max={4} onChange={setZoom} />}
      </div>
    </>
  )
  const sheets = view.sheets.map((html, i) => <PrintSheet key={i} html={html} css={view.css} version={view.version} label={`${view.doc}, page ${i + 1} of ${count}`} hands={!template ? hands : undefined} />)
  const more = (
    <>
      <input ref={file} type="file" accept="image/*" hidden onChange={pick} data-print-logo />
      {menu && <Menu open anchor={menu} aria-label="Logo" onClose={() => setMenu(null)} items={[
        { label: 'Swap the logo', icon: 'swap', onClick: swap },
        ...(options.logo === 'own' && logoSvg ? [{ label: "The studio's logo", icon: 'image', onClick: () => set({ logo: 'studio' }) }] : []),
        options.side === 'left' ? { label: 'Move right', icon: 'arrow-right', onClick: () => set({ side: 'right' }) } : { label: 'Move left', icon: 'arrow-left', onClick: () => set({ side: 'left' }) },
        { label: 'Take away', icon: 'eye-off', onClick: () => set({ logo: 'none' }) },
      ]} />}
      <iframe ref={frame} title="Print" aria-hidden="true" tabIndex={-1} className="pointer-events-none fixed size-0 border-0 opacity-0" data-print-frame />
    </>
  )

  if (mobile) {
    return (
      <div ref={box} className={`flex flex-col ${className}`.trim()} data-print-studio>
        {sections}
        <LabeledControlSection variant="editor">{actions}</LabeledControlSection>
        <A4Canvas className="mt-4">{sheets}</A4Canvas>
        {more}
      </div>
    )
  }
  return (
    <div ref={box} className={`h-full min-h-0 ${className}`.trim()} data-print-studio>
      <ChassisEditor docked leftHidden={hidden} onLeftHidden={setHidden}
        left={<Rail mode="docked" side="left" aria-label="Print" header={<RailHeader docked title="Print" />} footer={<div className="flex flex-col gap-2">{actions}</div>}>{sections}</Rail>}>
        <A4Canvas zoom={zoom} onZoom={setZoom}>{sheets}</A4Canvas>
      </ChassisEditor>
      {more}
    </div>
  )
}
