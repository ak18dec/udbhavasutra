import { Link, Outlet } from 'react-router'
import { useTheme } from '../app/providers/AppProviders'

export function AuthLayout() {
  const { theme } = useTheme()

  return (
    <div className="min-h-screen bg-background text-foreground" data-theme={theme}>
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-[1720px] items-center justify-between px-5 sm:px-8 lg:px-12">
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
        </div>
      </header>

      {/* Page Content */}
      <main className="flex flex-1 items-center bg-[#F1EBDF] px-7 py-12 text-[#1C1813] max-sm:px-4 max-sm:py-8 mt-4">
        <Outlet />
      </main>

    </div>
  )
}