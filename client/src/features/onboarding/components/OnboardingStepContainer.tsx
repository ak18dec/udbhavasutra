import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface OnboardingStepContainerProps {
  step: number;
  title: ReactNode;
  description?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  footerBorder?: boolean;
}

export function OnboardingStepContainer({
  step,
  title,
  description,
  children,
  footer,
  footerBorder = true,
}: OnboardingStepContainerProps) {
  return (
    <section className="flex flex-col gap-5 rounded-sm border border-[#E5DCCB] bg-[#F8F4EC] p-5 sm:p-6 md:p-7">
      <div className="flex flex-col gap-2">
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

      <footer
        className={cn(
          "flex flex-col-reverse items-start justify-between gap-3 sm:flex-row sm:items-center pt-4",
          footerBorder && "border-t border-[#E5DCCB]",
        )}
      >
        {footer}
      </footer>
    </section>
  );
}