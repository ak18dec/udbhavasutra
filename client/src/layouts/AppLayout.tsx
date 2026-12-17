// import { useState } from 'react'
import type { CSSProperties } from 'react'
import { Outlet, useLocation } from 'react-router'

// import { useTheme } from '../app/providers/AppProviders'

import AppSidebar from '../components/shared/AppSidebar'
// import AppTopbarActions from '../components/shared/AppTopbarActions'
// import GlobalSearch from '../components/shared/GlobalSearch'

import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from '@/components/ui/sidebar'

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
} from '@/components/ui/breadcrumb'

import { Separator } from '@/components/ui/separator'

import '../styles/app.css'

const routeLabels: Record<string, string> = {
  '/app': 'Overview',
  '/app/profile': 'My Profile',
  '/app/explorer': 'Family Explorer',
  '/app/directory': 'People Directory',
  '/app/connections': 'Relationships',
  '/app/health': 'Family Health',
  '/app/insights': 'Family Insights',
  '/app/settings': 'Settings',
  '/app/family/timeline': 'Family Timeline',
  '/app/family/branches': 'Family Branches',
  '/app/family/invitations': 'Collaborations',
  '/app/places': 'Places & Migration',
  '/app/reports': 'Family Reports',
  '/app/data/sources': 'Data Sources',
  '/app/data/quality': 'Data Quality',
  '/app/archive': 'Archive Preservation',
  '/app/privacy/consent': 'Consent & Privacy',
}

function getPageTitle(pathname: string) {
  if (routeLabels[pathname]) {
    return routeLabels[pathname]
  }

  const matchedRoute = Object.keys(routeLabels)
    .filter((route) => route !== '/app')
    .sort((a, b) => b.length - a.length)
    .find(
      (route) =>
        pathname === route || pathname.startsWith(`${route}/`)
    )

  return matchedRoute
    ? routeLabels[matchedRoute]
    : 'Family Archive'
}

export function AppLayout() {
  // const { theme, toggleTheme } = useTheme()
  const { pathname } = useLocation()

  // const [searchOpen, setSearchOpen] = useState(false)

  const pageTitle = getPageTitle(pathname)

  return (
    <SidebarProvider
      defaultOpen
      style={
        {
          '--sidebar-width-icon': '3.0rem',
        } as CSSProperties
      }
    >
      <AppSidebar />

      <SidebarInset className="min-w-0">
        <header className="sticky top-0 z-40 flex h-14 shrink-0 items-center gap-3 border-b bg-background/95 px-4 backdrop-blur supports-backdrop-filter:bg-background/80">
          <SidebarTrigger className="-ml-1" />

          <Separator
            orientation="vertical"
            className="mr-1 h-5"
          />

          <Breadcrumb className="min-w-0 flex-1">
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbPage className="truncate font-medium">
                  {pageTitle}
                </BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          {/* <AppTopbarActions
            theme={theme}
            onToggleTheme={toggleTheme}
            onOpenSearch={() => setSearchOpen(true)}
          /> */}
        </header>

        <div className="flex min-h-0 flex-1 flex-col">
          <div className="w-full flex-1">
            <Outlet />
          </div>
        </div>

        {/* <GlobalSearch
          open={searchOpen}
          onClose={() => setSearchOpen(false)}
        /> */}
      </SidebarInset>
    </SidebarProvider>
  )
}
