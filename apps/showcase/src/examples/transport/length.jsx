import { useState } from 'react'
import { Transport } from '@kolkrabbi/kol-shell'

export const title = 'A fixed length'
export const text = '`showLength` draws the length after the time, to read only, and `onStep` puts a step on each side of the two. When `time` is text, give the length as `lengthLabel`.'

const LENGTH = 5
const STEP = 0.1
const CLOCK = ['00:00:00', '00:04:00', '00:08:00', '00:12:00']

export default function Example() {
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(1.2)
  const [rolling, setRolling] = useState(false)
  const [at, setAt] = useState(1)
  const step = (by) => setTime((t) => Math.max(0, Math.min(Math.round((t + by * STEP) * 100) / 100, LENGTH)))
  return (
    <div className="flex flex-col items-start gap-4">
      <Transport playing={playing} onPlay={setPlaying} time={time} onTime={setTime} length={LENGTH} showLength onStep={step} atStart={time <= 0} atEnd={time >= LENGTH} />
      <Transport playing={rolling} onPlay={setRolling} time={CLOCK[at]} lengthLabel={CLOCK[CLOCK.length - 1]} onStep={(by) => setAt((i) => Math.max(0, Math.min(i + by, CLOCK.length - 1)))} atStart={at === 0} atEnd={at === CLOCK.length - 1} />
    </div>
  )
}
