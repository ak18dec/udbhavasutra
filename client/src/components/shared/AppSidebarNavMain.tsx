import { Link, useLocation } from 'react-router'
import { ChevronRight, type LucideIcon } from 'lucide-react'

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible'

import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar'

type NavItem = {
  title: string
  url: string
}

type AppSidebarNavMainProps = {
  label: string
  icon: LucideIcon
  items: NavItem[]
  onNavigate?: () => void
}

function isActiveRoute(pathname: string, url: string) {
  if (url === '/app') {
    return pathname === '/app' || pathname === '/app/'
  }

  return pathname === url || pathname.startsWith(`${url}/`)
}

export default function AppSidebarNavMain({
  label,
  icon: Icon,
  items,
  onNavigate,
}: AppSidebarNavMainProps) {
  const { pathname } = useLocation()

  const hasActiveItem = items.some((item) =>
    isActiveRoute(pathname, item.url)
  )

  return (
    <Collapsible
      defaultOpen={hasActiveItem}
      className="group/collapsible"
    >
      <SidebarGroup className="py-1.5">
        <SidebarMenu>
          <SidebarMenuItem>
            <CollapsibleTrigger
              render={
                <SidebarMenuButton
                  tooltip={label}
                  className="w-full"
                />
              }
            >
              <Icon className="size-4 shrink-0" aria-hidden="true" />

              <span>{label}</span>

              <ChevronRight
                aria-hidden="true"
                className="
                  ml-auto size-3.5 shrink-0
                  transition-transform duration-200 ease-in-out
                  group-data-open/collapsible:rotate-90
                  group-data-[collapsible=icon]:hidden
                "
              />
            </CollapsibleTrigger>

            <CollapsibleContent>
              <SidebarGroupContent className="pt-1">
                <SidebarMenu className="mx-3.5 flex min-w-0 translate-x-px flex-col gap-1 border-l border-sidebar-border px-2.5 py-0.5 group-data-[collapsible=icon]:hidden">
                  {items.map((item) => {
                    const active = isActiveRoute(pathname, item.url)

                    return (
                      <SidebarMenuItem key={item.url}>
                        <SidebarMenuButton
                          render={
                            <Link
                              to={item.url}
                              onClick={onNavigate}
                              aria-current={active ? 'page' : undefined}
                            />
                          }
                          isActive={active}
                          tooltip={item.title}
                        >
                          <span>{item.title}</span>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    )
                  })}
                </SidebarMenu>
              </SidebarGroupContent>
            </CollapsibleContent>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarGroup>
    </Collapsible>
  )
}
