import { GamePicker, ChessControlsProvider } from '@kolkrabbi/kol-chess'
import * as chessData from '../demo-data/chess.js'

export const stage = 'sm'

export default function GamePickerPreview() {
  return (
    <ChessControlsProvider chessData={chessData}>
      <GamePicker className="w-full" />
    </ChessControlsProvider>
  )
}
