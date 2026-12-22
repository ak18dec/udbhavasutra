import { ShieldCheck } from "lucide-react";

interface OnboardingNoticeProps {
  children: React.ReactNode;
}

export function OnboardingNotice({
  children,
}: OnboardingNoticeProps) {
  return (
    <div className="flex items-start gap-3 rounded-sm border border-[#3F6F5C]/40 bg-[#EBE4D6] p-4">
      <ShieldCheck
        className="mt-0.5 size-4 shrink-0 text-[#3F6F5C]"
        aria-hidden="true"
      />

      <div className="font-body text-xs leading-relaxed text-[#463E33]">
        {children}
      </div>
    </div>
  );
}