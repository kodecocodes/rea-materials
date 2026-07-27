import logo from '../assets/logo.svg'
import Button from './Button.tsx'
import { useTheme } from '../useTheme.ts'

type PageHeaderProps = {
  favoriteCount: number
}

function PageHeader({ favoriteCount }: PageHeaderProps) {
  const { theme, toggleTheme, density, toggleDensity } =
    useTheme()

  return (
    <header className="page-header">
      <img src={logo} alt="" className="logo" />
      <div>
        <h1>Learning Tracker</h1>
        <p>Your course catalog starts here.</p>
      </div>
      <p className="favorite-count">
        Favorites: {favoriteCount}
      </p>
      <Button
        label="Dark mode"
        variant="ghost"
        onClick={toggleTheme}
        pressed={theme === 'dark'}
      />
      <Button
        label="Compact view"
        variant="ghost"
        onClick={toggleDensity}
        pressed={density === 'compact'}
      />
    </header>
  )
}

export default PageHeader
