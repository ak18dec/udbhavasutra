import { Link } from 'react-router'

import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar'

function BrandMark() {
  return (
    <span
      className="flex aspect-square size-8 shrink-0 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="size-6 stroke-current"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 12V5m0 7 6-4m-6 4-6-4m6 4v7m-6-7 6 4m-6-4-6 4" />
        <circle cx="12" cy="4" r="2" />
        <circle cx="5" cy="8" r="2" />
        <circle cx="19" cy="8" r="2" />
        <circle cx="12" cy="20" r="2" />
        <circle cx="5" cy="17" r="2" />
        <circle cx="19" cy="17" r="2" />
        <circle cx="12" cy="12" r="2" />
      </svg>
    </span>
  )
}

export default function AppBrand() {
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <SidebarMenuButton
          size="lg"
          className="h-auto min-h-12 px-2"
          tooltip="Udbhavasutra"
          render={
            <Link
              to="/app"
              aria-label="Udbhavasutra overview"
            />
          }
        >
          <BrandMark />

          <div className="flex min-w-0 flex-col gap-0.5 leading-none">
            <span className="truncate text-sm font-semibold tracking-tight">
              Udbhavasutra
            </span>

            <span className="truncate text-xs text-sidebar-foreground/65">
              Family Lineage &amp; Archive
            </span>
          </div>
        </SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}
