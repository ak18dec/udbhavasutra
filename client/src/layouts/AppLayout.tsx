// import { useState } from 'react'
import { Fragment } from 'react'
import type { CSSProperties } from 'react'
import { Outlet, useLocation, Link, useMatches } from 'react-router'
import type { UIMatch } from 'react-router'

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
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'

import { Separator } from '@/components/ui/separator'

import '../styles/app.css'

const routeLabels: Record<string, string> = {
  // Workspace
  '/app': 'Overview',
  '/app/profile': 'My Profile',

  // Family
  '/app/family/explorer': 'Family Explorer',
  '/app/family/directory': 'People Directory',
  '/app/family/connections': 'Relationships',
  '/app/family/timeline': 'Family Timeline',
  '/app/family/branches': 'Family Branches',

  // Intelligence
  '/app/intelligence/health': 'Family Health',
  '/app/intelligence/insights': 'Family Insights',
  '/app/intelligence/places': 'Places & Migration',
  '/app/intelligence/reports': 'Family Reports',

  // Archive
  '/app/archive/sources': 'Data Sources',
  '/app/archive/quality': 'Data Quality',
  '/app/archive/preservation': 'Preservation',

  // Administration
  '/app/administration/collaborations': 'Collaborations',
  '/app/administration/settings': 'Settings',
}

type BreadcrumbHandle = {
  breadcrumb: string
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

  const matches = useMatches()

  const breadcrumbs = matches
                        .filter((match) => {
                          const handle = match.handle as BreadcrumbHandle | undefined
                          return Boolean(handle?.breadcrumb)
                        })
                        .map((match) => ({
                          pathname: match.pathname,
                          label: (match.handle as BreadcrumbHandle).breadcrumb,
                        }))

  return (
    <SidebarProvider
      defaultOpen
      style={
        {
          '--sidebar-width-icon': '3.0rem',
        } as CSSProperties
      }
      className="h-svh min-h-0 overflow-hidden"
    >
      <AppSidebar />

      <SidebarInset className="min-w-0 min-h-0 overflow-hidden">
        <header className="relative top-0 z-40 flex h-14 shrink-0 items-center gap-3 border-b bg-background/95 px-4 backdrop-blur supports-backdrop-filter:bg-background/80">
          <SidebarTrigger className="-ml-1" />

          <Separator orientation="vertical" className="mx-1 h-4 self-center!" />

          <Breadcrumb className="min-w-0 flex-1">
            <BreadcrumbList className="flex-nowrap overflow-hidden">
              {breadcrumbs.map((breadcrumb, index) => {
                const isLast = index === breadcrumbs.length - 1

                return (
                  <Fragment key={breadcrumb.pathname}>
                    {index > 0 && <BreadcrumbSeparator />}

                    <BreadcrumbItem className="min-w-0">
                      {isLast ? (
                        <BreadcrumbPage className="truncate font-medium">
                          {breadcrumb.label}
                        </BreadcrumbPage>
                      ) : (
                        <Link
                          to={breadcrumb.pathname}
                          className="truncate transition-colors hover:text-foreground"
                        >
                          {breadcrumb.label}
                        </Link>
                      )}
                    </BreadcrumbItem>
                  </Fragment>
                )
              })}
            </BreadcrumbList>
          </Breadcrumb>
        </header>

        <main className="min-h-0 min-w-0 flex-1 overflow-y-auto overflow-x-hidden">
          <Outlet />
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
