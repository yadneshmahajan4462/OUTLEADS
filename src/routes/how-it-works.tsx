import { createFileRoute } from "@tanstack/react-router";

import { CtaButton } from "@/components/site/CtaButton";
import { PageIntro, Section } from "@/components/site/Section";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/how-it-works")({
  head: () =>
    pageMeta(
      "How It Works — Outleads",
      "Four steps from a strategy call to qualified meetings on your calendar: strategy, setup, outreach, meetings.",
    ),
  component: HowItWorks,
});

const STEPS = [
  {
    title: "Strategy Call",
    text: "We learn about your product, pricing, and ideal customer. Together, we define exact rules for what counts as a qualified meeting.",
  },
  {
    title: "Setup",
    text: "We build targeted prospect lists and set up dedicated outreach infrastructure. Everything is tailored to match your brand and offer.",
  },
  {
    title: "Outreach",
    text: "We contact decision-makers in the US and UK with personalized messages. We handle replies and follow-ups so your inbox stays clean.",
  },
  {
    title: "Meetings",
    text: "Qualified prospects book directly onto your calendar. You simply show up to the call and focus on closing the deal.",
  },
];

function HowItWorks() {
  return (
    <>
      <PageIntro
        eyebrow="How it works"
        title="From first call to a full calendar."
        lead="Four steps. You show up to the meetings. We do everything before them."
      />
      <Section tone="cream">
        <ol className="mx-auto max-w-3xl">
          {STEPS.map((s, i) => (
            <li key={s.title} className="grid grid-cols-[auto_minmax(0,1fr)] gap-6 md:gap-10">
              <div className="flex flex-col items-center">
                <span className="flex size-14 shrink-0 items-center justify-center rounded-full border-2 border-heading text-xl font-bold text-heading md:size-16 md:text-2xl">
                  {i + 1}
                </span>
                {i < STEPS.length - 1 && <span className="w-px flex-1 bg-heading/25" />}
              </div>
              <div className="pb-14 pt-2 md:pb-20">
                <h2 className="display text-3xl md:text-4xl">{s.title}</h2>
                <p className="mt-4 text-lg">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-4 text-center">
          <CtaButton size="large" />
        </div>
      </Section>
    </>
  );
}
