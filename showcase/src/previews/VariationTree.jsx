import { VariationTree, ChessControlsProvider } from '@kolkrabbi/kol-chess'
import * as chessData from '../demo-data/chess.js'

export const stage = 'md'

export default function VariationTreePreview() {
  return (
    <ChessControlsProvider chessData={chessData}>
      <VariationTree />
    </ChessControlsProvider>
  )
}
