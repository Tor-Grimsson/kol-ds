import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ChessBoard, NotationPanel } from '@kolkrabbi/kol-chess'
import { Badge, Dropdown, EditorShell, LabeledControl, LabeledControlSection, LeftRail, RailAct, RailResize, Slider, ToggleSwitch, TreeRow } from '@kolkrabbi/kol-component'
import { EditorRightRail, RailTop, RightRailTop, ToolRail } from '@kolkrabbi/kol-shell'
import { ANY, BANDS, ENGINE_ELOS, OPP_BANDS, TIME_CLASSES, YEARS, usePlay } from '../play/PlayPage.jsx'
import NewGameDialog from '../play/NewGameDialog.jsx'
import { OPPONENTS } from '../play/opponents.js'
import { INITIAL_FEN } from '../lib/rules.js'
import { usePrefs } from '../lib/prefs.js'
import AccountChip from './AccountChip.jsx'

export const engineSection = (engineElo, setEngineElo) => (
  <LabeledControlSection variant="editor" label="Engine strength">
    <LabeledControl label="ENGINE STRENGTH, OUT OF BOOK">
      <Dropdown fused={false} size="xs" value={String(engineElo)} options={ENGINE_ELOS.map((e) => ({ value: String(e), label: `${e} Elo` }))} onChange={(v) => setEngineElo(Number(v))} />
    </LabeledControl>
  </LabeledControlSection>
)

export const eraRows = ({ year, setYear, band, setBand }) => (
  <>
    <LabeledControl label="ERA">
      <Dropdown fused={false} size="xs" value={year} options={[ANY, ...YEARS].map((v) => ({ value: v, label: v === ANY ? 'All years' : v }))} onChange={setYear} />
    </LabeledControl>
    <LabeledControl label="RATING BAND">
      <Dropdown fused={false} size="xs" value={String(band)} options={[ANY, ...BANDS].map((v) => ({ value: String(v), label: v === ANY ? 'Whole career' : String(v) }))} onChange={setBand} />
    </LabeledControl>
  </>
)

function HowItPicks({ p }) {
  const { book, bookHere, lastSource, oppBand, timeClass } = p
  return (
    <div className="flex flex-col gap-3">
      {lastSource && (
        <p className="kol-ui-help text-fg-64">
          Last reply <strong>{lastSource.san}</strong>{' '}
          {lastSource.kind === 'book'
            ? `— played ${lastSource.n}× from this position, ${lastSource.scorePct.toFixed(0)}% score${lastSource.thinkMs ? `, thought for ${(lastSource.thinkMs / 1000).toFixed(1)}s` : ''}`
            : lastSource.kind === 'model'
              ? `— the model at ${lastSource.elo}${lastSource.share ? `, ${(lastSource.share * 100).toFixed(0)}% of its weight` : ''}`
              : `— engine, ${lastSource.elo} Elo`}
        </p>
      )}
      {bookHere.length > 0 ? (
        <div className="flex flex-col gap-1">
          <span className="kol-ui-label text-fg-64">WHAT THEY PLAY HERE</span>
          {(oppBand !== ANY || timeClass !== ANY) && (
            <p className="kol-ui-help text-fg-48">Counts and scores are whole-history; the filters change which move gets picked, not what it scored inside the slice.</p>
          )}
          {bookHere.slice(0, 6).map((c) => (
            <div key={c.san} className="flex items-baseline justify-between gap-3">
              <span className="kol-ui-value">{c.san}</span>
              <span className="kol-ui-value text-fg-48">{c.n}×, {c.scorePct.toFixed(0)}%</span>
            </div>
          ))}
        </div>
      ) : (
        book && <p className="kol-ui-help text-fg-48">Out of book — the engine is playing from here.</p>
      )}
    </div>
  )
}

export default function Play() {
  const p = usePlay()
  const prefs = usePrefs()
  const { state } = useLocation()
  const [flip, setFlip] = useState(false)
  const { game, opponent, control, inGame, bookError, setDialogOpen, pickOpponent, PlayerBar, theirKey, myKey, fen, myColour, myTurn, over, dests, onMove, pairs, moves, dialogOpen, settings, startGame, status, book, bookHere, started, resign, takeback } = p

  useEffect(() => {
    if (state?.act === 'new') setDialogOpen(true)
  }, [state?.at]) // eslint-disable-line react-hooks/exhaustive-deps

  const orientation = flip ? (myColour === 'white' ? 'black' : 'white') : myColour

  const left = (
    <RailResize token="kol-kolbox-rail-left" side="left">
      <LeftRail variant="editor"
        file={<span className="truncate">{inGame ? opponent.label : 'Play'}</span>}
        place={inGame ? (control.base !== null ? control.id : 'Unlimited') : 'Pick an opponent'}
        sections={[
          ...(inGame ? [{ id: 'moves', label: 'Moves', children: <div className="px-2" data-b-region="moves"><NotationPanel notationPairs={pairs} activePly={moves.length} /></div> }] : []),
          { id: 'opponents', label: 'Opponents', end: <RailAct icon="plus" label="New game" onClick={() => setDialogOpen(true)} />, children: (
            <div className="flex flex-col gap-1 px-2">
              {OPPONENTS.map((o) => <TreeRow list key={o.key} label={o.label} active={o.key === settings.opponentKey} onClick={() => pickOpponent(o.key)} />)}
              <p className="kol-ui-help mt-2 line-clamp-2 text-fg-48">
                Every opponent is a position book built from real games, not a language model.{' '}
                <Link to="../bot" relative="path" className="underline underline-offset-2">How the bot works</Link>
              </p>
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
          preview="New game"
          onPreview={() => setDialogOpen(true)}
          onExport={() => navigator.clipboard?.writeText(game.pgn())}
        />
      )}>
        <EditorRightRail variant="editor">
          {inGame && (
            <LabeledControlSection variant="editor" label="Clock">
              <div className="flex flex-col gap-3" data-b-region="clocks">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant={over ? 'warning' : 'secondary'} size="sm">{status}</Badge>
                  {book && <Badge variant={bookHere.length ? 'success' : 'outline'} size="sm">{bookHere.length ? `In book, ${bookHere.length}` : 'Out of book'}</Badge>}
                </div>
                <PlayerBar side={theirKey} label={opponent.label} />
                <PlayerBar side={myKey} label="You" />
                {bookError && <p className="kol-ui-help text-fg-64">{bookError}</p>}
              </div>
            </LabeledControlSection>
          )}
          <LabeledControlSection variant="editor" label="Opponent">
            {opponent.key === 'me' && (
              <>
                {eraRows(p)}
                <LabeledControl label="AGAINST OPPONENTS RATED">
                  <Dropdown fused={false} size="xs" value={String(p.oppBand)} options={[ANY, ...OPP_BANDS].map((v) => ({ value: String(v), label: v === ANY ? 'Anyone' : `${v} ± 50` }))} onChange={p.setOppBand} />
                </LabeledControl>
                <LabeledControl label="TIME CLASS">
                  <Dropdown fused={false} size="xs" value={p.timeClass} options={[ANY, ...TIME_CLASSES].map((v) => ({ value: v, label: v === ANY ? 'Any' : v }))} onChange={p.setTimeClass} />
                </LabeledControl>
              </>
            )}
            <LabeledControl label={`SHARPNESS, ${p.sharpness}`}>
              <Slider min={0} max={4} step={1} value={p.sharpness} onChange={p.setSharpness} readout="none" />
            </LabeledControl>
          </LabeledControlSection>
          {engineSection(prefs.engineElo, p.setEngineElo)}
          <LabeledControlSection variant="editor" label="SHOW HOW IT PICKS" end={<ToggleSwitch size="sm" checked={p.extras} onChange={p.setExtras} aria-label="Show opponent internals" />}>
            {p.extras && <HowItPicks p={p} />}
          </LabeledControlSection>
        </EditorRightRail>
      </RailTop.Provider>
    </RailResize>
  )

  return (
    <EditorShell docked
      left={left}
      right={right}
      toolbar={(
        <ToolRail variant="dock"
          tools={[
            { id: 'resign', icon: 'flag', label: 'Resign', disabled: over || !started, onClick: resign },
            { id: 'takeback', icon: 'step-back', label: 'Takeback', disabled: !started || over, onClick: takeback },
            { id: 'flip', icon: 'refresh', label: 'Flip board', onClick: () => setFlip((f) => !f) },
            { id: 'new', icon: 'plus', label: 'New game', onClick: () => setDialogOpen(true) },
          ]}
        />
      )}
    >
      <div className="flex h-full items-center justify-center p-16 pb-24" data-b-region="board">
        <div className="w-[min(100%,calc(100dvh-10rem))]">
          <ChessBoard fen={inGame ? fen : INITIAL_FEN} size="fluid" orientation={orientation} pieceSet={prefs.pieceSet} boardTheme={prefs.boardTheme}
            interactive={inGame && myTurn && !over} dests={inGame ? dests : null} onMove={onMove} />
        </div>
      </div>
      <NewGameDialog open={dialogOpen} initial={settings} onStart={startGame} onClose={() => setDialogOpen(false)} />
    </EditorShell>
  )
}
