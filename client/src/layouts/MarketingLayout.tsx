import { Link, Outlet } from 'react-router'
import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../app/providers/AppProviders'

const navigation = [
  { label: 'Our Vision', href: '#vision' },
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'About', href: '#stories' },
]

export function MarketingLayout() {
  const { theme, toggleTheme } = useTheme()

  const isDark = theme === 'dark'

  return (
    <div
      className="min-h-screen bg-background text-foreground"
      data-theme={theme}
    >
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-[1720px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Brand */}
          <Link
            to="/"
            aria-label="Udbhavasutra home"
            className="flex shrink-0 items-center gap-2.5 font-display text-2xl font-semibold tracking-tight text-foreground"
          >
            <span className="flex size-9 items-center justify-center text-primary">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="size-8"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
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

          {/* Desktop Navigation */}
          <nav
            className="hidden items-center gap-8 md:flex"
            aria-label="Main navigation"
          >
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Header Actions */}
          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
              title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
              className="inline-flex size-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {isDark ? (
                <Sun className="size-4" />
              ) : (
                <Moon className="size-4" />
              )}
            </button>

            <Link
              to="/login"
              className="hidden text-sm font-medium text-foreground transition-colors hover:text-primary sm:inline-flex"
            >
              Sign In
            </Link>

            <Link
              to="/onboarding"
              className="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <span className="hidden sm:inline">
                Start Your Family Story
              </span>
              <span className="sm:hidden">Get Started</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Page Content */}
      <main>
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card">
        <div className="mx-auto flex w-full max-w-[1720px] flex-col gap-8 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12">
          {/* Footer Brand */}
          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap items-baseline gap-x-2">
              <span className="font-display text-xl font-semibold text-foreground">
                Udbhavasutra
              </span>
              <span className="font-serif text-sm italic text-muted-foreground">
                · Every origin has a story.
              </span>
            </div>

            <p className="text-xs text-muted-foreground">
              Preserving Roots. Connecting Generations. © 2026 Udbhavasutra.
            </p>
          </div>

          {/* Footer Navigation */}
          <nav
            className="flex flex-wrap items-center gap-x-5 gap-y-3"
            aria-label="Footer navigation"
          >
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </a>
            ))}

            <a
              href="#contact"
              className="text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              Contact
            </a>

            <a
              href="#privacy"
              className="text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              Privacy Policy
            </a>

            <a
              href="#terms"
              className="text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              Terms
            </a>
          </nav>
        </div>
      </footer>
    </div>
  )
}