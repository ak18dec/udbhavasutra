import { createBrowserRouter } from "react-router";

import { MarketingLayout } from "@/layouts/MarketingLayout";
import { AuthLayout } from "@/layouts/AuthLayout";
import { AppLayout } from "@/layouts/AppLayout";

import { LandingPage } from "@/features/landing/pages/LandingPage";
import { LoginPage } from "@/features/auth/pages/LoginPage";
import { ForgotPasswordPage } from "@/features/auth/pages/ForgotPasswordPage";
import { ResetPasswordPage } from "@/features/auth/pages/ResetPasswordPage";

import { OverviewPage } from "@/features/overview/pages/OverviewPage";
import { ProfilePage } from "@/features/profile/pages/ProfilePage";
import { ExplorerPage } from "@/features/explorer/pages/ExplorerPage";
import { DirectoryPage } from "@/features/directory/pages/DirectoryPage";
import { IndividualDetailPage } from "@/features/directory/pages/IndividualDetailPage";
import { ConnectionsPage } from "@/features/connections/pages/ConnectionsPage";
import { HealthPage } from "@/features/health/pages/HealthPage";
import { InsightsPage } from "@/features/insights/pages/InsightsPage";
import { SettingsPage } from "@/features/settings/pages/SettingsPage";
import { OnboardingLayout } from "@/layouts/OnboardingLayout";
import { WelcomePage } from "@/features/onboarding/pages/WelcomePage";
import { PersonalDetailsPage } from "@/features/onboarding/pages/PersonalDetailsPage";
import { FamilyIdentityPage } from "@/features/onboarding/pages/FamilyIdentityPage";
import { ImmediateFamilyPage } from "@/features/onboarding/pages/ImmediateFamilyPage";
import { FamilyConnectionsPage } from "@/features/onboarding/pages/FamilyConnectionsPage";
import { ArchivePreferencesPage } from "@/features/onboarding/pages/ArchivePreferencesPage";
import { ReviewArchivePage } from "@/features/onboarding/pages/ReviewPage";
import { CompletionPage } from "@/features/onboarding/pages/CompletionPage";
import { FamilyTimelinePage } from "@/features/timeline/pages/FamilyTimelinePage";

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
    Component: AuthLayout,
    children: [
      {
        path: "login",
        Component: LoginPage,
      },
      {
        path: "forgot-password",
        Component: ForgotPasswordPage,
      },
      {
        path: "reset-password",
        Component: ResetPasswordPage,
      }
    ],
  },

  // Onboarding
  {
    path: "/onboarding",
    Component: OnboardingLayout,
    children: [
      {
        index: true,
        Component: WelcomePage,
      },
      {
        path: "personal",
        Component: PersonalDetailsPage,
      },
      {
        path: "identity",
        Component: FamilyIdentityPage,
      },
      {
        path: "family",
        Component: ImmediateFamilyPage,
      },
      {
        path: "connections",
        Component: FamilyConnectionsPage,
      },
      {
        path: "preferences",
        Component: ArchivePreferencesPage,
      },
      {
        path: "review",
        Component: ReviewArchivePage,
      },
      {
        path: "complete",
        Component: CompletionPage,
      }
    ]
  },

  // Application pages
  {
    path: '/app',
    Component: AppLayout,
    children: [
      {
        index: true,
        Component: OverviewPage,
        handle: { breadcrumb: 'Overview' },
      },
      {
        path: 'profile',
        Component: ProfilePage,
        handle: { breadcrumb: 'My Profile' },
      },
      {
        path: 'family',
        handle: { breadcrumb: 'Family' },
        children: [
          {
            path: 'explorer',
            Component: ExplorerPage,
            handle: { breadcrumb: 'Family Explorer' },
          },
          {
            path: 'directory',
            Component: DirectoryPage,
            handle: { breadcrumb: 'People Directory' },
          },
          {
            path: 'connections',
            Component: ConnectionsPage,
            handle: { breadcrumb: 'Relationships' },
          },
          {
            path: 'timeline',
            Component: FamilyTimelinePage,
            handle: { breadcrumb: 'Family Timeline' },
          },
          {
            path: 'branches',
            Component: NotFoundPage, //FamilyBranchesPage,
            handle: { breadcrumb: 'Family Branches' },
          },
          {
            path: 'individual/:individualId',
            Component: IndividualDetailPage,
            handle: { breadcrumb: 'Individual Detail' },
          },
        ],
      },
      {
        path: 'intelligence',
        handle: { breadcrumb: 'Intelligence' },
        children: [
          {
            path: 'health',
            Component: HealthPage,
            handle: { breadcrumb: 'Family Health' },
          },
          {
            path: 'insights',
            Component: InsightsPage,
            handle: { breadcrumb: 'Family Insights' },
          },
          {
            path: 'places',
            Component: NotFoundPage, //PlacesPage,
            handle: { breadcrumb: 'Places & Migration' },
          },
          {
            path: 'reports',
            Component: NotFoundPage, //FamilyReportsPage,
            handle: { breadcrumb: 'Family Reports' },
          },
        ],
      },
      {
        path: 'archive',
        handle: { breadcrumb: 'Archive' },
        children: [
          {
            path: 'sources',
            Component: NotFoundPage, //DataSourcesPage,
            handle: { breadcrumb: 'Data Sources' },
          },
          {
            path: 'quality',
            Component: NotFoundPage, //DataQualityPage,
            handle: { breadcrumb: 'Data Quality' },
          },
          {
            path: 'preservation',
            Component: NotFoundPage, //PreservationPage,
            handle: { breadcrumb: 'Preservation' },
          },
        ],
      },
      {
        path: 'administration',
        handle: { breadcrumb: 'Administration' },
        children: [
          {
            path: 'collaborations',
            Component: NotFoundPage, //CollaborationsPage,
            handle: { breadcrumb: 'Collaborations' },
          },
          {
            path: 'settings',
            Component: SettingsPage,
            handle: { breadcrumb: 'Settings' },
          },
        ],
      },
    ],
  },

  // 404 fallback
  {
    path: "*",
    Component: NotFoundPage,
  },
]);
