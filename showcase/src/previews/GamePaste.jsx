import { GamePaste } from '@kolkrabbi/kol-chess'
import * as chessData from '../demo-data/chess.js'

export const stage = 'sm'

export default function GamePastePreview() {
  return <GamePaste chessData={chessData} onLoad={() => {}} />
}
