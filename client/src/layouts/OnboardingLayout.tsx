import { Outlet } from "react-router";

import { OnboardingHeader } from "@/features/onboarding/components/OnboardingHeader";
import { OnboardingProgress } from "@/features/onboarding/components/OnboardingProgress";

export function OnboardingLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F1EBDF] font-body text-[#1C1813] antialiased">
      <OnboardingHeader />

      <OnboardingProgress />

      <main className="flex-1 px-5 py-8 sm:px-7 sm:py-12">
        <div className="mx-auto w-full max-w-4xl">
          <Outlet />
        </div>
      </main>
    </div>
  );
}