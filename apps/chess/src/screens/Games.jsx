import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CatalogPage, CatalogSearch } from '@kolkrabbi/kol-shell'
import { Button, ContentCard, RailFile } from '@kolkrabbi/kol-component'
import { queueGame } from '../lib/gameHandoff'
import { Chess } from '../lib/rules.js'
import { dateOf, openingOf, titleOf, useGames } from '../lib/games.js'
import { toggleStar, usePrefs } from '../lib/prefs.js'
import { RESULT_LABEL, useChessSearch } from '../lib/search.js'
import BrowserTopBar from '../lib/BrowserTopBar.jsx'
import { useFrame } from './Frame.jsx'
import ChessHomeRail from './ChessHomeRail.jsx'

const GLYPH = { k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' }

export const finalFen = (pgn) => {
  try {
    const c = new Chess()
    c.loadPgn(pgn)
    return c.fen()
  } catch {
    return null
  }
}

export const boardSvg = (fen) => {
  const rows = (fen ?? '8/8/8/8/8/8/8/8').split(' ')[0].split('/')
  let out = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 8">'
  rows.forEach((row, y) => {
    let x = 0
    for (const ch of row) {
      if (/\d/.test(ch)) { for (let i = 0; i < Number(ch); i++, x++) out += `<rect x="${x}" y="${y}" width="1" height="1" fill="${(x + y) % 2 ? '#0a682a' : '#ffffff'}"/>` }
      else {
        out += `<rect x="${x}" y="${y}" width="1" height="1" fill="${(x + y) % 2 ? '#0a682a' : '#ffffff'}"/>`
        const white = ch === ch.toUpperCase()
        out += `<text x="${x + 0.5}" y="${y + 0.8}" font-size="0.9" text-anchor="middle" fill="${white ? '#ffffff' : '#000000'}" stroke="${white ? '#000000' : 'none'}" stroke-width="0.04">${GLYPH[ch.toLowerCase()]}</text>`
        x++
      }
    }
  })
  return `${out}</svg>`
}

const Cover = ({ game }) => <img alt="" className="size-full object-contain" src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(boardSvg(finalFen(game.pgn)))}`} />

const PLAYERS = [
  { header: 'Player', sortKey: 'opponent', render: (p) => <span className="kol-table-name truncate">{p.title}</span> },
  { header: 'Games', width: 96, render: (p) => p.games },
  { header: 'Last game', width: 128, phone: false, sortKey: 'date', render: (p) => p.date },
]

export default function Games() {
  const navigate = useNavigate()
  const frame = useFrame()
  const { games, error } = useGames()
  const { starred } = usePrefs()
  const { find, openItem } = useChessSearch(games, frame.path)
  const [picked, setPicked] = useState(null)
  const [railId, setRailId] = useState(null)
  const byId = useMemo(() => new Map((games ?? []).map((g) => [g.id, g])), [games])

  const load = (game) => { if (!game) return; queueGame(game); navigate(frame.path('analysis')) }
  const copyPgn = (game) => navigator.clipboard?.writeText(game?.pgn ?? '')

  const columns = {
    players: PLAYERS,
    games: [
      { header: 'Opponent', sortKey: 'opponent', render: (i) => <span className="kol-table-name truncate">{i.title}</span> },
      { header: 'Result', render: ({ game: g }) => RESULT_LABEL[g.playerResult] ?? g.playerResult },
      { header: 'Colour', phone: false, render: ({ game: g }) => g.playerColor },
      { header: 'Time class', phone: false, render: ({ game: g }) => g.timeClass },
      { header: 'Rating', phone: false, render: ({ game: g }) => g.player?.rating },
      { header: 'Date', sortKey: 'date', render: (i) => i.date },
      { header: '', width: 48, phone: false, render: (i) => <Button iconOnly="settings-01" aria-label="Settings" onClick={(e) => { e.stopPropagation(); setRailId(i.id) }} /> },
    ],
  }

  const railGame = railId && byId.get(railId)
  const isStarred = railGame && starred.includes(railGame.id)

  return (
    <div className="h-dvh">
      <CatalogPage browser sidebar={<ChessHomeRail at="games" games={games} byId={byId} onLoad={load} />}>
        <BrowserTopBar
          nav={{ back: window.history.state?.idx > 0 ? () => navigate(-1) : undefined, forward: () => navigate(1) }}
          crumbs={[find.state.q ? 'Search results' : 'Games']}
          actions={(
            <>
              <Button size="lg" radius="full" iconLeft="plus" onClick={() => navigate(frame.path('play'), { state: { act: 'new', at: Date.now() } })} data-create-pill="new">New game</Button>
              <Button size="lg" radius="full" iconLeft="edit" onClick={() => navigate(frame.path('analysis'), { state: { act: 'paste', at: Date.now() } })} data-create-pill="paste">Paste game</Button>
            </>
          )}
        />
        {games ? (
          <CatalogSearch {...find.results} defaultView="list" columns={columns} onOpen={openItem}
            card={(i) => (i.game
              ? <ContentCard file={{ id: i.id, name: i.title, icon: 'chess-pawn', starred: starred.includes(i.id) }} media={<Cover game={i.game} />}
                  meta={<><span>{i.date}</span><span>{`${RESULT_LABEL[i.result] ?? i.result}, ${i.time}`}</span></>}
                  selected={picked === i.id} onSelect={() => setPicked(i.id)} onOpen={() => openItem(i)} onSettings={() => setRailId(i.id)} onStar={() => toggleStar(i.id)} />
              : <ContentCard file={{ id: i.id, name: i.title, icon: 'user' }} media={<span className="kol-ui-title truncate px-4">{i.title}</span>}
                  meta={<span>{`${i.games} ${i.games === 1 ? 'game' : 'games'}`}</span>} selected={picked === i.id} onSelect={() => setPicked(i.id)} onOpen={() => openItem(i)} />)} />
        ) : <p className="kol-ui-meta px-8 pt-5 text-fg-64" role="status" data-count-line>{error ?? 'Reading the archive…'}</p>}
        {railGame && (
          <RailFile
            key={railGame.id}
            title="Game"
            file={{
              id: railGame.id,
              name: titleOf(railGame),
              details: [
                { label: 'Opening', value: openingOf(railGame) },
                { label: 'Result', value: RESULT_LABEL[railGame.playerResult] ?? railGame.playerResult },
                { label: 'Date', value: dateOf(railGame) },
                { label: 'Ratings', value: `${railGame.player?.rating} vs ${railGame.opponent?.rating}` },
              ],
            }}
            onClose={() => setRailId(null)}
            verbs={[
              { icon: 'chess-knight', label: 'Load on board', run: () => load(railGame) },
              { icon: isStarred ? 'star-solid' : 'star', label: isStarred ? 'Unstar' : 'Star', run: () => toggleStar(railGame.id) },
              { icon: 'copy', label: 'Copy PGN', run: () => copyPgn(railGame) },
            ]}
          />
        )}
      </CatalogPage>
    </div>
  )
}
