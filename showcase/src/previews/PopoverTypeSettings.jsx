import { useState } from 'react'
import { Button, PopoverSolid, PopoverTypeSettings } from '@kolkrabbi/kol-component'

/* A text layer's Type settings beside its button (kol-fxr's, plan-2026-12-09-fxr-forks-home 3.12): the layer lives
   here, as a host would hold it; the font carries kerning, ligatures and lining figures */
const FEATURES = { gsub: new Set(['calt', 'dlig', 'lnum', 'onum']), gpos: new Set(['kern']), names: {} }
const CASES = [
  { value: 'original', label: '–', tooltip: 'As typed' },
  { value: 'upper', label: 'AG', tooltip: 'Upper case' },
  { value: 'lower', label: 'ag', tooltip: 'Lower case' },
  { value: 'title', label: 'Ag', tooltip: 'Title case' },
]
export default function PopoverTypeSettingsPreview() {
  const [anchor, setAnchor] = useState(null)
  const [open, setOpen] = useState(false)
  const [layer, setLayer] = useState({ text: 'Hello type', textAlign: 'left', decoration: 'underline', features: {} })
  const patch = (p) => setLayer((l) => ({ ...l, ...p }))
  return (
    <>
      <span ref={setAnchor}><Button pressed={open} onClick={() => setOpen(!open)}>Type settings</Button></span>
      <PopoverTypeSettings anchor={anchor} open={open} onClose={() => setOpen(false)} layer={layer} set={(k, v) => patch({ [k]: v })} patch={patch}
        features={{ ...FEATURES, on: (tag) => !!layer.features?.[tag] }} cases={CASES} picker={PopoverSolid}
        preview={{ text: layer.text, style: { fontWeight: layer.weight ?? 600, textAlign: layer.textAlign } }}
        underline={{ style: layer.underlineStyle ?? 'solid', thickness: layer.underlineThicknessPct ?? null, offset: layer.underlineOffsetPct ?? null, auto: { thickness: 5, offset: 10 } }}
        variable={{ min: 100, max: 900, weight: layer.weight ?? 600, stops: [100, 400, 600, 900] }} />
    </>
  )
}
