import { useEffect, useRef, useState } from 'react'
import { TimelineDock, sampleTrack } from '@kolkrabbi/kol-component'

export const stage = 'lg'

const SEED = [
  { id: 'circle:x', label: 'Circle · x', keys: [{ t: 0, v: 0, easing: 'linear' }, { t: 0.5, v: 100, easing: 'ease' }, { t: 1, v: 0, easing: 'linear' }] },
  { id: 'circle:opacity', label: 'Circle · opacity', keys: [{ t: 0.2, v: 0.2, easing: 'in-out' }, { t: 0.8, v: 1, easing: 'hold' }] },
]

export const variants = ['default', 'layers']

function TimelineLayersPreview() {
  const [time, setTime] = useState(3)
  const [playing, setPlaying] = useState(false)
  const [loop, setLoop] = useState(false)
  const [keys, setKeys] = useState([0, 4, 8])
  return (
    <div className="w-full"><TimelineDock layers title="Untitled" count={2} time={time} duration={12} playing={playing} loop={loop}
      onSeek={setTime} onPlay={setPlaying} onLoop={setLoop}
      onKeyMove={(_, i, t) => setKeys((k) => k.map((v, j) => (j === i ? t : v)))} onKeyDelete={(_, i) => setKeys((k) => k.filter((_, j) => j !== i))}
      tracks={[{ id: 'a', name: 'Rectangle', icon: 'rectangle', keyframes: keys, visible: true, locked: false, selected: true }, { id: 'b', name: 'Ellipse', icon: 'circle', keyframes: [] }]} /></div>
  )
}

export default function TimelineDockPreview({ variant = 'default' }) {
  if (variant === 'layers') return <TimelineLayersPreview />
  const [tracks, setTracks] = useState(SEED)
  const [t, setT] = useState(0)
  const [playing, setPlaying] = useState(true)
  const start = useRef(performance.now())

  useEffect(() => {
    if (!playing) return
    let raf
    const loop = (now) => { setT(((now - start.current) / 4000) % 1); raf = requestAnimationFrame(loop) }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [playing])

  const readouts = tracks.map((tr) => <span key={tr.id}>{tr.label} = {Number(sampleTrack(tr.keys, t)).toFixed(2)}</span>)
  return (
    <div className="flex w-full max-w-2xl flex-col gap-3">
      <div className="flex items-center gap-4 kol-helper-12 text-meta">
        <button type="button" className="kol-mono-12 text-emphasis" onClick={() => setPlaying((p) => !p)}>{playing ? 'pause' : 'play'}</button>
        {readouts}
      </div>
      <div className="rounded border border-fg-08 overflow-hidden">
        <TimelineDock
          tracks={tracks}
          t={t}
          onSeek={(next) => { setPlaying(false); setT(next) }}
          onChange={(id, keys) => setTracks((all) => all.map((tr) => (tr.id === id ? { ...tr, keys } : tr)))}
        />
      </div>
    </div>
  )
}
