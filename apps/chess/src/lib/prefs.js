import { useSyncExternalStore } from 'react'

const KEY = 'kol-chess-prefs'
const DEFAULTS = { pieceSet: 'default', boardTheme: 'green-white', depth: 18, year: '—', band: '—', engineElo: 1700, starred: [] }

const read = () => {
  try {
    return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') }
  } catch {
    return DEFAULTS
  }
}

let state = read()
const listeners = new Set()

export const setPref = (key, value) => {
  state = { ...state, [key]: typeof value === 'function' ? value(state[key]) : value }
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
  }
  listeners.forEach((l) => l())
}

const subscribe = (l) => {
  listeners.add(l)
  return () => listeners.delete(l)
}

export const usePrefs = () => useSyncExternalStore(subscribe, () => state)

export const toggleStar = (id) => setPref('starred', (list) => (list.includes(id) ? list.filter((x) => x !== id) : [id, ...list]))
