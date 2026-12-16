export type NavigationItem = {
  id: string
  label: string
  href: string
}

export const appNavigation: NavigationItem[] = [
  { id: 'overview', label: 'Overview', href: '/app' },
  { id: 'profile', label: 'My Profile', href: '/app/profile' },
  { id: 'explorer', label: 'Explorer', href: '/app/explorer' },
  { id: 'directory', label: 'Directory', href: '/app/directory' },
  { id: 'connections', label: 'Connections', href: '/app/connections' },
  { id: 'health', label: 'Health', href: '/app/health' },
  { id: 'insights', label: 'Insights', href: '/app/insights' },
  { id: 'settings', label: 'Settings', href: '/app/settings' },
]
