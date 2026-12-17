import { useState } from 'react'
import { TimelineDock } from '@kolkrabbi/kol-component'

export const title = 'Lanes'
export const text = 'Without `layers`, a lane per value with keys from 0 to 1. Click a lane to add a key, drag one to move it, Alt and click to take it away, and set its easing under the lanes.'

const SEED = [
  { id: 'x', label: 'Circle x', keys: [{ t: 0, v: 0, easing: 'linear' }, { t: 0.5, v: 100, easing: 'ease' }, { t: 1, v: 0, easing: 'linear' }] },
  { id: 'opacity', label: 'Circle opacity', keys: [{ t: 0.2, v: 0.2, easing: 'in-out' }, { t: 0.8, v: 1, easing: 'hold' }] },
]

export default function TimelineDockLanes() {
  const [tracks, setTracks] = useState(SEED)
  const [t, setT] = useState(0.35)
  return (
    <div className="w-full">
      <TimelineDock tracks={tracks} t={t} onSeek={setT}
        onChange={(id, keys) => setTracks((all) => all.map((tr) => (tr.id === id ? { ...tr, keys } : tr)))} />
    </div>
  )
}
