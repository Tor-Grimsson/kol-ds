import { GameArchiveTable } from '@kolkrabbi/kol-chess'
import * as chessData from '../demo-data/chess.js'

export const stage = 'md'

export default function GameArchiveTablePreview() {
  return <GameArchiveTable chessData={chessData} onGameLoad={() => {}} />
}
