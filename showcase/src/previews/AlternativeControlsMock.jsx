import { AlternativeControlsMock, ChessControlsProvider } from '@kolkrabbi/kol-chess'
import * as chessData from '../demo-data/chess.js'

export const stage = 'md'

export default function AlternativeControlsMockPreview() {
  return (
    <ChessControlsProvider chessData={chessData}>
      <div className="h-[36rem] w-full overflow-y-auto rounded-[var(--kol-radius-sm)] border border-fg-12">
        <AlternativeControlsMock />
      </div>
    </ChessControlsProvider>
  )
}
