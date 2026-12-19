import { Link } from "@tanstack/react-router";

import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      to="/"
      aria-label="Outleads home"
      className={cn("text-lg tracking-tight text-heading sm:text-xl", className)}
    >
      <span className="font-medium">Out</span>
      <span className="font-extrabold text-highlight">leads</span>
    </Link>
  );
}
