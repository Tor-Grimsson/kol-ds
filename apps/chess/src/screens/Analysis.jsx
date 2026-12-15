import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { ChessBoard, ChessControlsProvider, GameArchiveTable, GamePaste, GamePicker, MaterialSummary, NotationPanel, PiecePalette, PlaybackControls, SetupPanel, useChessControls, useChessKeyboardShortcuts } from '@kolkrabbi/kol-chess'
import { Button, ButtonSplit, EditorShell, FullscreenOverlay, Input, LabeledControlSection, LeftRail, Menu, RailPill, RailResize, TabsRow, ToolRailSlot, TreeRow } from '@kolkrabbi/kol-component'
import { AppFloatNav, EditorRightRail, RailTop, RightRailTop } from '@kolkrabbi/kol-shell'
import AccountChip from './AccountChip.jsx'
import * as chessData from '../data/sample-games.js'
import { EngineProvider } from '../engine/EngineContext'
import { EngineTab, OpeningStrip } from '../engine/AnalysisPanel'
import GameReview from '../engine/ReviewPanel'
import OpeningAutopsy from '../insights/OpeningAutopsy'
import { takeQueuedGame } from '../lib/gameHandoff'
import { titleOf } from '../lib/games.js'
import { setPref, usePrefs } from '../lib/prefs.js'
import { useScreenMenus } from './Frame.jsx'

const TABS = [{ value: 'controls', label: 'Controls' }, { value: 'engine', label: 'Engine' }, { value: 'review', label: 'Review' }]
const GAMES = chessData.getSampleGames()

function Screen({ onGame }) {
  const c = useChessControls()
  const prefs = usePrefs()
  const { state } = useLocation()
  const [archive, setArchive] = useState(false)
  const [paste, setPaste] = useState(false)
  const [collapsed, setCollapsed] = useState(false)
  const [fileOpen, setFileOpen] = useState(false)
  const [tab, setTab] = useState('controls')
  const [find, setFind] = useState('')
  const fileRef = useRef(null)
  useChessKeyboardShortcuts()

  useEffect(() => { c.setPieceSet(prefs.pieceSet) }, [prefs.pieceSet]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { c.setBoardTheme(prefs.boardTheme) }, [prefs.boardTheme]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (c.pieceSet !== prefs.pieceSet) setPref('pieceSet', c.pieceSet) }, [c.pieceSet]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (c.boardTheme !== prefs.boardTheme) setPref('boardTheme', c.boardTheme) }, [c.boardTheme]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (state?.act === 'flip') c.toggleOrientation()
    if (state?.act === 'paste') setPaste(true)
  }, [state?.at]) // eslint-disable-line react-hooks/exhaustive-deps

  const load = (game) => { onGame(game); setArchive(false) }
  const name = titleOf(c.selectedGame)
  const copyPgn = () => navigator.clipboard?.writeText(c.getPgnWithVariations())
  const fileRows = [
    { label: 'Open game', icon: 'folder', run: () => setArchive(true) },
    { label: 'Paste game', icon: 'edit', run: () => setPaste(true) },
    { label: 'Copy PGN', icon: 'copy', run: copyPgn },
    { label: 'Flip board', icon: 'refresh', shortcut: 'F', run: c.toggleOrientation },
  ]
  useScreenMenus([
    { label: 'File', submenu: [fileRows] },
    { label: 'View', submenu: [[{ label: 'Flip board', icon: 'refresh', shortcut: 'F', run: c.toggleOrientation }, { label: 'Minimize UI', icon: 'panel-left', run: () => setCollapsed((v) => !v) }]] },
  ])

  const q = find.trim().toLowerCase()
  const games = GAMES.filter((g) => g.id !== c.selectedGame?.id && (!q || titleOf(g).toLowerCase().includes(q) || g.month?.includes(q))).slice(0, 100)
  const sans = c.notationPairs.flatMap((p) => [p.white?.san, p.black?.san]).filter(Boolean)

  const left = (
    <RailResize token="kol-kolbox-rail-left" side="left">
      <LeftRail variant="editor"
        collapsed={collapsed}
        onCollapse={() => setCollapsed(true)}
        file={(
          <span ref={fileRef} className="-my-px -ml-1.5 flex min-w-0 max-w-[calc(100%+0.375rem)]">
            <ButtonSplit variant="joined" tone="ghost" menuLabel="File menu" aria-expanded={fileOpen}
              onClick={() => setFileOpen((o) => !o)} onMenu={() => setFileOpen((o) => !o)}
              className="min-w-0 shrink! [&>button]:px-[5px]! [&>button:first-child]:min-w-0 [&>button:first-child]:overflow-hidden">
              <span className="truncate">{name}</span>
            </ButtonSplit>
          </span>
        )}
        place={c.selectedGame?.month}
        sections={[
          { id: 'games', label: 'Games', children: (
            <div className="flex flex-col gap-1 px-2">
              <Input size="sm" iconLeft="search" type="search" placeholder="Search" aria-label="Search games" value={find} onChange={(e) => setFind(e.target.value)} preset="rail" />
              {games.map((g) => <TreeRow list key={g.id} label={titleOf(g)} onClick={() => load(g)} />)}
            </div>
          ) },
        ]}
      />
    </RailResize>
  )

  const right = (
    <RailResize token="kol-kolbox-rail-right" side="right">
      <RailTop.Provider value={(
        <RightRailTop
          account={<AccountChip />}
          preview="Play moves"
          onPreview={c.togglePlayback}
          onExport={copyPgn}
          row={<TabsRow variant="track" size="md" tabs={TABS} value={tab} onChange={setTab} />}
        />
      )}>
        <EditorRightRail variant="editor">
          {tab === 'controls' && (
            <div className="flex flex-col gap-4 px-4 py-3 select-none">
              <SetupPanel />
              {c.isEditMode && <PiecePalette />}
              <GamePicker />
              <MaterialSummary />
              <div className="rounded bg-oq-04 p-3">
                <NotationPanel
                  notationPairs={c.notationPairs}
                  activePly={c.moveIndex}
                  onSelectPly={c.selectPly}
                  isLoading={c.isLoading}
                  sidelines={c.sidelines}
                  activeSideline={c.activeSideline}
                  onSelectSidelineMove={c.goToSidelineMove}
                />
              </div>
              <PlaybackControls />
            </div>
          )}
          {tab === 'engine' && (
            <>
              <LabeledControlSection variant="editor" label="Engine" collapsible>
                <div data-b-region="eval"><EngineTab active opening={false} /></div>
              </LabeledControlSection>
              <LabeledControlSection variant="editor" label="Opening" collapsible>
                <OpeningStrip />
              </LabeledControlSection>
              <OpeningAutopsy rail sans={sans} />
            </>
          )}
          {tab === 'review' && (
            <LabeledControlSection variant="editor" label="Review" collapsible>
              <GameReview active compact />
            </LabeledControlSection>
          )}
        </EditorRightRail>
      </RailTop.Provider>
    </RailResize>
  )

  return (
    <EditorShell docked
      left={left}
      right={right}
      toolbar={(
        <div data-b-region="playback" className="select-none">
          <AppFloatNav variant="toolbar"
            playing={c.isPlaying}
            time={`${Math.ceil(c.moveIndex / 2)}/${c.notationPairs.length}`}
            rewindLabel="Jump to start"
            onPlay={(on) => on !== c.isPlaying && c.togglePlayback()}
            onRewind={c.goToStart}
            onStop={() => { if (c.isPlaying) c.togglePlayback(); c.goToStart() }}
            more={(
              <>
                <ToolRailSlot icon="skip-back" label="Step backward" kbd="←" onClick={c.stepBackward} />
                <ToolRailSlot icon="skip-forward" label="Step forward" kbd="→" onClick={c.stepForward} />
                <ToolRailSlot icon="skip-end" label="Jump to end" kbd="End" onClick={c.goToEnd} />
                <span className="kol-tool-rail-rule h-6 w-px shrink-0" />
                <ToolRailSlot icon="refresh" label="Flip board" kbd="F" onClick={c.toggleOrientation} />
                <ToolRailSlot icon="edit" label="Setup position" active={c.isEditMode} onClick={c.toggleEditMode} />
              </>
            )}
          />
        </div>
      )}
    >
      {collapsed && <RailPill name={name} onExpand={() => setCollapsed(false)} />}
      <GamePaste chessData={chessData} onLoad={onGame} open={paste} onOpenChange={setPaste} trigger={false} anchor={fileRef} />
      <Menu aria-label="File menu" anchor={fileRef} open={fileOpen} onClose={() => setFileOpen(false)} onSelect={(r) => { setFileOpen(false); r.run?.() }} groups={[fileRows]} />
      <div className="flex h-full select-none items-center justify-center p-16 pb-24" data-b-region="board">
        <div className="w-[min(100%,calc(100dvh-10rem))]">
          <ChessBoard
            fen={c.activeFen}
            size="fluid"
            orientation={c.orientation}
            lastMove={c.lastMove}
            pieceSet={c.pieceSet}
            boardTheme={c.boardTheme}
            interactive={!c.isEditMode}
            onMove={c.playMove}
            onSquareClick={c.isEditMode ? c.placePiece : null}
          />
        </div>
      </div>
      <FullscreenOverlay open={archive} onClose={() => setArchive(false)} closeButton={false}>
        <div className="max-h-[88dvh] w-[min(1100px,calc(100vw-48px))] overflow-y-auto rounded bg-surface-primary p-4 md:p-6">
          <div className="-mr-2 -mt-1 mb-2 flex items-center justify-end gap-2">
            <Button tone="ghost" size="sm" iconLeft="x" onClick={() => setArchive(false)}>
              Close
            </Button>
          </div>
          <GameArchiveTable chessData={chessData} onGameLoad={load} />
        </div>
      </FullscreenOverlay>
    </EditorShell>
  )
}

export default function Analysis() {
  const [game, setGame] = useState(takeQueuedGame)
  const { key } = useLocation()
  useEffect(() => {
    const queued = takeQueuedGame()
    if (queued) setGame(queued)
  }, [key])
  return (
    <ChessControlsProvider externalGame={game} chessData={chessData}>
      <EngineProvider>
        <Screen onGame={setGame} />
      </EngineProvider>
    </ChessControlsProvider>
  )
}
