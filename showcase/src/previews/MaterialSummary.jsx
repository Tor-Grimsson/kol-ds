import { MaterialSummary, ChessControlsProvider } from '@kolkrabbi/kol-chess'
import * as chessData from '../demo-data/chess.js'

export const stage = 'sm'

export default function MaterialSummaryPreview() {
  return (
    <ChessControlsProvider chessData={chessData}>
      <MaterialSummary className="w-full" />
    </ChessControlsProvider>
  )
}
