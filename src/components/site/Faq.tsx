import * as Accordion from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";

const FAQS = [
  {
    q: "What is a qualified meeting?",
    a: "A qualified meeting meets four rules: the person is a decision-maker, they match your ideal customer, they have the problem you solve, and the meeting actually happens.",
  },
  {
    q: "How soon will meetings start?",
    a: "Typically within 2–3 weeks of setup.",
  },
  {
    q: "Do you guarantee closed deals?",
    a: "No. We guarantee qualified meetings held. Closing is handled by your sales team.",
  },
  {
    q: "Which countries do you cover?",
    a: "The United States and the United Kingdom.",
  },
  {
    q: "What if a meeting does not happen?",
    a: "You only pay for meetings that actually take place.",
  },
] as const;

export function Faq() {
  return (
    <Accordion.Root type="single" collapsible className="border-t">
      {FAQS.map((item) => (
        <Accordion.Item key={item.q} value={item.q} className="group border-b">
          <Accordion.Header>
            <Accordion.Trigger className="flex w-full items-center justify-between gap-6 py-6 text-left text-lg font-semibold text-heading transition-colors hover:text-primary md:text-xl">
              {item.q}
              <Plus className="size-5 shrink-0 text-muted-foreground transition-transform duration-200 group-data-[state=open]:rotate-45 group-data-[state=open]:text-highlight" />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
            <p className="max-w-2xl pb-6 text-muted-foreground">{item.a}</p>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
