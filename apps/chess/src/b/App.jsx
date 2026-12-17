import { useState } from 'react'
import { ChessBoardWithSidebar, GameArchiveTable, GamePaste, MaterialSummary, NotationPanel, useChessControls } from '@kolkrabbi/kol-chess'
import * as chessData from '../data/sample-games.js'
import { Button, FullscreenOverlay, SectionText, TabsRow } from '@kolkrabbi/kol-component'
import { EngineProvider } from '../engine/EngineContext'
import { EngineTab } from '../engine/AnalysisPanel'
import GameReview from '../engine/ReviewPanel'
import { takeQueuedGame } from '../lib/gameHandoff'

const RAIL_TABS = [
  { id: 'controls', label: 'Controls' },
  { id: 'engine', label: 'Engine' },
  { id: 'review', label: 'Review' },
]

const ControlsPane = () => {
  const { notationPairs, moveIndex, selectPly, sidelines, activeSideline, goToSidelineMove, isLoading } = useChessControls()
  return (
    <>
      <MaterialSummary className="flex-shrink-0" />
      <div className="flex min-h-0 flex-1 flex-col gap-2">
        <div className="flex flex-shrink-0 items-center border-t border-oq-08 pt-4">
          <span className="kol-helper-12 text-fg-80">NOTATION</span>
        </div>
        <div className="min-h-0 flex-1 overflow-auto rounded bg-oq-04 p-3">
          <NotationPanel
            notationPairs={notationPairs}
            activePly={moveIndex}
            onSelectPly={selectPly}
            isLoading={isLoading}
            sidelines={sidelines}
            activeSideline={activeSideline}
            onSelectSidelineMove={goToSidelineMove}
          />
        </div>
      </div>
    </>
  )
}

function App() {
  const [loadedGame, setLoadedGame] = useState(takeQueuedGame)
  const [archiveOpen, setArchiveOpen] = useState(false)
  const [columnTab, setColumnTab] = useState('controls')

  const tabs = [
    { ...RAIL_TABS[0], content: <ControlsPane /> },
    { ...RAIL_TABS[1], content: <EngineProvider><EngineTab active={columnTab === 'engine'} /></EngineProvider> },
    { ...RAIL_TABS[2], content: <GameReview active={columnTab === 'review'} /> },
  ]

  return (
    <div className="kol-page relative [--chess-stage-reserve:250px]">
      <SectionText variant="page" headlineClass="kol-sans-heading-05" headline="Game Analysis">
        <div className="mt-4 flex items-center justify-between gap-2 self-stretch border-b border-fg-12">
          <TabsRow tabs={RAIL_TABS} value={columnTab} onChange={setColumnTab} />
          <Button variant="ghost" size="xs" iconLeft="view-list" onClick={() => setArchiveOpen(true)}>
            Games
          </Button>
        </div>
      </SectionText>
      <ChessBoardWithSidebar externalGame={loadedGame} chessData={chessData} tabs={tabs} tab={columnTab} />

      <FullscreenOverlay open={archiveOpen} onClose={() => setArchiveOpen(false)} closeButton={false}>
        <div className="max-h-[88dvh] w-[min(1100px,calc(100vw-48px))] overflow-y-auto rounded bg-surface-primary p-4 md:p-6">
          <div className="-mr-2 -mt-1 mb-2 flex items-center justify-end gap-2">
            <GamePaste chessData={chessData}
              onLoad={(game) => {
                setLoadedGame(game)
                setArchiveOpen(false)
              }}
            />
            <Button variant="ghost" size="xs" iconLeft="x" onClick={() => setArchiveOpen(false)}>
              Close
            </Button>
          </div>
          <GameArchiveTable
            chessData={chessData}
            onGameLoad={(game) => {
              setLoadedGame(game)
              setArchiveOpen(false)
            }}
          />
        </div>
      </FullscreenOverlay>
    </div>
  )
}

export default App
