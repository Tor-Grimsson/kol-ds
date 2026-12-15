import { PlaybackControls, ChessControlsProvider } from '@kolkrabbi/kol-chess'
import * as chessData from '../demo-data/chess.js'

export const stage = 'hug'

export default function PlaybackControlsPreview() {
  return (
    <ChessControlsProvider chessData={chessData}>
      <div className="w-full max-w-[22rem]">
        <PlaybackControls />
      </div>
    </ChessControlsProvider>
  )
}
