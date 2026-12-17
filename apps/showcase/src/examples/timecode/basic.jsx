import { useEffect, useState } from 'react'
import { Button } from '@kolkrabbi/kol-component'
import { Timecode } from '@kolkrabbi/kol-shell'

const TOTAL = 12 * 60
const at = (s) => `00:${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`

export default function TimecodeBasic() {
  const [seconds, setSeconds] = useState(252)
  const [playing, setPlaying] = useState(false)
  useEffect(() => {
    if (!playing) return
    const id = setInterval(() => setSeconds((s) => (s + 1) % TOTAL), 1000)
    return () => clearInterval(id)
  }, [playing])
  return (
    <div className="flex items-center gap-4">
      <Button size="md" iconOnly={playing ? 'pause' : 'play'} aria-label={playing ? 'Pause' : 'Play'} onClick={() => setPlaying((p) => !p)} />
      <Timecode current={at(seconds)} total={at(TOTAL)} />
    </div>
  )
}
