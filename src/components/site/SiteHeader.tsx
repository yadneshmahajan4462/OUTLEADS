import { Link, useLocation } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import { CtaButton } from "./CtaButton";
import { Logo } from "./Logo";

const NAV = [
  { to: "/how-it-works", label: "How It Works" },
  { to: "/pricing", label: "Pricing" },
  { to: "/about", label: "About" },
] as const;

export function SiteHeader() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const minimal = pathname === "/book";

  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:px-6">
        <Logo />
        {!minimal && (
          <>
            <nav aria-label="Main" className="hidden items-center gap-9 md:flex">
              {NAV.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="eyebrow text-muted-foreground transition-colors hover:text-heading"
                  activeProps={{ className: "text-heading" }}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="flex items-center gap-1.5 sm:gap-3">
              <CtaButton size="compact" />
              <button
                type="button"
                className="inline-flex size-10 shrink-0 items-center justify-center rounded-md text-heading md:hidden"
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                onClick={() => setOpen((v) => !v)}
              >
                {open ? <X className="size-5" /> : <Menu className="size-5" />}
              </button>
            </div>
          </>
        )}
      </div>
      {!minimal && open && (
        <nav aria-label="Mobile" className="border-t bg-background md:hidden">
          <ul className="mx-auto max-w-6xl px-4 py-2 sm:px-6">
            {NAV.map((item) => (
              <li key={item.to} className="border-b last:border-b-0">
                <Link
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className="block py-4 text-lg font-semibold text-heading"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
