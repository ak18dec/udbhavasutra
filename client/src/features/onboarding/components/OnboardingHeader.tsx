import { Link } from "react-router";
import { CloudCheck, GitBranch } from "lucide-react";

export function OnboardingHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-[#E5DCCB] bg-[#F1EBDF]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-3 sm:px-7">
        {/* Branding */}
        <div className="flex min-w-0 items-center gap-3">
          <Link
            to="/"
            className="flex shrink-0 items-center gap-2.5"
          >
            <span className="flex size-8 items-center justify-center rounded-full border border-[#8E6A24] bg-[#F8F4EC] text-[#6F5016]">
              <GitBranch className="size-4" />
            </span>

            <span className="font-display text-2xl text-[#1C1813]">
              Udbhavasutra
            </span>
          </Link>

          <span className="hidden border-l border-[#E5DCCB] pl-3 font-body text-xs italic text-[#463E33] md:inline">
            Every origin has a story.
          </span>
        </div>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-4">
          <span className="hidden items-center gap-1.5 font-mono text-[10.5px] text-[#3F6F5C] sm:inline-flex">
            <CloudCheck className="size-4" />
            Progress saved
          </span>

          <Link
            to="/"
            className="font-body text-xs font-medium text-[#463E33] transition-colors hover:text-[#1C1813]"
          >
            Save &amp; Exit
          </Link>
        </div>
      </div>
    </header>
  );
}