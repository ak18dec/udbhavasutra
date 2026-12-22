import type { ReactNode } from "react";

interface OnboardingStepContainerProps {
  step: number;
  title: ReactNode;
  description?: ReactNode;
  children: ReactNode;
}

export function OnboardingStepContainer({
  step,
  title,
  description,
  children,
}: OnboardingStepContainerProps) {
  return (
    <section className="flex flex-col gap-6 rounded border border-[#E5DCCB] bg-[#F8F4EC] p-6 sm:p-8 md:p-10">
      <div className="flex flex-col gap-3">
        <span className="font-body text-[10.5px] font-medium uppercase tracking-[2.1px] text-[#6F5016]">
          Step {String(step).padStart(2, "0")} of 08 · Guided Setup
        </span>

        <h1 className="font-display text-3xl leading-tight text-[#1C1813] md:text-[44px]">
          {title}
        </h1>

        {description && (
          <p className="max-w-prose font-body text-sm leading-relaxed text-[#463E33]">
            {description}
          </p>
        )}
      </div>

      {children}
    </section>
  );
}