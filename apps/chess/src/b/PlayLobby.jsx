import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Avatar, Button, ContentCollection, ContentRow } from '@kolkrabbi/kol-component'
import { OPPONENTS, initialsOf } from '../play/opponents.js'

const INDEX_URL = `${import.meta.env.BASE_URL}chess/books/index.json`

const OpponentRow = ({ opponent, positions, onPick }) => (
  <ContentRow
    variant="roster"
    title={opponent.label}
    meta={opponent.note + (positions ? `, ${positions.toLocaleString()} positions` : '')}
    media={<Avatar src={opponent.portrait} initial={initialsOf(opponent.label)} size="md" />}
    onClick={() => onPick(opponent.key)}
  />
)

const PlayLobby = ({ onNewGame, onPickOpponent }) => {
  const [positions, setPositions] = useState({})

  useEffect(() => {
    let alive = true
    fetch(INDEX_URL)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!alive || !d?.masters) return
        setPositions(Object.fromEntries(d.masters.map((m) => [m.key, m.positions])))
      })
      .catch(() => {})
    return () => {
      alive = false
    }
  }, [])

  return (
    <div className="flex flex-col gap-6">
      <Button variant="accent" size="md" className="w-full sm:w-auto sm:self-start" onClick={onNewGame}>
        New game
      </Button>

      <div className="flex flex-col gap-3">
        <span className="kol-helper-12 text-fg-64">OR PICK AN OPPONENT</span>
        <ContentCollection cols={3} minCol="360px" gap={8}>
          {OPPONENTS.map((o) => (
            <OpponentRow
              key={o.key}
              opponent={o}
              positions={positions[o.key]}
              onPick={onPickOpponent}
            />
          ))}
        </ContentCollection>
      </div>

      <p className="kol-mono-12 text-fg-48 border-oq-08 border-t pt-3">
        Every opponent is a position book built from real games, not a language model.{' '}
        <Link to="../bot" relative="path" className="text-fg-64 hover:text-fg-96 underline underline-offset-2">
          How the bot works
        </Link>
      </p>
    </div>
  )
}

export default PlayLobby
