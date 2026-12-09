import { useEffect, useState } from 'react'

/**
 * The app's STYLE (plan-2026-12-08-ds-owns-the-ui 2.2): which skin the whole app wears, Default or Kolbox. A skin is
 * values only (ARCHITECTURE 8), so the choice is one attribute, `data-theme-variant` on <html>, and a saved word. Light and
 * dark stay `data-theme` (kol-framework's `useTheme`); the two are separate choices.
 *
 * `useStyle(fallback)` reads the saved word (or `fallback`, the app's own default: folio's is `kolbox`), stamps it on
 * mount and on every change, and returns `[style, setStyle]`. The settings window's Style row writes through it.
 */
export const STYLE_KEY = 'kol-style'
export const STYLE_OPTIONS = [{ value: 'default', label: 'Default' }, { value: 'kolbox', label: 'Kolbox' }]

/* THE APP'S DEFAULT: the app's own `useStyle(fallback)` names it while it renders, which is before the settings window
 * (its child) reads; the window, called with no fallback, takes it and leaves the stamping to the app */
let appDefault = null

export function readStyle(fallback = appDefault ?? 'default') {
  try { return localStorage.getItem(STYLE_KEY) || fallback } catch { return fallback }
}

export function applyStyle(style) {
  const html = document.documentElement
  if (style && style !== 'default') html.setAttribute('data-theme-variant', style)
  else html.removeAttribute('data-theme-variant')
}

/* every mounted reader hears a change, so the window's row and the app's root agree */
const EVENT = 'kol-style'

/* the window's Reset: the saved word goes, so every reader falls back to the app's default */
export function resetStyle() {
  try { localStorage.removeItem(STYLE_KEY) } catch { /* nothing saved */ }
  window.dispatchEvent(new Event(EVENT))
}

export function useStyle(own) {
  if (own !== undefined) appDefault = own
  const fallback = own ?? appDefault ?? 'default'
  /* the app stamps; the window stamps only in an app that keeps no style of its own */
  const stamps = own !== undefined || appDefault == null
  const [style, set] = useState(() => (typeof document === 'undefined' ? fallback : readStyle(fallback)))
  useEffect(() => { if (stamps) applyStyle(style) }, [style, stamps])
  useEffect(() => {
    const hear = () => set(readStyle(fallback))
    window.addEventListener(EVENT, hear)
    return () => window.removeEventListener(EVENT, hear)
  }, [fallback])
  const setStyle = (next) => {
    try { localStorage.setItem(STYLE_KEY, next) } catch { /* private window: this session only */ }
    set(next)
    window.dispatchEvent(new Event(EVENT))
  }
  return [style, setStyle]
}
