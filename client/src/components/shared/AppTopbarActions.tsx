import { Link } from 'react-router'

type AppTopbarActionsProps = {
  theme: string
  onToggleTheme: () => void
  onOpenSearch: () => void
}

export default function AppTopbarActions({
  theme,
  onToggleTheme,
  onOpenSearch,
}: AppTopbarActionsProps) {
  return (
    <div className="app-topbar__actions">
      <button
        className="app-search"
        type="button"
        onClick={onOpenSearch}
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
        onClick={onToggleTheme}
        aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      >
        {theme === 'dark' ? '☼' : '◐'}
      </button>

      <Link
        to="/app/notifications"
        className="icon-button"
        aria-label="Notifications"
        title="Notifications"
      >
        ◌
      </Link>

      <Link
        className="app-user"
        to="/app/profile"
        aria-label="Vikram Deshmukh profile"
        title="Vikram Deshmukh · Custodian"
      >
        <span className="app-avatar">VD</span>
      </Link>
    </div>
  )
}
