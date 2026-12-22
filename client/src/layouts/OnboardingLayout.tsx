import { Outlet } from "react-router";

import { OnboardingHeader } from "@/features/onboarding/components/OnboardingHeader";
import { OnboardingProgress } from "@/features/onboarding/components/OnboardingProgress";

export function OnboardingLayout() {
  return (
    <div className="flex min-h-dvh flex-col bg-[#F1EBDF] font-body text-[#1C1813] antialiased">
      <OnboardingHeader />

      <OnboardingProgress />

      <main className="min-h-0 flex-1 px-5 py-4 sm:px-7 sm:py-5 lg:py-6">
        <div className="mx-auto flex min-h-full w-full max-w-4xl flex-col">
          <Outlet />
        </div>
      </main>
    </div>
  );
}