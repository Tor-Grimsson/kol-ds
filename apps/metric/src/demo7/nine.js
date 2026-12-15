import { createContext, useContext } from 'react'

export const Nine = createContext(false)
export const useNine = () => useContext(Nine)

export const Ten = createContext(false)
export const useTen = () => useContext(Ten)

export const Eleven = createContext(false)
export const useEleven = () => useContext(Eleven)
