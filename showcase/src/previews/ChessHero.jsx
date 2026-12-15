import { ChessHero } from '@kolkrabbi/kol-chess'
import * as chessData from '../demo-data/chess.js'

export const stage = 'full'

export default function ChessHeroPreview() {
  return <ChessHero chessData={chessData} />
}
