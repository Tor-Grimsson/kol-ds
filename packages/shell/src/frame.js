import { createContext, useContext, useEffect, useRef } from 'react'

/**
 * FrameContext: What an app's frame hands its screens. The app provides one object, its own verbs in it
 * (`openSettings`, `openCommand`), and `menus`, a `useRef([])` that `useScreenMenus` fills.
 */
export const FrameContext = (globalThis[Symbol.for('@kolkrabbi/kol-shell/FrameContext')] ??= createContext(null))

/** useFrame: The object the app's frame provides, or null outside it. */
export const useFrame = () => useContext(FrameContext)

/**
 * useScreenMenus: A screen's own rows in the mark's main menu, listed while the screen is up. The frame draws
 * `menus.current` as one group of its Menu, read when the menu opens.
 *
 * @param {Array} groups  the rows, Menu's
 */
export function useScreenMenus(groups) {
  const frame = useFrame()
  if (frame) frame.menus.current = groups
  useEffect(() => () => { if (frame) frame.menus.current = [] }, [frame])
}

const typing = (e) => e.target?.isContentEditable || !!e.target?.closest?.('input, textarea, select, [contenteditable]:not([contenteditable="false"])')

/**
 * useFrameKeys: The frame's two keys. ⌘K (Ctrl+K off a Mac) opens the search, in a text field too; `S` opens the
 * shortcuts, not while typing. Neither answers with Shift or Alt held or on key repeat. A key with no handler is left
 * alone, so a screen that takes ⌘K itself is served by passing no `onSearch` there. ⌘, is `HubSettingsRail onOpen`'s and
 * the rails' keys are `useRailKeys`'. Called once, in the app's frame.
 *
 * @param {Object}   handlers
 * @param {Function} [handlers.onSearch]     ⌘K was pressed
 * @param {Function} [handlers.onShortcuts]  `S` was pressed
 */
export function useFrameKeys({ onSearch, onShortcuts }) {
  const live = useRef(null)
  live.current = { onSearch, onShortcuts }
  useEffect(() => {
    const onKey = (e) => {
      if (e.repeat || e.altKey || e.shiftKey) return
      const mod = e.metaKey || e.ctrlKey
      const key = e.key?.toLowerCase()
      const run = mod && key === 'k' ? live.current.onSearch : !mod && key === 's' && !typing(e) ? live.current.onShortcuts : null
      if (!run) return
      e.preventDefault()
      run()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
}
