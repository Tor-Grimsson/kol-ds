import { useEffect, useRef, useState } from 'react'
import { TimelineDock } from '@kolkrabbi/kol-component'

const DURATION = 12

export default function TimelineDockBasic() {
  const [time, setTime] = useState(3)
  const [playing, setPlaying] = useState(false)
  const [loop, setLoop] = useState(true)
  const [picked, setPicked] = useState('rect')
  const [keys, setKeys] = useState({ rect: [0, 4, 8], ellipse: [2, 10], text: [] })
  const [shown, setShown] = useState({ rect: true, ellipse: true, text: true })
  const last = useRef(null)
  useEffect(() => {
    if (!playing) return
    let raf
    const tick = (now) => {
      const dt = last.current == null ? 0 : (now - last.current) / 1000
      last.current = now
      setTime((t) => (t + dt >= DURATION ? (loop ? (t + dt) % DURATION : DURATION) : t + dt))
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(raf); last.current = null }
  }, [playing, loop])
  const layer = (id, name, icon) => ({ id, name, icon, keyframes: keys[id], visible: shown[id], locked: false, selected: picked === id })
  const setTrack = (id, fn) => setKeys((k) => ({ ...k, [id]: fn(k[id]) }))
  return (
    <div className="h-56 w-full">
      <TimelineDock layers title="Poster" count={3} time={time} duration={DURATION} playing={playing} loop={loop}
        tracks={[layer('rect', 'Rectangle', 'rectangle'), layer('ellipse', 'Ellipse', 'circle'), layer('text', 'Headline', 'type')]}
        onSeek={setTime} onPlay={setPlaying} onLoop={setLoop} onSelect={(t) => setPicked(t.id)}
        onToggleVisible={(t) => setShown((s) => ({ ...s, [t.id]: !s[t.id] }))}
        onAddKeyframe={(t) => setTrack(picked, (k) => [...k, t].sort((a, b) => a - b))}
        onKeyMove={(t, i, at) => setTrack(t.id, (k) => k.map((v, j) => (j === i ? at : v)))}
        onKeyDelete={(t, i) => setTrack(t.id, (k) => k.filter((_, j) => j !== i))} />
    </div>
  )
}
