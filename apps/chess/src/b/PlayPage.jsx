import { Badge, Button, ControlSlider, MenuDropdown, LabeledControl, SectionText, Switch } from '@kolkrabbi/kol-component'
import { ChessBoard, NotationPanel } from '@kolkrabbi/kol-chess'
import { ANY, BANDS, ENGINE_ELOS, OPP_BANDS, TIME_CLASSES, YEARS, usePlay } from '../play/PlayPage.jsx'
import NewGameDialog from '../play/NewGameDialog.jsx'
import PlayLobby from './PlayLobby.jsx'

export const PlayStatus = ({ p }) => {
  const { book, bookHere, over, status, setDialogOpen, started, resign, takeback } = p
  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant={over ? 'warning' : 'secondary'} size="sm">
          {status}
        </Badge>
        {book && (
          <Badge variant={bookHere.length ? 'success' : 'outline'} size="sm">
            {bookHere.length ? `In book, ${bookHere.length}` : 'Out of book'}
          </Badge>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        <Button variant="primary" size="xs" onClick={() => setDialogOpen(true)}>
          New game
        </Button>
        <Button variant="ghost" size="xs" disabled={over || !started} onClick={resign}>
          Resign
        </Button>
        <Button variant="ghost" size="xs" disabled={!started || over} onClick={takeback}>
          Takeback
        </Button>
      </div>

    </>
  )
}

export const PlayExtras = ({ p }) => {
  const { opponent, book, bookHere, extras, setExtras, lastSource, year, setYear, band, setBand, engineElo, setEngineElo, oppBand, setOppBand, timeClass, setTimeClass, sharpness, setSharpness } = p
  return (
    <>
      <div className="flex items-center justify-between gap-3 border-t border-oq-08 pt-3">
        <span className="kol-helper-12 text-fg-64">SHOW HOW IT PICKS</span>
        <Switch
          size="sm"
          checked={extras}
          onChange={setExtras}
          aria-label="Show opponent internals"
        />
      </div>

      {extras && (
        <div className="flex flex-col gap-4">
          {lastSource && (
            <p className="kol-mono-12 text-fg-64">
              Last reply <strong>{lastSource.san}</strong>{' '}
              {lastSource.kind === 'book'
                ? `— played ${lastSource.n}× from this position, ${lastSource.scorePct.toFixed(0)}% score${
                    lastSource.thinkMs ? `, thought for ${(lastSource.thinkMs / 1000).toFixed(1)}s` : ''
                  }`
                : lastSource.kind === 'model'
                  ? `— the model at ${lastSource.elo}${
                      lastSource.share ? `, ${(lastSource.share * 100).toFixed(0)}% of its weight` : ''
                    }`
                  : `— engine, ${lastSource.elo} Elo`}
            </p>
          )}

          {opponent.key === 'me' ? (
            <>
              <LabeledControl label="ERA" labelClass="kol-helper-12 text-fg-64">
                <MenuDropdown
                  value={year}
                  options={[ANY, ...YEARS].map((v) => ({
                    value: v,
                    label: v === ANY ? 'All years' : v
                  }))}
                  onChange={setYear}
                />
              </LabeledControl>
              <LabeledControl label="RATING BAND" labelClass="kol-helper-12 text-fg-64">
                <MenuDropdown
                  value={String(band)}
                  options={[ANY, ...BANDS].map((v) => ({
                    value: String(v),
                    label: v === ANY ? 'Whole career' : String(v)
                  }))}
                  onChange={setBand}
                />
              </LabeledControl>
            </>
          ) : (
            <LabeledControl label="ENGINE STRENGTH, OUT OF BOOK" labelClass="kol-helper-12 text-fg-64">
              <MenuDropdown
                value={String(engineElo)}
                options={ENGINE_ELOS.map((e) => ({ value: String(e), label: `${e} Elo` }))}
                onChange={(v) => setEngineElo(Number(v))}
              />
            </LabeledControl>
          )}

          {opponent.key === 'me' && (
            <>
              <LabeledControl label="AGAINST OPPONENTS RATED" labelClass="kol-helper-12 text-fg-64">
                <MenuDropdown
                  value={String(oppBand)}
                  options={[ANY, ...OPP_BANDS].map((v) => ({
                    value: String(v),
                    label: v === ANY ? 'Anyone' : `${v} ± 50`
                  }))}
                  onChange={setOppBand}
                />
              </LabeledControl>
              <LabeledControl label="TIME CLASS" labelClass="kol-helper-12 text-fg-64">
                <MenuDropdown
                  value={timeClass}
                  options={[ANY, ...TIME_CLASSES].map((v) => ({
                    value: v,
                    label: v === ANY ? 'Any' : v
                  }))}
                  onChange={setTimeClass}
                />
              </LabeledControl>
            </>
          )}

          <LabeledControl label={`SHARPNESS, ${sharpness}`} labelClass="kol-helper-12 text-fg-64">
            <ControlSlider min={0} max={4} step={1} value={sharpness} onChange={setSharpness} />
          </LabeledControl>

          {bookHere.length > 0 ? (
            <div className="flex flex-col gap-1">
              <span className="kol-helper-12 text-fg-64">WHAT THEY PLAY HERE</span>
              {(oppBand !== ANY || timeClass !== ANY) && (
                <p className="kol-mono-12 text-fg-48">
                  Counts and scores are whole-history; the filters change which move gets
                  picked, not what it scored inside the slice.
                </p>
              )}
              {bookHere.slice(0, 6).map((c) => (
                <div key={c.san} className="flex items-baseline justify-between gap-3">
                  <span className="kol-mono-12">{c.san}</span>
                  <span className="kol-mono-12 text-fg-48">
                    {c.n}×, {c.scorePct.toFixed(0)}%
                  </span>
                </div>
              ))}
            </div>
          ) : (
            book && (
              <p className="kol-mono-12 text-fg-48">
                Out of book — the engine is playing from here.
              </p>
            )
          )}
        </div>
      )}
    </>
  )
}

const PlayPage = () => {
  const p = usePlay()
  const { opponent, control, inGame, bookError, dialogOpen, setDialogOpen, pickOpponent, PlayerBar, theirKey, myKey, fen, myColour, myTurn, over, dests, onMove, pairs, moves, settings, startGame } = p

  return (
    <div className="kol-page">
      <SectionText
        variant="page" headlineClass="kol-sans-heading-05"
        headline="Play"
        meta={
          inGame ? (
            <span className="kol-mono-14 text-fg-64">
              {opponent.label}
              {control.base !== null ? `, ${control.id}` : ''}
            </span>
          ) : null
        }
      />

      {bookError && <p className="kol-mono-12 text-fg-64">{bookError}</p>}

      {!inGame && <PlayLobby onNewGame={() => setDialogOpen(true)} onPickOpponent={pickOpponent} />}

      {inGame && (
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
        <div className="flex w-full min-w-0 flex-col gap-2 lg:max-w-[calc(100dvh-220px)]">
          <PlayerBar side={theirKey} label={opponent.label} />

          <ChessBoard
            fen={fen}
            size="fluid"
            orientation={myColour}
            interactive={myTurn && !over}
            dests={dests}
            onMove={onMove}
          />

          <PlayerBar side={myKey} label="You" />
        </div>

        <aside className="flex w-full min-w-0 flex-col gap-4 lg:max-w-[360px]">
          <PlayStatus p={p} />
          {pairs.length > 0 && (
            <div className="max-h-[38vh] overflow-y-auto border-t border-oq-08 pt-3">
              <NotationPanel notationPairs={pairs} activePly={moves.length} />
            </div>
          )}

          <PlayExtras p={p} />
        </aside>
      </div>
      )}

      <NewGameDialog
        open={dialogOpen}
        initial={settings}
        onStart={startGame}
        onClose={() => setDialogOpen(false)}
      />
    </div>
  )
}

export default PlayPage
