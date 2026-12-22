import type { LucideIcon } from "lucide-react";

interface OnboardingFeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  accent?: boolean;
}

export function OnboardingFeatureCard({
  icon: Icon,
  title,
  description,
}: OnboardingFeatureCardProps) {
  return (
    <div className="flex items-start gap-3 rounded-sm border border-[#E5DCCB] bg-[#EBE4D6] p-4">
      <Icon
        className="mt-0.5 size-4 shrink-0 text-gilt-strong"
        aria-hidden="true"
      />

      <div className="flex flex-col gap-1">
        <h3 className="font-body text-xs font-medium text-[#1C1813]">
          {title}
        </h3>

        <p className="font-body text-xs leading-normal text-[#463E33]">
          {description}
        </p>
      </div>
    </div>
  );
}