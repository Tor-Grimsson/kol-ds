import { ChessAnalysisLayout, useChessControls } from '@kolkrabbi/kol-chess'
import * as chessData from '../demo-data/chess.js'

export const meta = {
  title: 'Chess apparatus',
  description: 'The full chess analysis apparatus',
  category: 'game',
  featured: true,
  type: 'reference',
  status: 'active',
  updated: '2026-07-30',
  tags: ['domain/chess', 'pattern/blocks'],
}
export const stage = 'full'

function PanelStrip() {
  const { moveIndex, notationPairs, selectedGame } = useChessControls()
  const white = selectedGame?.player?.username ?? 'White'
  const black = selectedGame?.opponent?.username ?? 'Black'
  return (
    <div className="flex items-center justify-between gap-4 rounded border border-fg-12 bg-fg-02 px-3 py-2">
      <span className="kol-helper-12 text-meta">PANEL · {white} — {black}</span>
      <span className="kol-mono-12 text-emphasis">move {moveIndex}/{notationPairs?.length ?? 0}</span>
    </div>
  )
}

export default function ChessApparatusSet() {
  return (
    <div className="min-h-screen bg-surface-primary">
      <div className="px-4 md:px-6">
        <ChessAnalysisLayout chessData={chessData} panel={<PanelStrip />} />
      </div>
    </div>
  )
}
