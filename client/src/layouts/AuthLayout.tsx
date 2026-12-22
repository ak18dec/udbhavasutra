import { Link, Outlet } from 'react-router'
import { useTheme } from '../app/providers/AppProviders'
import { AppLogo } from '@/components/shared/AppLogo'

export function AuthLayout() {
  const { theme } = useTheme()

  return (
    <div className="min-h-screen bg-background text-foreground" data-theme={theme}>
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-310 items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link
            to="/"
            aria-label="Udbhavasutra home"
            className="flex shrink-0 items-center gap-2.5 font-display text-2xl font-semibold tracking-tight text-foreground"
          >
            <AppLogo 
              className="flex shrink-0 items-center gap-2.5 font-display text-2xl font-semibold tracking-tight text-foreground"
            />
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