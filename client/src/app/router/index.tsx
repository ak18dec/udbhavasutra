import { useEffect } from 'react'
import LandingPage from '../../features/landing/pages/LandingPage'
import LoginPage from '../../features/auth/pages/LoginPage'
import OnboardingPage from '../../features/onboarding/pages/OnboardingPage'
import MarketingLayout from '../../layouts/MarketingLayout'
import AuthLayout from '../../layouts/AuthLayout'
import OverviewPage from '../../features/overview/pages/OverviewPage'
import ProfilePage from '../../features/profile/pages/ProfilePage'
import ExplorerPage from '../../features/explorer/pages/ExplorerPage'
import DirectoryPage from '../../features/directory/pages/DirectoryPage'
import ConnectionsPage from '../../features/connections/pages/ConnectionsPage'
import HealthPage from '../../features/health/pages/HealthPage'
import InsightsPage from '../../features/insights/pages/InsightsPage'
import SettingsPage from '../../features/settings/pages/SettingsPage'
import IndividualDetailPage from '../../features/directory/pages/IndividualDetailPage'

function AppRouter() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  const title = path === '/login'
    ? 'Udbhavasutra · Sign In'
    : path === '/onboarding'
      ? 'Udbhavasutra · Begin Your Archive'
      : path.startsWith('/individual/')
        ? 'Udbhavasutra · Individual Detail'
        : path.startsWith('/app') || ['/profile','/explorer','/directory','/connections','/health','/insights','/settings'].includes(path)
        ? 'Udbhavasutra · Family Archive'
        : 'Udbhavasutra · Every Origin Has a Story'

  useEffect(() => {
    document.title = title
  }, [title])

  if (path === '/login') {
    return (
      <AuthLayout>
        <LoginPage />
      </AuthLayout>
    )
  }

  if (path === '/onboarding') {
    return <OnboardingPage />
  }

  if (path === '/app' || path === '/') {
    if (path === '/') return <MarketingLayout><LandingPage /></MarketingLayout>
    return <OverviewPage />
  }
  if (path === '/profile') return <ProfilePage />
  if (path === '/explorer') return <ExplorerPage />
  if (path === '/directory') return <DirectoryPage />
  if (path.startsWith('/individual/')) return <IndividualDetailPage />
  if (path === '/connections') return <ConnectionsPage />
  if (path === '/health') return <HealthPage />
  if (path === '/insights') return <InsightsPage />
  if (path === '/settings') return <SettingsPage />

  return (
    <MarketingLayout>
      <LandingPage />
    </MarketingLayout>
  )
}

export default AppRouter
