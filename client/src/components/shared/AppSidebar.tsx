import { useNavigate } from 'react-router'
import {
  Archive,
  LayoutDashboard,
  Lightbulb,
  Network,
  UsersRound,
} from 'lucide-react'

import AppBrand from './AppBrand'

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
  useSidebar,
} from '@/components/ui/sidebar'

import AppSidebarNavUser from './AppSidebarNavUser'
import AppSidebarNavMain from './AppSidebarNavMain'

const navigationGroups = [
  {
    label: 'Workspace',
    icon: LayoutDashboard,
    items: [
      { title: 'Overview', url: '/app' },
    ],
  },
  {
    label: 'Family',
    icon: Network,
    items: [
      { title: 'Family Explorer', url: '/app/explorer' },
      { title: 'People Directory', url: '/app/directory' },
      { title: 'Relationships', url: '/app/connections' },
      { title: 'Family Timeline', url: '/app/family/timeline' },
      { title: 'Family Branches', url: '/app/family/branches' },
    ],
  },
  {
    label: 'Intelligence',
    icon: Lightbulb,
    items: [
      { title: 'Family Health', url: '/app/health' },
      { title: 'Family Insights', url: '/app/insights' },
      { title: 'Places & Migration', url: '/app/places' },
      { title: 'Family Reports', url: '/app/reports' },
    ],
  },
  {
    label: 'Archive',
    icon: Archive,
    items: [
      { title: 'Data Sources', url: '/app/data/sources' },
      { title: 'Data Quality', url: '/app/data/quality' },
      { title: 'Preservation', url: '/app/archive' },
    ],
  },
  {
    label: 'Administration',
    icon: UsersRound,
    items: [
      { title: 'Collaborations', url: '/app/family/invitations' },
    ],
  },
]

export default function AppSidebar() {
  const { isMobile, setOpenMobile } = useSidebar()
  const navigate = useNavigate()

  const handleNavigation = () => {
    if (isMobile) {
      setOpenMobile(false)
    }
  }

  const handleSignOut = () => {
    // TODO: Replace with your authentication service logout.
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')
    sessionStorage.clear()

    navigate('/login', { replace: true })
  }

  return (
    <Sidebar collapsible="icon" variant="inset">
      <SidebarHeader className="h-16 justify-center">
        <AppBrand />
      </SidebarHeader>

      <SidebarContent className="gap-0 pt-4">
        {navigationGroups.map((group) => (
          <AppSidebarNavMain
            key={group.label}
            label={group.label}
            icon={group.icon}
            items={group.items}
            onNavigate={handleNavigation}
          />
        ))}
      </SidebarContent>

      <SidebarFooter className="p-3">
        <AppSidebarNavUser
            user={{
            name: 'Vikram Deshmukh',
            role: 'Archive Custodian',
            }}
            onSignOut={handleSignOut}
        />
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  )
}
