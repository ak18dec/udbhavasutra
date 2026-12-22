import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "react-router";

import { Button } from "@/components/ui/button";

interface OnboardingFooterProps {
  backTo: string;
  backLabel?: string;
  continueLabel?: string;
  formId?: string;
  onContinue?: () => void;
  isContinueDisabled?: boolean;
}

export function OnboardingFooter({
  backTo,
  backLabel = "Back",
  continueLabel = "Continue",
  formId,
  onContinue,
  isContinueDisabled = false,
}: OnboardingFooterProps) {
  return (
    <footer className="sticky bottom-0 z-20 border-t border-[#E5DCCB] bg-[#F8F4EC]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-5 py-4 sm:px-7">
        <Button
          variant="outline"
          render={<Link to={backTo} />}
          className="h-auto gap-1.5 rounded-sm border-[#E5DCCB] bg-[#EBE4D6] px-4 py-2 font-body text-xs text-[#1C1813] shadow-none hover:border-[#8E6A24] hover:bg-[#EFE8DB]"
        >
          <ArrowLeft className="size-4" />
          {backLabel}
        </Button>

        <span className="hidden font-mono text-[10.5px] text-[#716756] sm:inline">
          Your progress will be saved
        </span>

        <Button
          type={formId ? "submit" : "button"}
          form={formId}
          onClick={formId ? undefined : onContinue}
          disabled={isContinueDisabled}
          className="h-auto gap-2 rounded-sm border border-[#8E6A24] bg-[#8E6A24] px-5 py-2 font-body text-xs font-medium text-[#F7F4ED] shadow-none hover:bg-[#6F5016]"
        >
          {continueLabel}
          <ArrowRight className="size-4" />
        </Button>
      </div>
    </footer>
  );
}