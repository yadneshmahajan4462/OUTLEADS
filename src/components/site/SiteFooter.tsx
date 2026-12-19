import { Link } from "@tanstack/react-router";

import { Logo } from "./Logo";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/how-it-works", label: "How It Works" },
  { to: "/pricing", label: "Pricing" },
  { to: "/about", label: "About" },
  { to: "/privacy", label: "Privacy Policy" },
  { to: "/terms", label: "Terms" },
] as const;

export function SiteFooter() {
  return (
    <footer className="tone-dark border-t">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo className="text-2xl sm:text-2xl" />
            <p className="mt-4 max-w-xs text-muted-foreground">
              Qualified sales meetings for SaaS and AI automation companies.
            </p>
          </div>
          <div>
            <p className="eyebrow text-muted-foreground">Pages</p>
            <ul className="mt-5 space-y-3">
              {LINKS.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="transition-colors hover:text-heading">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow text-muted-foreground">Contact</p>
            <a
              href="mailto:hello@outleads.com"
              className="mt-5 inline-block border-b border-highlight pb-0.5 text-heading"
            >
              hello@outleads.com
            </a>
          </div>
        </div>
        <p className="mt-16 border-t pt-6 text-sm text-muted-foreground">
          © 2026 Outleads. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
