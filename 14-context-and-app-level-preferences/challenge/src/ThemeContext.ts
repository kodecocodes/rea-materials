import { createContext } from 'react'

export type Theme = 'light' | 'dark'

export type Density = 'comfortable' | 'compact'

export type ThemeContextValue = {
  theme: Theme
  toggleTheme: () => void
  density: Density
  toggleDensity: () => void
}

export const ThemeContext =
  createContext<ThemeContextValue | null>(null)
