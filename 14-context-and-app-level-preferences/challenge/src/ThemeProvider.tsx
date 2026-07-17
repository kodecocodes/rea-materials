import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { ThemeContext } from './ThemeContext.ts'
import type { Density, Theme } from './ThemeContext.ts'

function loadTheme(): Theme {
  const stored = localStorage.getItem('learning-tracker-theme')
  return stored === 'dark' ? 'dark' : 'light'
}

function loadDensity(): Density {
  const stored = localStorage.getItem(
    'learning-tracker-density',
  )
  return stored === 'compact' ? 'compact' : 'comfortable'
}

type ThemeProviderProps = {
  children: ReactNode
}

export function ThemeProvider({
  children,
}: ThemeProviderProps) {
  const [theme, setTheme] = useState(loadTheme)
  const [density, setDensity] = useState(loadDensity)

  useEffect(() => {
    localStorage.setItem('learning-tracker-theme', theme)
    document.documentElement.dataset.theme = theme
  }, [theme])

  useEffect(() => {
    localStorage.setItem('learning-tracker-density', density)
    document.documentElement.dataset.density = density
  }, [density])

  function toggleTheme() {
    setTheme((current) =>
      current === 'light' ? 'dark' : 'light',
    )
  }

  function toggleDensity() {
    setDensity((current) =>
      current === 'comfortable' ? 'compact' : 'comfortable',
    )
  }

  return (
    <ThemeContext
      value={{ theme, toggleTheme, density, toggleDensity }}
    >
      {children}
    </ThemeContext>
  )
}
