import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type Tone = "dark" | "cream" | "yellow";

const TONE: Record<Tone, string> = {
  dark: "tone-dark",
  cream: "tone-cream",
  yellow: "tone-yellow",
};

export function Section({
  tone = "dark",
  className,
  children,
}: {
  tone?: Tone;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section className={cn(TONE[tone], className)}>
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">{children}</div>
    </section>
  );
}

/** Big numeral on the left, label and heading on the right. */
export function SectionHeading({
  number,
  eyebrow,
  title,
  children,
}: {
  number: string;
  eyebrow?: string;
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-10">
      <p aria-hidden className="text-6xl font-semibold tracking-tighter text-numeral md:text-8xl">
        {number}
      </p>
      <div>
        {eyebrow && <p className="eyebrow mb-4 text-muted-foreground">{eyebrow}</p>}
        <h2 className="display max-w-2xl text-4xl md:text-5xl">{title}</h2>
        {children}
      </div>
    </div>
  );
}

/** Dark title band for inner pages. */
export function PageIntro({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
}) {
  return (
    <section className="tone-dark">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
        <p className="eyebrow text-highlight">{eyebrow}</p>
        <h1 className="display mt-5 max-w-4xl text-5xl md:text-7xl">{title}</h1>
        {lead && <p className="mt-6 max-w-2xl text-lg text-muted-foreground">{lead}</p>}
      </div>
    </section>
  );
}
