import type { ReactNode } from 'react'
import { useTheme } from '../app/providers/AppProviders'

type MarketingLayoutProps = {
  children: ReactNode
}

const navigation = [
  { label: 'Our Vision', href: '#vision' },
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'About', href: '#stories' },
]

function MarketingLayout({ children }: MarketingLayoutProps) {
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="marketing-page" data-theme={theme}>
      <header className="site-header">
        <div className="site-header__inner">
          <a className="brand" href="/" aria-label="Udbhavasutra home">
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
          </a>

          <nav className="site-nav" aria-label="Main navigation">
            {navigation.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="site-header__actions">
            <button
              className="theme-toggle"
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              <span aria-hidden="true">{theme === 'dark' ? '☼' : '◐'}</span>
              {/* <span className="theme-toggle__label">{theme === 'dark' ? 'Light' : 'Dark'}</span> */}
            </button>
            <a className="sign-in-link" href="/login">
              Sign In
            </a>
            <a className="button button--primary button--header" href="/onboarding">
              Start Your Family Story
            </a>
          </div>
        </div>
      </header>

      {children}

      <footer className="site-footer">
        <div className="site-footer__inner">
          <div className="site-footer__brand">
            <div className="site-footer__name">
              <span>Udbhavasutra</span>
              <span className="site-footer__tagline">· Every origin has a story.</span>
            </div>
            <p>Preserving Roots. Connecting Generations. © 2026 Udbhavasutra.</p>
          </div>
          <nav className="footer-nav" aria-label="Footer navigation">
            {navigation.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
            <a href="#contact">Contact</a>
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms</a>
          </nav>
        </div>
      </footer>
    </div>
  )
}

export default MarketingLayout
