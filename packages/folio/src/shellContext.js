import { createContext, useContext } from 'react'

/* On its own, so the package's index reaches `useShell` without loading Folio's library, which waits for the host's client. */
export const ShellContext = (globalThis[Symbol.for('@kolkrabbi/kol-folio/ShellContext')] ??= createContext(null))
/**
 * useShell: Folio's shell, for a page inside Folio: a host's page in `pages`, or one of Folio's own. Outside Folio it is null.
 *
 * It gives `{ menus, openKeys, openSettings, openSearch }`. `openKeys` opens or closes the shortcuts list, `openSettings`
 * opens the Settings window and `openSearch` the search.
 *
 * `menus` is a ref. `menus.current` is `[{ label, groups }]`, the menus a page adds to the main menu while it is on screen:
 * `groups` is a list of `{ title, rows }`, a row `{ label, run, icon, shortcut, check, disabled, submenu }`, `submenu` more
 * groups. A page sets it in an effect and puts `[]` back when it leaves.
 *
 * Two events on the window ask first, and a page answers for itself with `preventDefault()`: `kol:show-shortcuts` before the
 * shortcuts list, `kol:show-search` before the search (`openSearch`, the main menu's Search and Command K).
 */
export const useShell = () => useContext(ShellContext)
