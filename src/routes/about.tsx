import { createFileRoute } from "@tanstack/react-router";
import { User } from "lucide-react";

import { CtaButton } from "@/components/site/CtaButton";
import { PageIntro, Section } from "@/components/site/Section";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () =>
    pageMeta(
      "About — Outleads",
      "Why Outleads exists: predictable pipeline for B2B software and AI founders, without bloated retainers or vanity metrics.",
    ),
  component: About,
});

function About() {
  return (
    <>
      <PageIntro eyebrow="About" title="Honest numbers. Real meetings." />
      <Section tone="cream">
        <div className="grid gap-14 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:gap-20">
          <div>
            <p className="eyebrow text-muted-foreground">Why Outleads exists</p>
            <div className="mt-6 space-y-6 text-xl leading-relaxed text-heading">
              <p>
                B2B software and AI founders need a pipeline they can count on. Too often they get
                a large agency retainer and a report full of opens, clicks and impressions instead.
              </p>
              <p>
                Outleads was built to fix that. We charge a small fee for the outreach system and a
                fixed price for each qualified meeting that actually takes place. Nothing else
                counts.
              </p>
            </div>
          </div>
          <aside className="self-start rounded-md border-t-2 border-highlight bg-card p-7">
            <div className="flex size-24 items-center justify-center rounded-full border-2 border-dashed border-heading/40 text-muted-foreground">
              <User className="size-9" strokeWidth={1.5} />
            </div>
            <p className="mt-6 text-2xl font-bold tracking-tight text-heading">[Founder Name]</p>
            <p className="eyebrow mt-2 text-muted-foreground">Founder, Outleads</p>
            <p className="mt-5 border-t pt-5 text-muted-foreground">
              [Founder bio, line one: background and experience.] [Line two: why they started
              Outleads.] [Line three: what they care about when working with clients.]
            </p>
          </aside>
        </div>
        <div className="mt-16 text-center">
          <CtaButton size="large" />
        </div>
      </Section>
    </>
  );
}
