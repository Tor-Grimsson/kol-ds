import { useState } from 'react'
import { Button, Divider, SectionText, SpecList, useMediaQuery } from '@kolkrabbi/kol-component'
import { IconLoader } from '@kolkrabbi/kol-icons'
import PageShell from './PageShell.jsx'

/* taxonomy-ok: organism — nests PageShell (relative) + kol-component's SectionText, SpecList, Divider, Button */

/**
 * StudioDetail — A module's or a patch's own page. one page for the thing a Library card opens — a module, a
 * patch, a file — in every Studio app (plan home-library-detail-one-card 3.1, 2026-10-24; user, on the three
 * hand-written pages: *"why was this not designed for in rack-hub"* · *"what back is this"*).
 *
 * kol-monitor wrote it first (`ModuleDetailPage`, 2026-09-02), kol-mirror ported it, the rack-hub twin copied it
 * back, and each kept its own Back (a pill, a span), its own heading classes and its own button row. The page is
 * made here once, from DATA, and an app passes nothing it draws itself:
 *
 *   ‹ Back                      the eyebrow of the masthead — a TEXT LINK, never a Button (history back by default)
 *   Title / subtitle            `SectionText level="app"` (the app masthead, the DS's one)
 *   Description                 sentences
 *   Controls, Specifications    a SectionText each: a SpecList of `{ kind?, label, value?, hint? }`, or lines of text
 *   Code                        the first lines, "View full source" opening the whole file in an overlay
 *   the preview                 the right column (a desk: 50 %; a phone: a 160 band above) — click to expand
 *   the actions                 `[{ label, onClick }]`, drawn as DS Buttons under a hairline
 *
 * The prose is `kol-mono-12` (line-height-bearing), the section headings `kol-helper-14`, kol-monitor's steps, kept.
 *
 * @param {{ label?: string, onClick?: Function }} [back]  the eyebrow link; `onClick` defaults to `history.back()`
 * @param {ReactNode} title · subtitle   the masthead
 * @param {string|string[]} [description]  prose — a string is split into sentences, an array is drawn as given
 * @param {Array}  [sections]  `[{ label, rows: [{ kind?, label, value?, hint? }], text? }]` — drawn as SpecList: `kind`
 *                             (Knob, Input) stands before the `label`, `hint` (a range, a signal) after the `value`. Rows
 *                             that are all a `label` alone, and `text` (string | string[]) in place of rows, are paragraphs
 * @param {{ source: string, filename?: string, lines?: number }} [code]  the source; the page shows `lines` (5) and an
 *                             overlay with the whole file and its download
 * @param {ReactNode|{ src: string, alt?: string, contain?: boolean }} [preview]  the right column — an image (click
 *                             to expand) or the consumer's node (a rendered module front)
 * @param {Array}  [actions]   `[{ label, onClick, icon? }]` — the bottom row, DS `Button tone="primary" size="md"`
 * @param {{ title: string, subtitle?: string }} [notFound]  draw the not-found masthead instead of the page
 * @param {string} [className] on the shell
 */
export default function StudioDetail({ back, title, subtitle, description, sections = [], code, preview, actions = [], notFound, className = '' }) {
  const narrow = useMediaQuery('(max-width: 767px)')
  const [fullView, setFullView] = useState(false)
  const [codeView, setCodeView] = useState(false)
  if (notFound) {
    return (
      <PageShell className={className}>
        <SectionText level="app" headline={notFound.title} body={notFound.subtitle} />
      </PageShell>
    )
  }
  const goBack = back?.onClick ?? (() => window.history.back())
  const sentences = Array.isArray(description) ? description : typeof description === 'string'
    ? description.split('. ').filter(Boolean).map((s) => (s.endsWith('.') ? s : `${s}.`)) : []
  const lines = code?.source ? code.source.split('\n').slice(0, code.lines ?? 5).join('\n') : null
  const downloadSource = () => {
    const blob = new Blob([code.source], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a'); a.href = url; a.download = code.filename ?? 'source.txt'; a.click()
    URL.revokeObjectURL(url)
  }
  const image = preview && typeof preview === 'object' && 'src' in preview ? preview : null
  const block = (label, text, children) => (
    <SectionText key={label} headline={label} headlineClass="kol-helper-14 text-fg-80"
      body={text?.length ? text.map((t, i) => <p key={i}>{t}</p>) : undefined}
      bodyClass="flex flex-col gap-2 kol-mono-12 text-fg-48">
      {children}
    </SectionText>
  )
  const asLine = (row) => row.value == null && row.hint == null && !row.kind
  const asItem = (row) => ({
    label: row.kind ? `${row.kind} ${row.label}` : row.label,
    value: row.value != null && row.hint != null ? <>{row.value}, {row.hint}</> : row.value ?? row.hint,
  })
  const section = ({ label, text, rows = [] }) => {
    if (text != null) return block(label, Array.isArray(text) ? text : [text])
    if (rows.every(asLine)) return block(label, rows.map((row) => row.label))
    return block(label, null, <SpecList items={rows.map(asItem)} className="self-stretch" />)
  }

  return (
    <PageShell mode={narrow ? 'scroll' : 'fixed'} className={className}>
      <SectionText
        level="app"
        eyebrow={<span onClick={goBack} className="kol-helper-12 text-fg-48 hover:text-fg-96 cursor-pointer select-none inline-flex items-center gap-1"><IconLoader name="chevron-left" size="1em" />{back?.label ?? 'Back'}</span>}
        headline={title}
        body={subtitle}
      />
      <Divider className="mb-6" />

      <div className="flex" style={{ flexDirection: narrow ? 'column' : 'row', gap: narrow ? 24 : 48, flex: 1, minHeight: 0 }}>
        <div className="flex flex-col justify-between" style={{ flex: 1, overflow: narrow ? 'visible' : 'auto', paddingTop: 4, paddingBottom: 4 }}>
          <div className="flex flex-col" style={{ gap: 32 }}>
            {sentences.length > 0 && block('Description', sentences)}
            {sections.map(section)}
            {lines && block('Code', null, (
              <div className="self-stretch">
                <pre className="kol-mono-12 text-fg-32" style={{ margin: 0, overflow: 'hidden' }}>{lines}</pre>
                <span className="kol-helper-10 text-fg-48 hover:text-fg-96 cursor-pointer inline-block" style={{ marginTop: 8 }} onClick={() => setCodeView(true)}>View full source</span>
              </div>
            ))}
          </div>

          {actions.length > 0 && (
            <div className="flex flex-col" style={{ gap: 16, marginTop: 32, paddingBottom: 'var(--kol-shell-bar-clear, 0px)' }}>
              <Divider />
              <div className="flex" style={{ gap: 12 }}>
                {actions.map((a) => <Button key={a.label} variant="primary" size="xs" iconLeft={a.icon} onClick={a.onClick}>{a.label}</Button>)}
              </div>
            </div>
          )}
        </div>

        {preview && (
          image ? (
            <div
              className="kol-detail-preview bg-surface-tertiary border border-fg-08 relative cursor-pointer overflow-hidden"
              onClick={() => setFullView(true)}
              style={{ flex: narrow ? '0 0 auto' : '0 0 50%', order: narrow ? -1 : 0, height: narrow ? 160 : undefined, borderRadius: 4, padding: narrow ? 12 : 24 }}
            >
              <img src={image.src} alt={image.alt ?? ''} className="size-full" style={{ objectFit: image.contain ? 'contain' : 'cover' }} />
              <div className="kol-detail-preview-overlay absolute inset-0 flex items-center justify-center" style={{ background: 'color-mix(in srgb, var(--kol-color-ab-black) 60%, transparent)', opacity: 0, transition: 'opacity 0.2s' }}>
                <span className="kol-helper-12 text-fg-64">{narrow ? 'Tap to expand' : 'Click to expand'}</span>
              </div>
            </div>
          ) : (
            <div style={{ flex: narrow ? '0 0 auto' : '0 0 50%', order: narrow ? -1 : 0, minWidth: 0 }}>{preview}</div>
          )
        )}
      </div>

      {fullView && image && (
        <div onClick={() => setFullView(false)} className="fixed inset-0 flex items-center justify-center cursor-pointer" style={{ zIndex: 'var(--kol-z-modal)', background: 'color-mix(in srgb, var(--kol-color-ab-black) 90%, transparent)' }}>
          <span onClick={(e) => { e.stopPropagation(); setFullView(false) }} className="kol-helper-12 text-fg-48 hover:text-fg-96 absolute cursor-pointer" style={{ top: 24, right: 24 }}>Close</span>
          <img src={image.src} alt={image.alt ?? ''} style={{ maxWidth: '90vw', maxHeight: '90vh', objectFit: 'contain' }} />
        </div>
      )}
      {codeView && code?.source && (
        <div onClick={() => setCodeView(false)} className="fixed inset-0 flex items-center justify-center cursor-pointer" style={{ zIndex: 'var(--kol-z-modal)', background: 'color-mix(in srgb, var(--kol-color-ab-black) 90%, transparent)' }}>
          <div className="absolute flex items-center" style={{ top: 24, right: 24, gap: 16 }}>
            <span onClick={(e) => { e.stopPropagation(); downloadSource() }} className="kol-helper-12 text-fg-48 hover:text-fg-96 cursor-pointer">Download</span>
            <span onClick={(e) => { e.stopPropagation(); setCodeView(false) }} className="kol-helper-12 text-fg-48 hover:text-fg-96 cursor-pointer">Close</span>
          </div>
          <pre onClick={(e) => e.stopPropagation()} className="kol-mono-12 text-fg-64" style={{ maxWidth: '85vw', maxHeight: '85vh', overflow: 'auto', padding: 32, margin: 0, cursor: 'text', userSelect: 'text' }}>{code.source}</pre>
        </div>
      )}
    </PageShell>
  )
}
