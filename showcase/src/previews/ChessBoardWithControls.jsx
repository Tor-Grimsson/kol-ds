import { ChessBoardWithControls } from '@kolkrabbi/kol-chess'
import * as chessData from '../demo-data/chess.js'

export const stage = 'lg'

export default function ChessBoardWithControlsPreview() {
  return <ChessBoardWithControls chessData={chessData} />
}
