import { Link } from "react-router";
import { cn } from "@/lib/utils";

interface AppLogoProps {
  className?: string;
  showName?: boolean;
}

export function AppLogo({
  className,
  showName = true,
}: AppLogoProps) {
  return (
    <Link
      to="/"
      aria-label="Udbhavasutra home"
      className={cn(
        "inline-flex shrink-0 items-center gap-2.5",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="grid size-7 shrink-0 place-items-center rounded-full border border-primary text-primary"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="size-4.75 stroke-current stroke-[1.2]"
        >
          <path d="M12 12V5m0 7 6-4m-6 4-6-4m6 4v7m0-7 6 4m-6-4-6 4" />
          <circle cx="12" cy="4" r="2" />
          <circle cx="5" cy="8" r="2" />
          <circle cx="19" cy="8" r="2" />
          <circle cx="12" cy="20" r="2" />
          <circle cx="5" cy="17" r="2" />
          <circle cx="19" cy="17" r="2" />
          <circle cx="12" cy="12" r="2" />
        </svg>
      </span>

      {showName && (
        <span className="font-display text-display-3 text-foreground">
          Udbhavasutra
        </span>
      )}
    </Link>
  );
}