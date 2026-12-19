import { createFileRoute } from "@tanstack/react-router";

import { PageIntro, Section } from "@/components/site/Section";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/thank-you")({
  head: () =>
    pageMeta("You're booked — Outleads", "Your strategy call is booked. Here is what happens next.", {
      noindex: true,
    }),
  component: ThankYou,
});

const NEXT = [
  {
    title: "Check your inbox",
    text: "You will receive a confirmation email with your Google Meet calendar invite right away.",
  },
  {
    title: "We review your business",
    text: "Before we meet, we look at your website and target market so we don't waste a minute.",
  },
  {
    title: "We share the plan",
    text: "On our 15-minute call, we walk through how we can fill your calendar.",
  },
];

function ThankYou() {
  return (
    <>
      <PageIntro eyebrow="Confirmed" title="You're booked. Here is what happens next." />
      <Section tone="cream">
        <ol className="grid gap-5 md:grid-cols-3">
          {NEXT.map((n, i) => (
            <li key={n.title} className="rounded-md border-t-2 border-heading bg-card p-7">
              <span className="text-5xl font-semibold tracking-tighter text-numeral">{i + 1}</span>
              <h2 className="mt-8 text-2xl font-bold tracking-tight text-heading">{n.title}</h2>
              <p className="mt-3">{n.text}</p>
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}
