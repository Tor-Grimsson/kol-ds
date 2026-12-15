import { ChessBoardFullscreen, ChessControlsProvider, useChessControls } from '@kolkrabbi/kol-chess'
import * as chessData from '../demo-data/chess.js'

export const stage = 'full'

function FullscreenStage() {
  const {
    snapshots,
    moveIndex,
    orientation,
    selectedGame,
    selectedGameId,
    filteredGames,
    setSelectedGameId,
    goToStart,
    goToEnd,
    stepBackward,
    stepForward,
    togglePlayback
  } = useChessControls()

  return (
    <ChessBoardFullscreen
      boardProps={{
        size: 'tablet',
        fen: snapshots[moveIndex]?.fen,
        orientation
      }}
      sidebarProps={{
        selectedGame,
        selectedGameId,
        sampleGames: filteredGames,
        moveIndex,
        onSelectGame: (value) => setSelectedGameId(value || null),
        onGoToStart: goToStart,
        onStepBackward: stepBackward,
        onStepForward: stepForward,
        onGoToEnd: goToEnd,
        onTogglePlayback: togglePlayback
      }}
    />
  )
}

export default function ChessBoardFullscreenPreview() {
  return (
    <ChessControlsProvider chessData={chessData}>
      <FullscreenStage />
    </ChessControlsProvider>
  )
}
