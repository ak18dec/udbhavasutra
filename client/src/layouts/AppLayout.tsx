import { useState, type ReactNode } from 'react'
import { useTheme } from '../app/providers/AppProviders'
import './app.css'

type AppShellProps = {
  children: ReactNode
  active: string
}

const navigation = [
  { id: 'overview', label: 'Overview', href: '/app' },
  { id: 'profile', label: 'My Profile', href: '/profile' },
  { id: 'explorer', label: 'Explorer', href: '/explorer' },
  { id: 'directory', label: 'Directory', href: '/directory' },
  { id: 'connections', label: 'Connections', href: '/connections' },
  { id: 'health', label: 'Health', href: '/health' },
  { id: 'insights', label: 'Insights', href: '/insights' },
  { id: 'settings', label: 'Settings', href: '/settings' },
]

function BrandMark() {
  return (
    <span className="app-brand__mark" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M12 12V5m0 7 6-4m-6 4-6-4m6 4v7m0-7 6 4m-6-4-6 4" />
        <circle cx="12" cy="4" r="2" /><circle cx="5" cy="8" r="2" /><circle cx="19" cy="8" r="2" />
        <circle cx="12" cy="20" r="2" /><circle cx="5" cy="17" r="2" /><circle cx="19" cy="17" r="2" />
        <circle cx="12" cy="12" r="2" />
      </svg>
    </span>
  )
}

function AppLayout({ children, active }: AppShellProps) {
  const { theme, toggleTheme } = useTheme()
  const [searchOpen, setSearchOpen] = useState(false)

  return (
    <div className="app-shell" data-theme={theme}>
      <div className="app-main">
        <header className="app-topbar">
          <a className="app-brand" href="/app" aria-label="Udbhavasutra overview">
            <BrandMark />
            <span>Udbhavasutra</span>
            <small>Family Lineage &amp; Archive</small>
          </a>
          <nav className="app-nav" aria-label="Product navigation">
            {navigation.map((item) => (
              <a
                aria-current={active === item.id ? 'page' : undefined}
                className={active === item.id ? 'app-nav__item app-nav__item--active' : 'app-nav__item'}
                href={item.href}
                key={item.id}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="app-topbar__actions">
            <button className="app-search" type="button" onClick={() => setSearchOpen(true)} aria-label="Search family archive">
              <span aria-hidden="true">⌕</span>
              <span>Search</span>
              <kbd>⌘K</kbd>
            </button>
            <a className="btn solid app-add" href="/explorer" aria-label="Add member">
              <span aria-hidden="true">+</span><span className="app-add__label">Add Member</span>
            </a>
            <a className="icon-button" href="/settings" aria-label="Privacy controls" title="Privacy controls">
              <svg className="app-privacy-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="5" y="10" width="14" height="11" rx="1" /><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 4v3" />
              </svg>
            </a>
            <button type="button" className="icon-button" onClick={toggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
              {theme === 'dark' ? '☼' : '◐'}
            </button>
            <button type="button" className="icon-button" aria-label="Notifications">◌</button>
            <a className="app-user" href="/profile" aria-label="Vikram Deshmukh profile" title="Vikram Deshmukh · Custodian">
              <span className="app-avatar">VD</span>
            </a>
          </div>
        </header>
        {searchOpen && (
          <div className="global-search" role="dialog" aria-label="Global search">
            <button type="button" className="global-search__backdrop" aria-label="Close search" onClick={() => setSearchOpen(false)} />
            <div className="global-search__panel">
              <div className="global-search__input"><span>⌕</span><input autoFocus placeholder="Search your family archive" /><button type="button" onClick={() => setSearchOpen(false)}>ESC</button></div>
              <span className="eyebrow">Suggested</span>
              <a href="/profile"><span className="app-avatar">MD</span><span><strong>Meera Deshmukh</strong><small>Spouse · Private</small></span></a>
              <a href="/directory"><span className="app-avatar app-avatar--terracotta">RD</span><span><strong>Raghavan Deshmukh</strong><small>Father · 1936–2018</small></span></a>
            </div>
          </div>
        )}
        <main className="app-content">{children}</main>
      </div>
    </div>
  )
}

export default AppLayout
