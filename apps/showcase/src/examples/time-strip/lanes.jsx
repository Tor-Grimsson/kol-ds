import { Button } from '@kolkrabbi/kol-component'
import { TimeStrip } from '@kolkrabbi/kol-hardware'
import { createTransport } from '@kolkrabbi/kol-hardware/signal'

export const title = 'Lanes'
export const text = 'Set `framed={false}` to place it yourself, `span="loop"` to show the loop alone, and lay lanes under it as children. `gutter` lines the lanes up with the ruler.'

const clock = createTransport({ loopIn: 0, loopOut: 2, looping: true })
const LANES = [{ name: 'Scale', keys: [0, 0.5, 1] }, { name: 'Rotate', keys: [0.25, 0.75] }]
const GUTTER = 112

export default function TimeStripLanes() {
  return (
    <div className="flex w-full flex-col gap-4">
      <Button size="md" className="self-start" onClick={() => clock.toggle()}>Play or pause</Button>
      <TimeStrip transport={clock} framed={false} span="loop" gutter={GUTTER}>
        {LANES.map((l) => (
          <div key={l.name} className="flex h-5 items-center">
            <span className="shrink-0 text-(--kol-fg-body)" style={{ width: GUTTER }}>{l.name}</span>
            <div className="relative h-px flex-1 bg-(--kol-fg-12)">
              {l.keys.map((k) => <span key={k} className="absolute size-2 -translate-1/2 rotate-45 bg-(--kol-fg-body)" style={{ left: `${k * 100}%` }} />)}
            </div>
          </div>
        ))}
      </TimeStrip>
    </div>
  )
}
