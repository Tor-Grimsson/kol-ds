import { SetupPanel, ChessControlsProvider } from '@kolkrabbi/kol-chess'
import * as chessData from '../demo-data/chess.js'

export const stage = 'sm'

export default function SetupPanelPreview() {
  return (
    <ChessControlsProvider chessData={chessData}>
      <SetupPanel className="w-full" />
    </ChessControlsProvider>
  )
}
