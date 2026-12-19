import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";

import { CtaButton } from "@/components/site/CtaButton";
import { Faq } from "@/components/site/Faq";
import { Section } from "@/components/site/Section";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/pricing")({
  head: () =>
    pageMeta(
      "Pricing — Outleads",
      "Simple, performance-based pricing: $500 a month for the outreach system, plus from $200 per qualified meeting held.",
    ),
  component: Pricing,
});

const INCLUDED = [
  "Ideal customer research",
  "Dedicated outreach setup",
  "Daily prospect outreach",
  "Calendar booking management",
  "Replacement guarantee for no-shows",
];

function Pricing() {
  return (
    <>
      <Section tone="cream">
        <div className="mx-auto max-w-2xl rounded-md border-t-2 border-highlight bg-card p-7 text-center md:p-12">
          <p className="eyebrow text-muted-foreground">Pricing</p>
          <h1 className="display mt-4 text-4xl md:text-5xl">Simple, performance-based pricing</h1>
          <div className="mt-10 grid gap-6 border-y py-8 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
            <div>
              <p className="text-5xl font-bold tracking-tighter text-heading">
                $500 <span className="text-2xl font-semibold">/ month</span>
              </p>
              <p className="eyebrow mt-2 text-muted-foreground">Outreach system</p>
            </div>
            <span aria-hidden className="text-4xl font-light text-muted-foreground">
              +
            </span>
            <div>
              <p className="text-5xl font-bold tracking-tighter text-heading">
                <span className="text-2xl font-semibold">from</span> $200
              </p>
              <p className="eyebrow mt-2 text-muted-foreground">Per qualified meeting held</p>
            </div>
          </div>
          <p className="mt-6 italic text-muted-foreground">
            A meeting is a booked call that takes place. It does not mean a closed deal—closing is
            your sales process.
          </p>
          <ul className="mt-8 text-left">
            {INCLUDED.map((item) => (
              <li key={item} className="flex items-center gap-4 border-t py-4 font-medium text-heading">
                <Check className="size-5 shrink-0 text-highlight" strokeWidth={2.5} />
                {item}
              </li>
            ))}
          </ul>
          <CtaButton className="mt-8 w-full sm:w-auto" />
        </div>
      </Section>
      <Section tone="dark">
        <div className="mx-auto max-w-3xl">
          <p className="eyebrow text-numeral">FAQ</p>
          <h2 className="display mb-10 mt-4 text-4xl md:text-5xl">Questions worth asking.</h2>
          <Faq />
        </div>
      </Section>
    </>
  );
}
