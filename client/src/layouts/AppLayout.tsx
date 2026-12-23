import { Fragment } from 'react'
import type { CSSProperties } from 'react'
import { Outlet, Link, useMatches } from 'react-router'

import AppSidebar from '../components/shared/AppSidebar'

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

type BreadcrumbHandle = {
  breadcrumb: string
}

export function AppLayout() {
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
