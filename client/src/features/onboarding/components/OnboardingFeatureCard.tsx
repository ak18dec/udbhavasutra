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
  accent = false,
}: OnboardingFeatureCardProps) {
  return (
    <div className="flex items-start gap-3 rounded border border-[#E5DCCB] bg-[#EBE4D6] p-4">
      <Icon
        className={`mt-0.5 size-4 shrink-0 ${
          accent ? "text-[#3F6F5C]" : "text-[#6F5016]"
        }`}
        aria-hidden="true"
      />

      <div className="flex flex-col gap-1">
        <h3 className="font-body text-xs font-medium text-[#1C1813]">
          {title}
        </h3>

        <p className="font-body text-xs leading-relaxed text-[#463E33]">
          {description}
        </p>
      </div>
    </div>
  );
}