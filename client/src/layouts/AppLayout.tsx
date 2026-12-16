
import { useState } from 'react'
import { Outlet } from 'react-router'
import { useTheme } from '../app/providers/AppProviders'
import AppBrand from '../components/shared/AppBrand'
import AppNavigation from '../components/shared/AppNavigation'
import AppTopbarActions from '../components/shared/AppTopbarActions'
import GlobalSearch from '../components/shared/GlobalSearch'
import '../styles/app.css'

export function AppLayout() {
  const { theme, toggleTheme } = useTheme()
  const [searchOpen, setSearchOpen] = useState(false)

  return (
    <div className="app-shell" data-theme={theme}>
      <div className="app-main">
        <header className="app-topbar">
          <AppBrand />

          <AppNavigation />

          <AppTopbarActions
            theme={theme}
            onToggleTheme={toggleTheme}
            onOpenSearch={() => setSearchOpen(true)}
          />
        </header>

        <GlobalSearch
          open={searchOpen}
          onClose={() => setSearchOpen(false)}
        />

        <main className="app-content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
