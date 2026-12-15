import { createContext, useContext } from 'react'

export const SettingsToggleContext = (globalThis[Symbol.for('@kolkrabbi/kol-shell/SettingsToggleContext')] ??= createContext(null))
export const useSettingsToggle = () => useContext(SettingsToggleContext) ?? (() => {})
