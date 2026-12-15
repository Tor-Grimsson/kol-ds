import { createContext, useContext } from 'react'

export const NavHiddenContext = (globalThis[Symbol.for('@kolkrabbi/kol-shell/NavHiddenContext')] ??= createContext(null))
export const useNavHidden = () => useContext(NavHiddenContext)
