import { useState } from 'react'
import { ChessSidebar, ChessControlsProvider, useChessControls, MaterialSummary, ChessEval, ChessReviewSummary } from '@kolkrabbi/kol-chess'
import { TabsRow } from '@kolkrabbi/kol-component'
import * as chessData from '../demo-data/chess.js'

export const stage = 'sm'

function SidebarStage({ variant, size }) {
  const {
    selectedGame,
    selectedGameId,
    filteredGames,
    moveIndex,
    setSelectedGameId,
    goToStart,
    goToEnd,
    stepBackward,
    stepForward,
    togglePlayback
  } = useChessControls()

  return (
    <ChessSidebar
      selectedGame={selectedGame}
      selectedGameId={selectedGameId}
      sampleGames={filteredGames}
      moveIndex={moveIndex}
      onSelectGame={(value) => setSelectedGameId(value || null)}
      onGoToStart={goToStart}
      onStepBackward={stepBackward}
      onStepForward={stepForward}
      onGoToEnd={goToEnd}
      onTogglePlayback={togglePlayback}
      variant={variant}
      size={size}
      className="w-full"
    />
  )
}

export const variants = ['default', 'minimal', 'plain']
export const sizes = ['sm', 'md', 'lg']

export default function ChessSidebarPreview({ variant = 'default', size = 'sm' }) {
  return (
    <ChessControlsProvider chessData={chessData}>
      <SidebarStage variant={variant} size={size} />
    </ChessControlsProvider>
  )
}

export const COLUMN_TABS = [
  { id: 'moves', label: 'Moves', content: <MaterialSummary className="flex-shrink-0" /> },
  { id: 'engine', label: 'Engine', content: <ChessEval score="+0.3" depth={18} percent={54} lines={[{ score: '+0.3', moves: 'e4 e5 Nf3 Nc6' }, { score: '+0.2', moves: 'd4 d5 c4' }]} /> },
  { id: 'review', label: 'Review', content: <ChessReviewSummary accuracy={{ white: 88.4, black: 81.2 }} counts={{ w: { best: 12, good: 6, mistake: 1 }, b: { best: 9, inaccuracy: 3, blunder: 1 } }} /> },
]

export function examples() {
  const [tab, setTab] = useState('moves')
  return (
    <ChessControlsProvider chessData={chessData}>
      <div className="flex h-[640px] w-full flex-col gap-2">
        <TabsRow tabs={COLUMN_TABS} value={tab} onChange={setTab} />
        <ChessSidebar tabs={COLUMN_TABS} tab={tab} />
      </div>
    </ChessControlsProvider>
  )
}
