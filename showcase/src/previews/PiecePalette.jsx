import { PiecePalette, ChessControlsProvider } from '@kolkrabbi/kol-chess'
import * as chessData from '../demo-data/chess.js'

export const stage = 'sm'

export default function PiecePalettePreview() {
  return (
    <ChessControlsProvider chessData={chessData}>
      <PiecePalette className="w-full" />
    </ChessControlsProvider>
  )
}
