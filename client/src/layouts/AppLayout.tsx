import { useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router'
import { useTheme } from '../app/providers/AppProviders'
import './app.css'

const navigation = [
  { id: 'overview', label: 'Overview', href: '/app' },
  { id: 'profile', label: 'My Profile', href: '/app/profile' },
  { id: 'explorer', label: 'Explorer', href: '/app/explorer' },
  { id: 'directory', label: 'Directory', href: '/app/directory' },
  { id: 'connections', label: 'Connections', href: '/app/connections' },
  { id: 'health', label: 'Health', href: '/app/health' },
  { id: 'insights', label: 'Insights', href: '/app/insights' },
  { id: 'settings', label: 'Settings', href: '/app/settings' },
]

function BrandMark() {
  return (
    <span className="app-brand__mark" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M12 12V5m0 7 6-4m-6 4-6-4m6 4v7m0-7 6 4m-6-4-6 4" />
        <circle cx="12" cy="4" r="2" />
        <circle cx="5" cy="8" r="2" />
        <circle cx="19" cy="8" r="2" />
        <circle cx="12" cy="20" r="2" />
        <circle cx="5" cy="17" r="2" />
        <circle cx="19" cy="17" r="2" />
        <circle cx="12" cy="12" r="2" />
      </svg>
    </span>
  )
}

export function AppLayout() {
  const { theme, toggleTheme } = useTheme()
  const { pathname } = useLocation()
  const [searchOpen, setSearchOpen] = useState(false)

  const activeItem =
    [...navigation]
      .sort((a, b) => b.href.length - a.href.length)
      .find(
        (item) =>
          pathname === item.href ||
          (item.href !== '/app' && pathname.startsWith(`${item.href}/`)),
      )?.id ?? 'overview'

  return (
    <div className="app-shell" data-theme={theme}>
      <div className="app-main">
        <header className="app-topbar">
          <Link
            className="app-brand"
            to="/app"
            aria-label="Udbhavasutra overview"
          >
            <BrandMark />
            <span>Udbhavasutra</span>
            <small>Family Lineage &amp; Archive</small>
          </Link>

          <nav className="app-nav" aria-label="Product navigation">
            {navigation.map((item) => (
              <Link
                aria-current={activeItem === item.id ? 'page' : undefined}
                className={
                  activeItem === item.id
                    ? 'app-nav__item app-nav__item--active'
                    : 'app-nav__item'
                }
                to={item.href}
                key={item.id}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="app-topbar__actions">
            <button
              className="app-search"
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search family archive"
            >
              <span aria-hidden="true">⌕</span>
              <span>Search</span>
              <kbd>⌘K</kbd>
            </button>

            <Link
              className="btn solid app-add"
              to="/app/explorer"
              aria-label="Add member"
            >
              <span aria-hidden="true">+</span>
              <span className="app-add__label">Add Member</span>
            </Link>

            <Link
              className="icon-button"
              to="/app/settings"
              aria-label="Privacy controls"
              title="Privacy controls"
            >
              <svg
                className="app-privacy-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="5" y="10" width="14" height="11" rx="1" />
                <path d="M8 10V7a4 4 0 1 1 8 0v3m-4 4v3" />
              </svg>
            </Link>

            <button
              type="button"
              className="icon-button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? '☼' : '◐'}
            </button>

            <button
              type="button"
              className="icon-button"
              aria-label="Notifications"
            >
              ◌
            </button>

            <Link
              className="app-user"
              to="/app/profile"
              aria-label="Vikram Deshmukh profile"
              title="Vikram Deshmukh · Custodian"
            >
              <span className="app-avatar">VD</span>
            </Link>
          </div>
        </header>

        {searchOpen && (
          <div className="global-search" role="dialog" aria-label="Global search">
            <button
              type="button"
              className="global-search__backdrop"
              aria-label="Close search"
              onClick={() => setSearchOpen(false)}
            />

            <div className="global-search__panel">
              <div className="global-search__input">
                <span>⌕</span>
                <input autoFocus placeholder="Search your family archive" />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                >
                  ESC
                </button>
              </div>

              <span className="eyebrow">Suggested</span>

              <Link to="/app/profile">
                <span className="app-avatar">MD</span>
                <span>
                  <strong>Meera Deshmukh</strong>
                  <small>Spouse · Private</small>
                </span>
              </Link>

              <Link to="/app/directory">
                <span className="app-avatar app-avatar--terracotta">RD</span>
                <span>
                  <strong>Raghavan Deshmukh</strong>
                  <small>Father · 1936–2018</small>
                </span>
              </Link>
            </div>
          </div>
        )}

        <main className="app-content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
