import { useEffect, useState } from 'react'

/**
 * The app's STYLE (plan-2026-12-08-ds-owns-the-ui 2.2): which skin the whole app wears, Default or Kolbox. A skin is
 * values only (ARCHITECTURE 8), so the choice is one attribute, `data-theme-variant` on <html>, and a saved word. Light and
 * dark stay `data-theme` (kol-framework's `useTheme`); the two are separate choices.
 *
 * `useStyle(fallback)` reads the saved word (or `fallback`, the app's own default: folio's is `kolbox`), stamps it on
 * mount and on every change, and returns `[style, setStyle]`. The settings window's Style row writes through it.
 * Since plan 4.1 (2026-12-17) KOL draws kolbox with no attribute; the word `default` (saved or passed) is today's
 * old default and is stamped as `classic`.
 */
export const STYLE_KEY = 'kol-style'
export const STYLE_OPTIONS = [{ value: 'default', label: 'Classic' }, { value: 'kolbox', label: 'Kolbox' }]

let appDefault = null

export function readStyle(fallback = appDefault ?? 'default') {
  try { return localStorage.getItem(STYLE_KEY) || fallback } catch { return fallback }
}

export function applyStyle(style) {
  const html = document.documentElement
  html.setAttribute('data-theme-variant', !style || style === 'default' ? 'classic' : style)
}

const EVENT = 'kol-style'

export function resetStyle() {
  try { localStorage.removeItem(STYLE_KEY) } catch {   }
  window.dispatchEvent(new Event(EVENT))
}

export function useStyle(own) {
  if (own !== undefined) appDefault = own
  const fallback = own ?? appDefault ?? 'default'
  const stamps = own !== undefined || appDefault == null
  const [style, set] = useState(() => (typeof document === 'undefined' ? fallback : readStyle(fallback)))
  useEffect(() => { if (stamps) applyStyle(style) }, [style, stamps])
  useEffect(() => {
    const hear = () => set(readStyle(fallback))
    window.addEventListener(EVENT, hear)
    return () => window.removeEventListener(EVENT, hear)
  }, [fallback])
  const setStyle = (next) => {
    try { localStorage.setItem(STYLE_KEY, next) } catch {   }
    set(next)
    window.dispatchEvent(new Event(EVENT))
  }
  return [style, setStyle]
}
