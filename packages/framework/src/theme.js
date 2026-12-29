import { useEffect, useState } from 'react'

export const THEME_STORAGE_KEY = 'kol-theme'

export const THEME_BOOT_SCRIPT = `try {
  if (localStorage.getItem('kol-theme-v') !== '3') {
    localStorage.removeItem('kol-theme')
    localStorage.removeItem('theme')
    localStorage.setItem('kol-theme-v', '3')
  }
  var t = localStorage.getItem('kol-theme')
  if (t === 'light' || t === 'dark') document.documentElement.dataset.theme = t
  else if (t === 'system') delete document.documentElement.dataset.theme
} catch (e) {}`

function getExplicitTheme() {
  const attr = document.documentElement.dataset.theme
  if (attr === 'light' || attr === 'dark') return attr
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY)
    if (saved === 'light' || saved === 'dark') return saved
  } catch {   }
  return null
}

function resolveThemeState() {
  const explicit = getExplicitTheme()
  if (explicit) return { mode: explicit, theme: explicit }
  const dark = window.matchMedia?.('(prefers-color-scheme: dark)')?.matches
  return { mode: 'system', theme: dark ? 'dark' : 'light' }
}

export function getInitialTheme() {
  if (typeof document === 'undefined') return 'light'
  return resolveThemeState().theme
}

/** Stamp + persist an explicit theme choice, or 'system', saved by that word, to
 * hand the page back to prefers-color-scheme. */
export function applyTheme(theme) {
  installPointerFocus()
  if (theme === 'system') {
    delete document.documentElement.dataset.theme
    const fallback = document.documentElement.dataset.themeDefault
    const hasFallback = fallback === 'light' || fallback === 'dark'
    try {
      if (hasFallback) localStorage.removeItem(THEME_STORAGE_KEY)
      else localStorage.setItem(THEME_STORAGE_KEY, 'system')
    } catch {   }
    if (hasFallback) document.documentElement.dataset.theme = fallback
    return
  }
  document.documentElement.dataset.theme = theme
  try { localStorage.setItem(THEME_STORAGE_KEY, theme) } catch {   }
}

/**
 * useTheme: live theme state, synced across every consumer.
 *
 * All instances observe the html `data-theme` attribute, so any writer
 * (this hook's setTheme, ThemeToggle, an app boot script) updates every
 * reader. When the page has no explicit choice, the theme follows the
 * system (explicit > system > light).
 * Returns { theme, isDark, mode, setTheme, toggle, cycle }:
 *   theme: resolved 'light' | 'dark' (what renders right now)
 *   mode: 'light' | 'dark' | 'system' (what is chosen)
 *   setTheme(t): stamp 'light'/'dark', or 'system' to follow the OS
 *   toggle: binary light↔dark (always an explicit choice; kept for compat)
 *   cycle: light ↔ dark (two positions; see the ruling at the call site)
 *   clear: hand the page back to the OS (what 'system' actually is)
 */
export function useTheme() {
  installPointerFocus()
  const [state, setState] = useState(() =>
    typeof document === 'undefined'
      ? { mode: 'light', theme: 'light' }
      : resolveThemeState()
  )

  useEffect(() => {
    const attr = document.documentElement.dataset.theme
    let saved = null
    try { saved = localStorage.getItem(THEME_STORAGE_KEY) } catch {   }
    if (attr !== 'light' && attr !== 'dark' && (saved === 'light' || saved === 'dark')) {
      document.documentElement.dataset.theme = saved
    }

    const sync = () => setState(resolveThemeState())
    const observer = new MutationObserver(sync)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    const mq = window.matchMedia?.('(prefers-color-scheme: dark)')
    mq?.addEventListener?.('change', sync)

    sync()
    return () => {
      observer.disconnect()
      mq?.removeEventListener?.('change', sync)
    }
  }, [])

  const setTheme = (t) => {
    applyTheme(t)
    setState(resolveThemeState())
  }

  return {
    theme: state.theme,
    isDark: state.theme === 'dark',
    mode: state.mode,
    setTheme,
    toggle: () => setTheme(state.theme === 'dark' ? 'light' : 'dark'),
    cycle: () => setTheme(state.theme === 'dark' ? 'light' : 'dark'),
    clear: () => setTheme('system'),
  }
}

let pointerFocusOn = false
export function installPointerFocus() {
  if (pointerFocusOn || typeof document === 'undefined') return
  pointerFocusOn = true
  const root = document.documentElement
  root.dataset.pointerFocus = ''
  addEventListener('pointerdown', () => { root.dataset.pointerFocus = '' }, true)
  addEventListener('keydown', (e) => { if (e.key === 'Tab') delete root.dataset.pointerFocus }, true)
}
