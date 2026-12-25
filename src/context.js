import { createContext, useContext } from 'react'

export const Site = createContext(null)
export const useSite = () => useContext(Site)
