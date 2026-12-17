import { useEffect, useState } from 'react'
import { Button, ButtonGroup } from '@kolkrabbi/kol-component'
import { TimeStrip } from '@kolkrabbi/kol-hardware'
import { createTransport } from '@kolkrabbi/kol-hardware/signal'

const clock = createTransport({ loopIn: 1, loopOut: 5, looping: true })

export default function TimeStripBasic() {
  const [playing, setPlaying] = useState(clock.state.playing)
  useEffect(() => clock.subscribe(() => setPlaying(clock.state.playing)), [])
  return (
    <div className="flex w-full flex-col gap-4">
      <ButtonGroup align="left">
        <Button size="md" iconLeft={playing ? 'pause' : 'play'} onClick={() => clock.toggle()}>{playing ? 'Pause' : 'Play'}</Button>
        <Button size="md" onClick={() => clock.stop()}>Stop</Button>
      </ButtonGroup>
      <div className="relative h-20 w-full overflow-hidden rounded-(--kol-radius-8)">
        <TimeStrip transport={clock} />
      </div>
    </div>
  )
}
