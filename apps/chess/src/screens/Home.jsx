import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CatalogPage } from '@kolkrabbi/kol-shell'
import { Avatar, Badge, Button, ButtonGroup, Table } from '@kolkrabbi/kol-component'
import { getManifest } from '../data/sample-games.js'
import { queueGame } from '../lib/gameHandoff'
import { dateOf, useGames } from '../lib/games.js'
import { toggleStar, usePrefs } from '../lib/prefs.js'
import BrowserTopBar from '../lib/BrowserTopBar.jsx'
import { LESSONS } from '../database/lessons.js'
import { diagnose } from '../insights/diagnose.js'
import { initialsOf } from '../play/opponents.js'
import { useFrame } from './Frame.jsx'
import ChessHomeRail, { PLAYER } from './ChessHomeRail.jsx'
import { boardSvg, finalFen } from './Games.jsx'

const Thumb = ({ fen }) => <img alt="" className="aspect-square w-full rounded-[var(--kol-radius-4)]" src={`data:image/svg+xml;utf8,${encodeURIComponent(boardSvg(fen))}`} />

const MANIFEST = getManifest()
const CONTROLS = ['3+0', '10+0', '5+3', 'Unlimited']
const RESULT_LABEL = { win: 'Win', loss: 'Loss', draw: 'Draw' }
const RATED = ['blitz', 'rapid', 'bullet', 'daily']

const movesOf = (pgn) => (pgn?.match(/\d+\.(?!\.)/g) ?? []).length

const Card = ({ title, action, children, className = '' }) => (
  <section className={`flex flex-col gap-4 rounded-[var(--kol-radius-8)] border border-ui-line bg-surface-secondary p-5 ${className}`}>
    {(title || action) && (
      <header className="flex items-center justify-between gap-3">
        {title && <h2 className="kol-ui-title text-surface-on-primary">{title}</h2>}
        {action}
      </header>
    )}
    {children}
  </section>
)

const Tile = ({ fen, label, verb, onClick }) => (
  <div className="flex min-w-0 flex-col gap-3">
    <Thumb fen={fen ?? 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR'} />
    <p className="kol-ui-row truncate text-fg-80">{label}</p>
    <Button tone="primary" size="md" className="w-full" onClick={onClick}>{verb}</Button>
  </div>
)

export default function Home() {
  const navigate = useNavigate()
  const frame = useFrame()
  const { games } = useGames()
  const { starred } = usePrefs()
  const [control, setControl] = useState(CONTROLS[0])

  const all = useMemo(() => (games ? [...games].sort((a, b) => (b.endTime ?? 0) - (a.endTime ?? 0)) : []), [games])
  const byId = useMemo(() => new Map(all.map((g) => [g.id, g])), [all])
  const latest = all[0]
  const recent = all.slice(0, 6)
  const history = all.slice(0, 5)
  const top = useMemo(() => (games ? diagnose(games).findings[0] : null), [games])
  const ratings = RATED.map((t) => [t, all.find((g) => g.timeClass === t)?.player?.rating]).filter(([, r]) => r)

  const load = (game) => { if (!game) return; queueGame(game); navigate(frame.path('analysis')) }
  const go = (at, state) => navigate(frame.path(at), state ? { state: { ...state, at: Date.now() } } : undefined)

  const columns = [
    { header: 'Players', render: (g) => (
      <div className="flex flex-col">
        <span className="kol-table-name truncate">{`${g.player?.username} (${g.player?.rating})`}</span>
        <span className="truncate text-fg-64">{`${g.opponent?.username} (${g.opponent?.rating})`}</span>
      </div>
    ) },
    { header: 'Result', render: (g) => RESULT_LABEL[g.playerResult] ?? g.playerResult },
    { header: 'Moves', render: (g) => movesOf(g.pgn) },
    { header: 'Date', render: (g) => dateOf(g) },
    { header: '', width: 96, render: (g) => <Button tone="primary" size="sm" onClick={(e) => { e.stopPropagation(); load(g) }}>Review</Button> },
    { header: '', width: 48, render: (g) => <Button iconOnly={starred.includes(g.id) ? 'star-solid' : 'star'} aria-label="Star" onClick={(e) => { e.stopPropagation(); toggleStar(g.id) }} /> },
  ]

  return (
    <div className="h-dvh">
      <CatalogPage browser sidebar={<ChessHomeRail at="" games={games} byId={byId} onLoad={load} />}>
        <BrowserTopBar
          nav={{ back: window.history.state?.idx > 0 ? () => navigate(-1) : undefined, forward: () => navigate(1) }}
          crumbs={['Home']}
          actions={(
            <>
              <Button size="lg" radius="full" iconLeft="plus" onClick={() => go('play', { act: 'new' })} data-create-pill="new">New game</Button>
              <Button size="lg" radius="full" iconLeft="edit" onClick={() => go('analysis', { act: 'paste' })} data-create-pill="paste">Paste game</Button>
            </>
          )}
        />
        <div className="min-h-0 flex-1 overflow-y-auto">
          <div className="mx-auto flex max-w-[var(--kol-content-canvas)] flex-col gap-6 px-8 py-6">
            <header className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Avatar initial={initialsOf(PLAYER)} size="md" />
                <span className="kol-ui-title text-surface-on-primary">{PLAYER}</span>
              </div>
              <span className="kol-ui-meta text-fg-64">{`${MANIFEST.totalGames.toLocaleString('en')} games, ${MANIFEST.monthsTracked} months`}</span>
            </header>

            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
              <div className="flex min-w-0 flex-col gap-6">
                <Card>
                  <div className="grid gap-6 md:grid-cols-[240px_repeat(3,minmax(0,1fr))]">
                    <div className="flex flex-col gap-3">
                      <h2 className="kol-ui-title text-surface-on-primary">Play</h2>
                      <ButtonGroup layout="joined" ariaLabel="Time control" options={CONTROLS.map((id) => ({ value: id, label: id }))} value={control} onChange={setControl} />
                      <Button tone="accent" size="lg" className="w-full" onClick={() => go('play', { act: 'new', control })}>Start game</Button>
                      <Button tone="primary" size="md" className="w-full" onClick={() => go('play')}>Play the bot</Button>
                      <Button tone="primary" size="md" className="w-full" onClick={() => go('play')}>Play an engine</Button>
                    </div>
                    <Tile fen={latest ? finalFen(latest.pgn) : undefined} label={latest ? `vs ${latest.opponent?.username}` : 'Reading the archive…'} verb="Review game" onClick={() => load(latest)} />
                    <Tile label={LESSONS[0]?.title} verb="Next lesson" onClick={() => go('database')} />
                    <Tile label={top?.title ?? 'Reading the archive…'} verb="See insight" onClick={() => go('insights')} />
                  </div>
                </Card>

                <Card title="Your games" action={<Badge size="sm">{all.length.toLocaleString('en')}</Badge>}>
                  <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
                    {recent.map((g) => (
                      <button key={g.id} type="button" className="flex min-w-0 flex-col gap-2 text-left" onClick={() => load(g)}>
                        <Thumb fen={finalFen(g.pgn)} />
                        <span className="kol-ui-row truncate text-surface-on-primary">{g.opponent?.username}</span>
                        <span className="kol-ui-meta text-fg-64">{`${RESULT_LABEL[g.playerResult] ?? g.playerResult}, ${g.timeClass}`}</span>
                      </button>
                    ))}
                  </div>
                  <Button tone="ghost" size="md" iconRight="chevron-down" onClick={() => go('games')}>View more games</Button>
                </Card>

                <Card title="Game history">
                  <Table variant="list" columns={columns} rows={history} onOpen={load} />
                  <Button tone="ghost" size="md" iconRight="chevron-right" onClick={() => go('games')}>View all games</Button>
                </Card>
              </div>

              <Card title="Stats" action={<Button iconOnly="chevron-right" aria-label="Statistics" onClick={() => go('stats')} />} className="self-start">
                <div className="flex flex-col">
                  <div className="flex items-center justify-between py-2">
                    <span className="kol-ui-row text-fg-80">Games</span>
                    <span className="kol-ui-row text-surface-on-primary">{all.length.toLocaleString('en')}</span>
                  </div>
                  {ratings.map(([t, r]) => (
                    <button key={t} type="button" className="flex items-center justify-between border-t border-ui-line py-2 text-left" onClick={() => go('stats')}>
                      <span className="kol-ui-row capitalize text-fg-80">{t}</span>
                      <span className="kol-ui-row text-surface-on-primary">{r}</span>
                    </button>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </div>
      </CatalogPage>
    </div>
  )
}
