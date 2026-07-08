import { createContext, useContext } from 'react'

interface ThemeContextValue {
  isNight: boolean
}

const ThemeContext = createContext<ThemeContextValue>({
  isNight: false,
})

export const useTheme = () => useContext(ThemeContext)
