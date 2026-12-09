/* WindowExportFrame — the tuner's Export window, lifted from kol-fxr (src/tune/WindowExportFrame.jsx,
   plan-2026-12-08-ds-owns-the-ui 3.2): the export frame in the one window frame (WindowFrame), the controls in the middle,
   the preview at the right, Reset, Cancel and Export at the foot. The frame's controls come first (`tweaks`), then the
   format (SVG or PNG) and the file's name. The preview is the very SVG the export writes. The settings are remembered
   while the app is open.
   `form` is the tuned form `{ d, fillRule }`, `name` the form's name. `frame` is the export frame's engine: FRAME_SPEC,
   FRAME_START, RATIOS, frameSvg(form, values), framePng(svg). `tweaks({ spec, values, onChange })` draws the frame's
   controls (fxr's RailTweaks). */
import { useEffect, useMemo, useState } from 'react'
import Button from '../atoms/Button.jsx'
import Input from '../atoms/Input.jsx'
import LabeledControl from '../molecules/LabeledControl.jsx'
import TabsRow from '../molecules/TabsRow.jsx'
import { downloadBlob } from '../hooks/svgExport.js'
import WindowFrame from './WindowFrame.jsx'

/* a name reaches a filesystem */
const safeName = (t) => String(t ?? '').replace(/[\\/:*?"<>|]+/g, '-').replace(/\s+/g, ' ').trim().slice(0, 80) || 'Untitled'
let last = null
const FORMATS = [{ value: 'svg', label: 'SVG' }, { value: 'png', label: 'PNG' }]

export default function WindowExportFrame({ form, name: formName, frame, tweaks, onClose }) {
  const [o, setO] = useState(() => ({ ...(last ?? { ...frame.FRAME_START, format: 'svg' }) }))
  const [name, setName] = useState(formName || 'Untitled')
  const [busy, setBusy] = useState(false)
  useEffect(() => { last = { ...o } }, [o])
  const svg = useMemo(() => (form?.d ? frame.frameSvg(form, o) : ''), [form, o, frame])
  const [W, H] = frame.RATIOS[o.ratio] ?? frame.RATIOS['1:1']
  const [preview, setPreview] = useState(null)
  useEffect(() => {
    if (!svg) { setPreview(null); return undefined }
    const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }))
    setPreview(url)
    return () => URL.revokeObjectURL(url)
  }, [svg])
  const run = async () => {
    if (!svg || busy) return
    setBusy(true)
    try {
      const blob = o.format === 'png' ? await frame.framePng(svg) : new Blob([svg], { type: 'image/svg+xml' })
      downloadBlob(blob, `${safeName(name)}.${o.format}`)
      onClose()
    } finally { setBusy(false) }
  }
  return (
    <WindowFrame movable="tune-export" onClose={onClose} title="Export" kind={o.ratio} dataWindow="tune-export" bodyKey="tune-export"
      aside={(
        <div className="flex flex-col" data-preview-column>
          <header className="flex items-baseline justify-between pb-4">
            <h3 className="kol-ui-section text-surface-on-primary">Preview</h3>
          </header>
          {/* the transparency checker: the line and the field, 8 square */}
          <div className="flex aspect-square w-full items-center justify-center overflow-hidden rounded-[var(--kol-radius-4)] bg-[repeating-conic-gradient(var(--kol-ui-line)_0_25%,var(--kol-ui-field)_0_50%)] bg-size-[8px_8px] p-4" data-export-preview>
            {preview
              ? <img src={preview} alt={`Preview of ${name}`} className="max-h-full max-w-full object-contain" />
              : <span className="kol-ui-help text-oq-64">Nothing to export yet.</span>}
          </div>
          <div className="flex justify-between pt-3 pb-5">
            <span className="kol-ui-help text-oq-64">1 file</span>
            <span className="kol-ui-meta font-mono text-oq-64" data-export-size>{W} × {H} px</span>
          </div>
        </div>
      )}
      footer={(
        <>
          <Button onClick={() => setO({ ...frame.FRAME_START, format: 'svg' })}>Reset</Button>
          <span className="flex-1" />
          <Button onClick={onClose}>Cancel</Button>
          <Button tone="primary" iconLeft="download" disabled={!svg || busy} onClick={run}>Export</Button>
        </>
      )}>
      <div className="-mx-4 -mt-2 flex flex-col [&>section:first-child]:before:hidden">
        {tweaks?.({ spec: frame.FRAME_SPEC, values: o, onChange: (k, v) => setO((x) => ({ ...x, [k]: k === 'fit' ? +v : v })) })}
      </div>
      <section className="mt-5 flex flex-col gap-4" data-group="Format">
        <h3 className="kol-ui-section text-surface-on-primary">Format</h3>
        <TabsRow variant="track" choice ariaLabel="Format" tabs={FORMATS} value={o.format} onChange={(v) => setO((x) => ({ ...x, format: v }))} className="w-full" data-control="Format" />
        <LabeledControl label="Name">
          <div className="flex w-full items-center gap-2">
            <Input size="sm" aria-label="File name" data-control="Name" value={name} onChange={(e) => setName(e.target.value)} className="min-w-0 flex-1" />
            <span className="kol-ui-meta shrink-0 font-mono text-oq-64">.{o.format}</span>
          </div>
        </LabeledControl>
      </section>
    </WindowFrame>
  )
}
