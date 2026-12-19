import { PageIntro, Section } from "./Section";

export function LegalPage({
  title,
  sections,
}: {
  title: string;
  sections: { heading: string; body: string }[];
}) {
  return (
    <>
      <PageIntro eyebrow="Legal" title={title} lead="Placeholder text. Replace with your final legal copy." />
      <Section tone="cream">
        <div className="mx-auto max-w-3xl space-y-12">
          {sections.map((s, i) => (
            <section key={s.heading}>
              <h2 className="text-2xl font-bold tracking-tight text-heading">
                {i + 1}. {s.heading}
              </h2>
              <p className="mt-4 leading-relaxed">{s.body}</p>
            </section>
          ))}
        </div>
      </Section>
    </>
  );
}
