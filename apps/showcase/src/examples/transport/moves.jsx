import { useState } from 'react'
import { ToolSplit } from '@kolkrabbi/kol-component'
import { Transport } from '@kolkrabbi/kol-shell'

export const title = 'Your own count'
export const text = 'Text in `time` is shown as you give it, with no unit. Here it is the move of a chess game, with your own tools round it.'

const MOVES = 34

export default function Example() {
  const [playing, setPlaying] = useState(false)
  const [move, setMove] = useState(12)
  const go = (n) => Number.isFinite(n) && setMove(Math.max(0, Math.min(n, MOVES)))
  return (
    <Transport playing={playing} onPlay={setPlaying} time={`${move}/${MOVES}`} timeLabel="Move" onTime={(text) => go(parseInt(text, 10))}
      before={<ToolSplit icon="step-back" label="Step backward" disabled={move === 0} onClick={() => go(move - 1)} />}
      after={<ToolSplit icon="step-forward" label="Step forward" disabled={move === MOVES} onClick={() => go(move + 1)} />}
      end={<ToolSplit icon="refresh" label="Flip board" onClick={() => {}} />} />
  )
}
