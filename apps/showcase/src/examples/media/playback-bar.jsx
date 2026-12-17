import { useState } from 'react'
import { PlaybackBar } from '@kolkrabbi/kol-component'

export const title = 'PlaybackBar'
export const text = 'The bar alone. It holds no media: you pass the time and answer its presses.'

export default function MediaPlaybackBar() {
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(42)
  const [rate, setRate] = useState(1)
  return (
    <div className="w-full max-w-lg">
      <PlaybackBar docked playing={playing} time={time} duration={180} rate={rate}
        onToggle={() => setPlaying(!playing)} onSeek={(s) => setTime(Math.min(180, Math.max(0, s)))} onRate={setRate} />
    </div>
  )
}
