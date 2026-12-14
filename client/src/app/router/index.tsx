import { createBrowserRouter } from "react-router";

import { MarketingLayout } from "@/layouts/MarketingLayout";
import { AuthLayout } from "@/layouts/AuthLayout";
import { AppLayout } from "@/layouts/AppLayout";

import { LandingPage } from "@/features/landing/pages/LandingPage";
import { LoginPage } from "@/features/auth/pages/LoginPage";
import { OnboardingPage } from "@/features/onboarding/pages/OnboardingPage";

import { OverviewPage } from "@/features/overview/pages/OverviewPage";
import { ProfilePage } from "@/features/profile/pages/ProfilePage";
import { ExplorerPage } from "@/features/explorer/pages/ExplorerPage";
import { DirectoryPage } from "@/features/directory/pages/DirectoryPage";
import { IndividualDetailPage } from "@/features/directory/pages/IndividualDetailPage";
import { ConnectionsPage } from "@/features/connections/pages/ConnectionsPage";
import { HealthPage } from "@/features/health/pages/HealthPage";
import { InsightsPage } from "@/features/insights/pages/InsightsPage";
import { SettingsPage } from "@/features/settings/pages/SettingsPage";

// Temporary 404 page
function NotFoundPage() {
  return (
    <main className="flex min-h-screen items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-semibold">404</h1>
        <p className="mt-2">The page you're looking for doesn't exist.</p>
      </div>
    </main>
  );
}

export const router = createBrowserRouter([
  // Public marketing pages
  {
    Component: MarketingLayout,
    children: [
      {
        path: "/",
        Component: LandingPage,
      },
    ],
  },

  // Authentication pages
  {
    path: "/login",
    Component: AuthLayout,
    children: [
      {
        index: true,
        Component: LoginPage,
      },
    ],
  },

  // Onboarding
  {
    path: "/onboarding",
    Component: OnboardingPage,
  },

  // Application pages
  {
    path: "/app",
    Component: AppLayout,
    children: [
      {
        index: true,
        Component: OverviewPage,
      },
      {
        path: "profile",
        Component: ProfilePage,
      },
      {
        path: "explorer",
        Component: ExplorerPage,
      },
      {
        path: "directory",
        Component: DirectoryPage,
      },
      {
        path: "individual/:individualId",
        Component: IndividualDetailPage,
      },
      {
        path: "connections",
        Component: ConnectionsPage,
      },
      {
        path: "health",
        Component: HealthPage,
      },
      {
        path: "insights",
        Component: InsightsPage,
      },
      {
        path: "settings",
        Component: SettingsPage,
      },
    ],
  },

  // 404 fallback
  {
    path: "*",
    Component: NotFoundPage,
  },
]);
