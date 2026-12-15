import { useEffect, useMemo, useState } from 'react'
import { loadFullDataset } from '../data/sample-games.js'

export const ALL = 'all'
export const NO_FILTER = { result: ALL, colour: ALL, timeClass: ALL, month: ALL, from: ALL, to: ALL, rated: false }

export const titleOf = (game) => (game?.player ? `${game.player.username} vs ${game.opponent?.username}` : game?.id?.replace(/^opening:/, '') ?? 'Untitled')

export const openingOf = (game) => {
  const slug = game?.eco ? String(game.eco).split('/openings/')[1] : null
  return slug ? slug.replace(/-/g, ' ') : ''
}

export const dateOf = (game) => (game?.endTime ? new Date(game.endTime * 1000).toISOString().slice(0, 10) : game?.month ?? '')

export const filterGames = (games, f) => games.filter((g) =>
  (f.result === ALL || g.playerResult === f.result)
  && (f.colour === ALL || g.playerColor === f.colour)
  && (f.timeClass === ALL || g.timeClass === f.timeClass)
  && (f.month === ALL || g.month === f.month)
  && (f.from === ALL || g.month >= f.from)
  && (f.to === ALL || g.month <= f.to)
  && (!f.rated || g.rated))

export const facetsOf = (games) => ({
  months: [...new Set(games.map((g) => g.month).filter(Boolean))].sort(),
  timeClasses: [...new Set(games.map((g) => g.timeClass).filter(Boolean))],
})

export const useGames = () => {
  const [games, setGames] = useState(null)
  const [error, setError] = useState(null)
  useEffect(() => {
    let alive = true
    loadFullDataset()
      .then((data) => {
        if (!alive) return
        if (!data?.length) setError('Dataset came back empty — CDN unreachable?')
        else setGames(data)
      })
      .catch((err) => alive && setError(err.message))
    return () => { alive = false }
  }, [])
  return { games, error }
}

export const useFiltered = (games, filter) => useMemo(() => (games ? filterGames(games, filter) : null), [games, filter])

export const downloadPgn = (games, name = 'games.pgn') => {
  const url = URL.createObjectURL(new Blob([(games ?? []).map((g) => g.pgn).filter(Boolean).join('\n\n')], { type: 'application/x-chess-pgn' }))
  const a = Object.assign(document.createElement('a'), { href: url, download: name })
  a.click()
  URL.revokeObjectURL(url)
}
