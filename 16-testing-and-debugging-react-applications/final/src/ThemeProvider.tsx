import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { ThemeContext } from './ThemeContext.ts'
import type { Theme } from './ThemeContext.ts'

function loadTheme(): Theme {
  const stored = localStorage.getItem('learning-tracker-theme')
  return stored === 'dark' ? 'dark' : 'light'
}

type ThemeProviderProps = {
  children: ReactNode
}

export function ThemeProvider({
  children,
}: ThemeProviderProps) {
  const [theme, setTheme] = useState(loadTheme)

  useEffect(() => {
    localStorage.setItem('learning-tracker-theme', theme)
    document.documentElement.dataset.theme = theme
  }, [theme])

  function toggleTheme() {
    setTheme((current) =>
      current === 'light' ? 'dark' : 'light',
    )
  }

  return (
    <ThemeContext value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext>
  )
}
