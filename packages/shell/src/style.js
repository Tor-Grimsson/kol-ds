import { useEffect, useState } from 'react'
import { installPointerFocus } from '@kolkrabbi/kol-framework'

/**
 * The app's STYLE (plan-2026-12-08-ds-owns-the-ui 2.2): which skin the whole app wears, Default or Kolbox. A skin is
 * values only (ARCHITECTURE 8), so the choice is one attribute, `data-theme-variant` on <html>, and a saved word. Light and
 * dark stay `data-theme` (kol-framework's `useTheme`); the two are separate choices.
 *
 * `useStyle(fallback)` reads the saved word (or `fallback`, the app's own default: folio's is `kolbox`), stamps it on
 * mount and on every change, and returns `[style, setStyle]`. The settings window's Style row writes through it.
 * Since plan 4.1 (2026-12-17) KOL draws kolbox with no attribute; the word `default` (saved or passed) is today's
 * old default and is stamped as `classic`. With nothing saved and no fallback, an app whose own `<html>` says
 * `data-theme-variant="kolbox"` keeps it.
 */
export const STYLE_KEY = 'kol-style'
export const STYLE_OPTIONS = [{ value: 'default', label: 'Classic' }, { value: 'kolbox', label: 'Kolbox' }]

/**
 * The app's COLOURS, apart from its style: `data-theme-colors` on <html>, saved under a key of its own. `style`, the
 * default, stamps nothing and the colours follow the style word. Any other word names a colour set in kol-theme, which
 * draws whatever the style is; the style keeps the type and the shapes.
 *
 * `useColors(fallback)` works as `useStyle` does. An app sets both defaults side by side:
 * `useStyle('kolbox'); useColors('classic')`.
 */
export const COLORS_KEY = 'kol-colors'
export const COLORS_OPTIONS = [{ value: 'style', label: 'As the style' }, { value: 'classic', label: 'Classic' }, { value: 'kolbox', label: 'Kolbox' }]

export function applyStyle(style) {
  installPointerFocus()
  const html = document.documentElement
  html.setAttribute('data-theme-variant', !style || style === 'default' ? 'classic' : style)
}

export function applyColors(colors) {
  const html = document.documentElement
  if (!colors || colors === 'style') html.removeAttribute('data-theme-colors')
  else html.setAttribute('data-theme-colors', colors)
}

function appChoice(key, unset, apply) {
  let appDefault = null
  const read = (fallback = appDefault ?? unset) => {
    try { return localStorage.getItem(key) || fallback } catch { return fallback }
  }
  const reset = () => {
    try { localStorage.removeItem(key) } catch {   }
    window.dispatchEvent(new Event(key))
  }
  const use = (own) => {
    if (own !== undefined) appDefault = own
    const fallback = own ?? appDefault ?? unset
    const stamps = own !== undefined || appDefault == null
    const [value, set] = useState(() => (typeof document === 'undefined' ? fallback : read(fallback)))
    useEffect(() => { if (stamps) apply(value) }, [value, stamps])
    useEffect(() => {
      const hear = () => set(read(fallback))
      window.addEventListener(key, hear)
      return () => window.removeEventListener(key, hear)
    }, [fallback])
    const save = (next) => {
      try { localStorage.setItem(key, next) } catch {   }
      set(next)
      window.dispatchEvent(new Event(key))
    }
    return [value, save]
  }
  return { read, reset, use }
}

const written = typeof document === 'undefined' ? null : document.documentElement.getAttribute('data-theme-variant')
const style = appChoice(STYLE_KEY, written === 'kolbox' ? 'kolbox' : 'default', applyStyle)
const colors = appChoice(COLORS_KEY, 'style', applyColors)

export const readStyle = style.read
export const resetStyle = style.reset
export const useStyle = style.use
export const readColors = colors.read
export const resetColors = colors.reset
export const useColors = colors.use
