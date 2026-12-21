import { useEffect, useState } from 'react'
import { Transport } from '@kolkrabbi/kol-shell'

export default function Example() {
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(1.5)
  const [length, setLength] = useState(4)
  const [loop, setLoop] = useState(true)
  const [keyframe, setKeyframe] = useState(false)
  useEffect(() => {
    if (!playing) return undefined
    const tick = setInterval(() => setTime((t) => (t + 0.05 < length ? t + 0.05 : loop ? 0 : length)), 50)
    return () => clearInterval(tick)
  }, [playing, length, loop])
  useEffect(() => { if (playing && !loop && time >= length) setPlaying(false) }, [playing, loop, time, length])
  return (
    <Transport playing={playing} onPlay={(on) => { if (on && time >= length) setTime(0); setPlaying(on) }} time={time} onTime={setTime}
      length={length} onLength={setLength} loop={loop} onLoop={setLoop} keyframe={keyframe} onKeyframe={setKeyframe} />
  )
}
