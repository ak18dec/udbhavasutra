
import { Link, Outlet } from 'react-router'
import { useTheme } from '../app/providers/AppProviders'
import '../styles/auth.css'

export function AuthLayout() {
  const { theme } = useTheme()

  return (
    <div className="auth-page" data-theme={theme}>
      <header className="auth-header">
        <Link className="brand" to="/" aria-label="Udbhavasutra home">
          <span className="brand__mark" aria-hidden="true">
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
          <span>Udbhavasutra</span>
        </Link>

        <Link className="auth-header__back" to="/">
          <span aria-hidden="true">←</span> Back to Landing
        </Link>
      </header>

      <Outlet />
    </div>
  )
}