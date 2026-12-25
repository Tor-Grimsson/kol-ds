import { useEffect, useRef, useState } from 'react'
import Button from '../atoms/Button.jsx'
import ButtonSplit from '../molecules/ButtonSplit.jsx'
import MenuDropdown from '../molecules/MenuDropdown.jsx'
import LabeledControl from '../molecules/LabeledControl.jsx'
import { Menu } from '../molecules/Menu.jsx'
import { PopoverPanel } from '../utilities/Popover.jsx'

/**
 * WindowOutput — The editor's Output window. the editor's Output window (from kol-fxr's `shell/windows/WindowOutput.jsx`, plan-2026-12-08-ds-owns-the-ui
 * 3.2): Aspect; Export, the @Nx scale over one split button, Export PNG, its chevron the four exports (Export PNG, Export
 * loop (webm), Record and Stop recording, Batch export), and Open output window under it. A recording stops when the
 * window closes.
 *
 *   aspects               the frame's aspects `[{ value, label }]`; aspect, onAspect(value)
 *   canvasW, canvasH      the frame's size, for the scale rows
 *   onExportPng(scale), onExportLoop(scale), onBatchExport(), onOpenOutputWindow()
 *   onRecordStart(scale)  resolves true when recording started; onRecordStop()
 */
export default function WindowOutput({ aspects = [], aspect, onAspect, canvasW = 0, canvasH = 0, onExportPng, onExportLoop, onRecordStart, onRecordStop, onBatchExport, onOpenOutputWindow, onClose }) {
  const [scale, setScale] = useState(1)
  const [recording, setRecording] = useState(false)
  const [menu, setMenu] = useState(false)
  const split = useRef(null)
  const stop = useRef(onRecordStop); stop.current = onRecordStop
  useEffect(() => () => { stop.current?.() }, [])

  const toggleRecord = async () => {
    if (recording) { await onRecordStop?.(); setRecording(false); return }
    if (await onRecordStart?.(scale)) setRecording(true)
  }
  const scales = [1, 2, 3].map((k) => ({ value: k, label: `@${k}x / ${canvasW * k} × ${canvasH * k}` }))
  const rows = [
    { label: 'Export PNG', icon: 'download', run: () => onExportPng?.(scale) },
    { label: 'Export loop (webm)', icon: 'download', run: () => onExportLoop?.(scale) },
    { label: recording ? 'Stop recording' : 'Record', icon: recording ? 'eye-on' : 'download', run: toggleRecord },
    { label: 'Batch export', icon: 'layers', run: () => onBatchExport?.() },
  ]
  return (
    <PopoverPanel variant="window" title="Output" name="output" onClose={onClose}>
      <LabeledControl label="Aspect">
        <MenuDropdown fused={false} ariaLabel="Aspect" options={aspects} value={aspect} onChange={onAspect} className="min-w-0 flex-1" />
      </LabeledControl>
      <LabeledControl label="Export">
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <MenuDropdown fused={false} ariaLabel="Export scale" options={scales} value={scale} onChange={(v) => setScale(Number(v))} className="w-full" />
          <span ref={split} className="flex [&>div]:flex-1 [&>div>button:first-child]:flex-1">
            <ButtonSplit variant="accent" iconLeft="download" onClick={() => onExportPng?.(scale)} onMenu={() => setMenu((o) => !o)} menuLabel="Export options">Export PNG</ButtonSplit>
          </span>
          <Button iconLeft="maximize" className="w-full" onClick={onOpenOutputWindow}>Open output window</Button>
        </div>
      </LabeledControl>
      <Menu anchor={split} open={menu} onClose={() => setMenu(false)} aria-label="Export" groups={[rows]} onSelect={(r) => r.run()} />
    </PopoverPanel>
  )
}
