import { useState } from 'react'
import { Button, Stroke } from '@kolkrabbi/kol-component'

export const title = 'Settings window, with Basic, Dynamic and Brush'
export const text = 'With `variant="settings"` the window opens alone beside your own button. Give `value.mode` for the Basic, Dynamic and Brush tabs, and `brushes` for the brush list.'

const BRUSHES = [
  { value: 'taper', body: '<path d="M0 4 L104 1 L104 7 Z" fill="currentColor" />' },
  { value: 'ribbon', body: '<path d="M0 4 C26 0 52 8 78 4 S104 2 104 4" fill="none" stroke="currentColor" stroke-width="3" />' },
  { value: 'dot', body: '<path d="M0 4 L104 4" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-dasharray="0 8" />', scatter: true },
]
const PROFILES = { uniform: Array(11).fill(1), taper: Array.from({ length: 11 }, (_, i) => 1 - i / 10), lens: Array.from({ length: 11 }, (_, i) => 1 - Math.abs((2 * i) / 10 - 1)) }

export default function StrokeSettings() {
  const [anchor, setAnchor] = useState(null)
  const [open, setOpen] = useState(false)
  const [value, setValue] = useState({
    style: 'Solid', join: 'miter', miter: 28.96, mode: 'basic', ends: ['none', 'line-arrow'],
    profile: { key: 'uniform', samples: PROFILES.uniform },
    dynamic: { frequency: 20, wiggle: 10, smoothen: 50 },
    brush: { brush: 'taper', direction: 'forward', gap: 13, wiggle: 0 },
  })
  const onChange = (part) => setValue((v) => ({
    ...v, ...part,
    ...(part.dynamic && { dynamic: { ...v.dynamic, ...part.dynamic } }),
    ...(part.brush && { brush: { ...v.brush, ...part.brush } }),
    ...(part.profile && { profile: { key: part.profile, samples: PROFILES[part.profile] } }),
    ...(part.flip && { profile: { ...v.profile, samples: [...v.profile.samples].reverse() } }),
  }))
  return (
    <>
      <span ref={setAnchor} className="inline-flex">
        <Button size="md" variant="secondary" pressed={open} onClick={() => setOpen(!open)}>Stroke settings</Button>
      </span>
      <Stroke variant="settings" anchor={anchor} open={open} onClose={() => setOpen(false)} value={value} brushes={BRUSHES} onChange={onChange} />
    </>
  )
}
