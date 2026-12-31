import { useEffect, useMemo, useState } from 'react'
import Button from '../atoms/Button.jsx'
import Input from '../atoms/Input.jsx'
import LabeledControl from '../molecules/LabeledControl.jsx'
import TabsRow from '../molecules/TabsRow.jsx'
import { downloadBlob } from '../hooks/svgExport.js'
import { LabeledControlSection } from './SettingsPanel.jsx'
import WindowFrame from './WindowFrame.jsx'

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
  const formatField = <TabsRow variant="track" choice ariaLabel="Format" tabs={FORMATS} value={o.format} onChange={(v) => setO((x) => ({ ...x, format: v }))} className="w-full" data-control="Format" />
  const nameField = (
    <LabeledControl label="Name">
      <Input size="xs" aria-label="File name" data-control="Name" value={name} onChange={(e) => setName(e.target.value)} suffix={`.${o.format}`} className="w-full" />
    </LabeledControl>
  )
  return (
    <WindowFrame movable="tune-export" onClose={onClose} title="Export" kind={o.ratio} dataWindow="tune-export" bodyKey="tune-export"
      phone={<>
        {formatField}
        {nameField}
        <Button variant="accent" iconLeft="download" className="w-full" disabled={!svg || busy} onClick={run}>Export</Button>
      </>}
      output={{ title: 'Preview', ground: 'checker', inset: true, src: preview, alt: `Preview of ${name}`, empty: 'Nothing to export yet.', caption: '1 file', size: <span data-export-size>{W} × {H} px</span> }}
      footer={(
        <>
          <Button onClick={() => setO({ ...frame.FRAME_START, format: 'svg' })}>Reset</Button>
          <span className="flex-1" />
          <Button onClick={onClose}>Cancel</Button>
          <Button variant="accent" iconLeft="download" disabled={!svg || busy} onClick={run}>Export</Button>
        </>
      )}>
      <div className="-mx-4 -mt-2 flex flex-col [&>section:first-child]:before:hidden">
        {tweaks?.({ spec: frame.FRAME_SPEC, values: o, onChange: (k, v) => setO((x) => ({ ...x, [k]: k === 'fit' ? +v : v })) })}
      </div>
      <LabeledControlSection variant="window" label="Format" className="mt-5">
        {formatField}
        {nameField}
      </LabeledControlSection>
    </WindowFrame>
  )
}
