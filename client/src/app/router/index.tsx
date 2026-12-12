import { useEffect } from 'react'
import LandingPage from '../../features/landing/pages/LandingPage'
import LoginPage from '../../features/auth/pages/LoginPage'
import OnboardingPage from '../../features/onboarding/pages/OnboardingPage'
import MarketingLayout from '../../layouts/MarketingLayout'
import AuthLayout from '../../layouts/AuthLayout'

function AppRouter() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  const title = path === '/login'
    ? 'Udbhavasutra · Sign In'
    : path === '/onboarding'
      ? 'Udbhavasutra · Begin Your Archive'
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

  return (
    <MarketingLayout>
      <LandingPage />
    </MarketingLayout>
  )
}

export default AppRouter
