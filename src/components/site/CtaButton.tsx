import { Link } from "@tanstack/react-router";

import { cn } from "@/lib/utils";

export const CTA_LABEL = "Book a Free Strategy Call";

/** The one call to action used across the whole site: same label, same look, always goes to /book. */
export function CtaButton({
  size = "default",
  className,
}: {
  size?: "compact" | "default" | "large";
  className?: string;
}) {
  return (
    <Link
      to="/book"
      className={cn(
        "inline-flex items-center justify-center whitespace-nowrap rounded-md bg-primary font-bold uppercase tracking-wide text-primary-foreground transition-[filter,transform] hover:brightness-110 active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        size === "compact" && "px-2.5 py-2.5 text-[11px] sm:px-5 sm:py-3 sm:text-xs",
        size === "default" && "px-6 py-4 text-sm",
        size === "large" && "px-9 py-5 text-sm sm:text-base",
        className,
      )}
    >
      {CTA_LABEL}
    </Link>
  );
}
