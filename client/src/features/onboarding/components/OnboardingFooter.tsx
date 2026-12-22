
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "react-router";

import { Button } from "@/components/ui/button";

interface OnboardingFooterProps {
  backTo?: string;
  backLabel?: string;
  continueLabel?: string;
  formId?: string;
  onContinue?: () => void;
  isContinueDisabled?: boolean;
  showBack?: boolean;
  statusText?: string;
}

export function OnboardingFooter({
  backTo,
  backLabel = "Back",
  continueLabel = "Continue",
  formId,
  onContinue,
  isContinueDisabled = false,
  showBack = true,
  statusText = "Your progress will be saved",
}: OnboardingFooterProps) {
  return (
    <>
      {showBack && backTo && (
        <Button
          variant="outline"
          render={<Link to={backTo} />}
          className="h-auto gap-1.5 rounded-sm border-[#E5DCCB] bg-[#EBE4D6] px-4 py-2 font-body text-xs text-[#1C1813] shadow-none hover:border-[#8E6A24] hover:bg-[#EFE8DB]"
        >
          <ArrowLeft className="size-4" />
          {backLabel}
        </Button>
      )}

      {statusText && (
        <span className="hidden font-mono text-[10.5px] text-[#716756] sm:inline">
          {statusText}
        </span>
      )}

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
    </>
  );
}
