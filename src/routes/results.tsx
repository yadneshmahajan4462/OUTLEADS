import { createFileRoute } from "@tanstack/react-router";

import { PageIntro, Section } from "@/components/site/Section";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/results")({
  head: () =>
    pageMeta("Results — Outleads", "Case study template for Outleads client results.", {
      noindex: true,
    }),
  component: Results,
});

const FIELDS = [
  { label: "Client type", value: "[e.g. B2B SaaS company, US]" },
  { label: "Goal", value: "[What the client wanted to achieve.]" },
  {
    label: "What we did",
    value: "[Two or three sentences on who we targeted and how we reached out.]",
  },
];

function Results() {
  return (
    <>
      <PageIntro
        eyebrow="Results"
        title="Case study"
        lead="Template page. Replace the placeholders below with a real client story before sharing."
      />
      <Section tone="cream">
        <article className="mx-auto max-w-3xl rounded-md border-t-2 border-heading bg-card p-7 md:p-12">
          <dl>
            {FIELDS.map((f) => (
              <div key={f.label} className="grid gap-2 border-b py-6 md:grid-cols-[12rem_1fr]">
                <dt className="eyebrow pt-1 text-muted-foreground">{f.label}</dt>
                <dd className="text-lg text-heading">{f.value}</dd>
              </div>
            ))}
            <div className="border-b py-8">
              <dt className="eyebrow text-muted-foreground">Result metric</dt>
              <dd className="display mt-3 text-5xl md:text-6xl">[Result]</dd>
            </div>
          </dl>
          <figure className="pt-8">
            <p className="eyebrow text-muted-foreground">Short quote</p>
            <blockquote className="mt-4 text-2xl font-medium leading-snug text-heading">
              “[One or two sentences from the client, in their own words.]”
            </blockquote>
            <figcaption className="mt-4 text-muted-foreground">[Name, role, company]</figcaption>
          </figure>
        </article>
      </Section>
    </>
  );
}
