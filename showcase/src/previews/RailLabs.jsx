import { useState } from 'react'
import { RailCameraPoses, RailForms } from '@kolkrabbi/kol-component'

/* A labs rail's Soft Forms section and a camera's poses (kol-fxr's, plan-2026-12-09-fxr-forks-home 3.17): three forms,
   the second one selected, and three pose slots, the first saved; the forms and the poses are the host's, here local */
export const stage = 'md'

const TYPES = [{ value: 'teardrop', label: 'Teardrop' }, { value: 'pill', label: 'Pill' }, { value: 'dome', label: 'Dome' }]
const CONTROLS = [{ key: 'x', label: 'Position X', min: -1, max: 1, step: 0.01 }, { key: 'rot', label: 'Rotation', min: 0, max: 360, step: 1 }]

export default function RailLabsPreview() {
  const [forms, setForms] = useState([{ t: 'teardrop', x: 0, rot: 0 }, { t: 'pill', x: 0.2, rot: 45 }, { t: 'dome', x: -0.3, rot: 90 }])
  const [sel, setSel] = useState(1)
  const [slots, setSlots] = useState([{}, null, null])
  const n = forms.length
  const set = (i, patch) => setForms(forms.map((f, k) => (k === i ? { ...f, ...patch } : f)))
  const label = (t) => TYPES.find((o) => o.value === t)?.label ?? t
  return (
    <div className="flex w-[240px] flex-col">
      <RailForms
        rows={forms.map((_, d) => ({ label: label(forms[n - 1 - d].t) }))} active={n - 1 - sel}
        onSelect={(d) => setSel(n - 1 - d)}
        onMove={(from, to) => { const a = n - 1 - from, b = n - 1 - to; if (b < 0 || b >= n) return; const next = [...forms]; [next[a], next[b]] = [next[b], next[a]]; setForms(next); setSel(b) }}
        onDelete={n > 1 ? (d) => { setForms(forms.filter((_, k) => k !== n - 1 - d)); setSel(-1) } : undefined}
        onAdd={n < 5 ? () => setForms([...forms, { t: 'dome', x: 0, rot: 0 }]) : undefined}
        onEdit={() => {}}
        selected={forms[sel] && {
          types: TYPES, type: forms[sel].t, onType: (t) => set(sel, { t }),
          controls: CONTROLS.map((c) => ({ ...c, value: forms[sel][c.key] })), onControl: (k, v) => set(sel, { [k]: v }),
        }}
      />
      <RailCameraPoses slots={slots} onSave={(i) => setSlots(slots.map((s, k) => (k === i ? {} : s)))} onRecall={() => {}} onReset={() => setSlots([null, null, null])} header />
    </div>
  )
}
