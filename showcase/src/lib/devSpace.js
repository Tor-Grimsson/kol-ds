import { useCallback, useState } from 'react'

const KEY = 'kol-dev-space'
const stored = () => { try { return sessionStorage.getItem(KEY) === '1' } catch { return false } }

export const devSpaceShown = () => import.meta.env.DEV || stored()

export function useDevSpace() {
  const [shown, setShown] = useState(devSpaceShown)
  const toggle = useCallback(() => {
    if (import.meta.env.DEV) return
    setShown((v) => {
      try { sessionStorage.setItem(KEY, v ? '0' : '1') } catch {   }
      return !v
    })
  }, [])
  return [shown, toggle]
}
