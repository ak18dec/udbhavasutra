import { Link, useLocation } from "react-router";
import { cn } from "@/lib/utils";

const steps = [
  { label: "Welcome", path: "/onboarding" },
  { label: "About You", path: "/onboarding/personal" },
  { label: "Identity", path: "/onboarding/identity" },
  { label: "Family", path: "/onboarding/family" },
  { label: "Connections", path: "/onboarding/connections" },
  { label: "Preferences", path: "/onboarding/preferences" },
  { label: "Review", path: "/onboarding/review" },
  { label: "Complete", path: "/onboarding/complete" },
];

interface OnboardingProgressProps {
  completedSteps?: number;
}

export function OnboardingProgress({
  completedSteps = 0,
}: OnboardingProgressProps) {
  const location = useLocation();

  const currentIndex = Math.max(
    0,
    steps.findIndex((step) => step.path === location.pathname),
  );

  const progress = Math.round(
    ((currentIndex + 1) / steps.length) * 100,
  );

  return (
    <div className="border-t border-[#E5DCCB] bg-[#EBE4D6]">
      <div className="mx-auto flex max-w-5xl flex-col gap-1.5 px-5 py-2.5 sm:px-7">
        <div className="flex items-center justify-between gap-2">
          {/* Desktop navigation */}
          <nav
            aria-label="Onboarding steps"
            className="hidden items-center gap-1.5 font-mono text-[10.5px] md:flex"
          >
            {steps.map((step, index) => {
              const isCurrent = index === currentIndex;
              const isCompleted = index < completedSteps;

              return (
                <Link
                  key={step.path}
                  to={step.path}
                  aria-current={isCurrent ? "step" : undefined}
                  aria-disabled={!isCompleted && !isCurrent}
                  onClick={(event) => {
                    if (!isCompleted && !isCurrent) {
                      event.preventDefault();
                    }
                  }}
                  className={cn(
                    "whitespace-nowrap rounded border px-2 py-1 transition-colors",
                    isCurrent
                      ? "border-[#8E6A24] bg-[#F8F4EC] text-[#6F5016]"
                      : isCompleted
                        ? "border-[#3F6F5C]/40 bg-[#F8F4EC] text-[#3F6F5C]"
                        : "border-[#E5DCCB] bg-[#F8F4EC] text-[#716756]",
                  )}
                >
                  {index + 1} · {step.label}
                </Link>
              );
            })}
          </nav>

          {/* Mobile navigation */}
          <span className="font-mono text-[10.5px] text-[#6F5016] md:hidden">
            Step {currentIndex + 1} of 8 · {steps[currentIndex].label}
          </span>

          <span className="font-mono text-[10.5px] text-[#463E33]">
            {progress}%
          </span>
        </div>

        {/* Progress bar */}
        <div
          role="progressbar"
          aria-label="Onboarding progress"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
          className="h-1.5 w-full overflow-hidden rounded-full bg-[#E5DCCB]"
        >
          <div
            className="h-full rounded-full bg-[#8E6A24] transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}