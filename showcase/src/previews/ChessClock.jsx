import { ChessClock } from '@kolkrabbi/kol-chess'

export const stage = 'hug'

export const states = ['active', 'waiting']

export default function ChessClockPreview({ state = 'active' }) {
  return <ChessClock time="4:59" active={state === 'active'} />
}
