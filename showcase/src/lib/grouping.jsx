import { createContext, useContext, useState, useCallback } from 'react'

/**
 * Sidebar grouping mode — the persisted `Atomic ⇄ Function` axis toggle
 * (taxonomy audit D1). Both axes ride on every registry entry already, so
 * this only picks which one draws the section headers. Default: function
 * (how people look for a component). Persisted to localStorage.
 */
const KEY = 'kol-showcase-grouping'
const DEFAULT = 'atomic'
const UNPREVIEWED_KEY = 'kol-showcase-unpreviewed'
const GroupingContext = createContext(null)

export const GROUP_OPTIONS = [{ value: 'atomic', label: 'Atomic' }, { value: 'function', label: 'Function' }, { value: 'family', label: 'Family' }]

export function GroupingProvider({ children }) {
  const [mode, setModeState] = useState(() => {
    try { const v = localStorage.getItem(KEY); return v === 'function' || v === 'family' ? v : DEFAULT   } catch { return DEFAULT }
  })
  const setMode = useCallback((m) => {
    setModeState(m)
    try { localStorage.setItem(KEY, m) } catch {   }
  }, [])
  const [unpreviewed, setUnpreviewedState] = useState(() => { try { return localStorage.getItem(UNPREVIEWED_KEY) === '1' } catch { return false } })
  const setUnpreviewed = useCallback((on) => {
    setUnpreviewedState(on)
    try { if (on) localStorage.setItem(UNPREVIEWED_KEY, '1'); else localStorage.removeItem(UNPREVIEWED_KEY) } catch {   }
  }, [])
  return <GroupingContext.Provider value={{ mode, setMode, unpreviewed, setUnpreviewed }}>{children}</GroupingContext.Provider>
}

export function useGrouping() {
  return useContext(GroupingContext) || { mode: DEFAULT, setMode: () => {}, unpreviewed: false, setUnpreviewed: () => {} }
}
