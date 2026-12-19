import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Bot,
  CalendarCheck,
  CalendarX,
  Check,
  Clock,
  Filter,
  LayoutGrid,
  Search,
  Send,
} from "lucide-react";

import { CtaButton } from "@/components/site/CtaButton";
import { Faq } from "@/components/site/Faq";
import { HeroDiagram } from "@/components/site/HeroDiagram";
import { Marquee } from "@/components/site/Marquee";
import { Section, SectionHeading } from "@/components/site/Section";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    pageMeta(
      "Outleads — Qualified sales meetings, booked into your calendar",
      "We book meetings with decision-makers for SaaS and AI automation companies in the US and UK. You only pay a fixed price for each meeting that happens.",
    ),
  component: Home,
});

const PROBLEMS = [
  { icon: CalendarX, text: "Your product is great, but your calendar is not full." },
  { icon: Clock, text: "Founders waste hours on cold outreach instead of building." },
  { icon: Filter, text: "Most lead agencies send junk. You only want real conversations." },
];

const STEPS = [
  {
    icon: Search,
    title: "We find the right people",
    text: "Decision-makers who fit your ideal customer.",
  },
  {
    icon: Send,
    title: "We reach out for you",
    text: "Personal, careful outreach under your offer.",
  },
  {
    icon: CalendarCheck,
    title: "Meetings land in your calendar",
    text: "You talk to people who are ready to listen.",
  },
];

const QUALIFIED = [
  "The person is a decision-maker.",
  "They match your ideal customer.",
  "They have the problem you solve.",
  "The meeting actually happens.",
];

const AUDIENCES = [
  {
    icon: LayoutGrid,
    title: "SaaS Companies",
    text: "You sell software to businesses in the US and UK.",
  },
  {
    icon: Bot,
    title: "AI Automation Companies",
    text: "You sell AI automation to businesses in the US and UK.",
  },
];

const FACTS = [
  { value: "$500", label: "Outreach system, monthly" },
  { value: "from $200", label: "Per qualified meeting held" },
  { value: "15 min", label: "Free strategy call", highlight: true },
];

function Home() {
  return (
    <>
      {/* 1. Hero */}
      <section className="tone-dark">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
          <div>
            <p className="eyebrow text-highlight">B2B lead generation · US &amp; UK</p>
            <h1 className="display mt-6 text-5xl sm:text-6xl lg:text-7xl">
              Qualified sales meetings, booked straight into your calendar.
            </h1>
            <p className="mt-7 max-w-xl text-lg text-muted-foreground">
              We book meetings with decision-makers for SaaS and AI automation companies in the US
              and UK. You only pay a fixed price for each meeting that happens.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3">
              <CtaButton />
              <p className="text-base text-muted-foreground">15 minutes. No pressure.</p>
            </div>
          </div>
          <HeroDiagram />
        </div>
        <div className="border-t">
          <dl className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-3 sm:px-6">
            {FACTS.map((f) => (
              <div key={f.label}>
                <dd
                  className={`text-3xl font-semibold tracking-tight ${f.highlight ? "text-highlight" : "text-heading"}`}
                >
                  {f.value}
                </dd>
                <dt className="eyebrow mt-2 text-numeral">{f.label}</dt>
              </div>
            ))}
          </dl>
        </div>
        <Marquee />
      </section>

      {/* 2. The problem */}
      <Section tone="cream">
        <SectionHeading number="01" eyebrow="Sound familiar?" title="The problem" />
        <ul className="mt-14 grid gap-5 md:grid-cols-3">
          {PROBLEMS.map((p) => (
            <li key={p.text} className="rounded-md border-t-2 border-heading bg-card p-7">
              <p.icon className="size-7 text-heading" strokeWidth={1.5} />
              <p className="mt-10 text-xl font-semibold leading-snug tracking-tight text-heading">
                {p.text}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      {/* 3. What we do */}
      <Section tone="dark">
        <SectionHeading number="02" eyebrow="3 steps" title="What we do" />
        <ol className="mt-14 grid gap-5 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={s.title} className="rounded-md border bg-card p-7">
              <div className="flex items-center justify-between">
                <span className="text-5xl font-semibold tracking-tighter text-numeral">
                  {i + 1}
                </span>
                <s.icon className="size-7 text-highlight" strokeWidth={1.5} />
              </div>
              <h3 className="mt-10 text-2xl font-bold tracking-tight text-heading">{s.title}</h3>
              <p className="mt-3 text-muted-foreground">{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* 4. Qualified meeting */}
      <Section tone="cream">
        <div className="grid gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <p aria-hidden className="text-6xl font-semibold tracking-tighter text-numeral md:text-8xl">
              03
            </p>
            <h2 className="display mt-6 text-4xl md:text-5xl">What is a qualified meeting?</h2>
          </div>
          <div className="rounded-md border-t-2 border-highlight bg-card p-7 md:p-9">
            <p className="eyebrow text-heading">A meeting counts when</p>
            <ul className="mt-5">
              {QUALIFIED.map((q) => (
                <li
                  key={q}
                  className="flex items-center gap-4 border-t py-4 text-lg font-medium text-heading"
                >
                  <Check className="size-5 shrink-0 text-highlight" strokeWidth={2.5} />
                  {q}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* 5. Who we work with */}
      <Section tone="dark">
        <SectionHeading
          number="04"
          eyebrow="Who we work with"
          title="Selling software or AI automation to businesses in the US and UK? We fill your calendar."
        />
        <ul className="mt-14 grid gap-5 md:grid-cols-2">
          {AUDIENCES.map((a) => (
            <li key={a.title} className="rounded-md border bg-card p-8">
              <a.icon className="size-8 text-highlight" strokeWidth={1.5} />
              <h3 className="mt-8 text-3xl font-bold tracking-tight text-heading">{a.title}</h3>
              <p className="mt-3 text-muted-foreground">{a.text}</p>
              <div className="mt-7 flex gap-2">
                {["United States", "United Kingdom"].map((m) => (
                  <span key={m} className="eyebrow rounded-sm border px-3 py-1.5 text-numeral">
                    {m}
                  </span>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </Section>

      {/* 6. Pricing teaser */}
      <Section tone="cream">
        <SectionHeading number="05" eyebrow="Pricing" title="Pay for meetings that happen." />
        <div className="mt-14 rounded-md border-t-2 border-heading bg-card p-7 md:p-12">
          <p className="max-w-3xl text-2xl font-semibold leading-snug tracking-tight text-heading md:text-3xl">
            A small monthly fee for the outreach system ($500/mo), plus a fixed price for each
            qualified meeting held (from $200/meeting).
          </p>
          <Link
            to="/pricing"
            className="mt-8 inline-flex items-center gap-2 border-b border-heading pb-1 font-semibold text-heading hover:text-highlight"
          >
            See full pricing details <ArrowRight className="size-4" />
          </Link>
        </div>
      </Section>

      {/* 7. FAQ */}
      <Section tone="dark">
        <div className="mx-auto max-w-3xl">
          <p className="eyebrow text-numeral">FAQ</p>
          <h2 className="display mb-10 mt-4 text-4xl md:text-5xl">Questions worth asking.</h2>
          <Faq />
        </div>
      </Section>

      {/* 8. Final CTA */}
      <Section tone="yellow" className="text-center">
        <h2 className="display mx-auto max-w-4xl text-5xl uppercase sm:text-6xl md:text-7xl">
          Ready for a full calendar?
        </h2>
        <CtaButton size="large" className="mt-10" />
      </Section>
    </>
  );
}
