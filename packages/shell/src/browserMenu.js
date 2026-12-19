import { createContext, useContext } from 'react'

export const BrowserMenuContext = (globalThis[Symbol.for('@kolkrabbi/kol-shell/BrowserMenuContext')] ??= createContext(null))
export const useBrowserMenu = () => useContext(BrowserMenuContext)
