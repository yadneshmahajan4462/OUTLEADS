import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent } from "react";

import { Scheduler } from "@/components/site/Scheduler";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/book")({
  head: () =>
    pageMeta(
      "Book a Free Strategy Call — Outleads",
      "Tell us about your business and pick a time for a free 15-minute strategy call.",
    ),
  component: Book,
});

const FIELDS = [
  { id: "name", label: "Full name", type: "text", autoComplete: "name", placeholder: "Jane Smith" },
  { id: "email", label: "Work email", type: "email", autoComplete: "email", placeholder: "jane@company.com" },
  { id: "company", label: "Company name", type: "text", autoComplete: "organization", placeholder: "Company Inc." },
  { id: "website", label: "Company website", type: "url", autoComplete: "url", placeholder: "https://company.com" },
  { id: "sell", label: "What do you sell?", type: "text", autoComplete: "off", placeholder: "One short sentence" },
] as const;

const MEETING_OPTIONS = ["5 to 10", "10 to 20", "20 plus"];
const inputClass = "h-12 px-4 text-base md:text-base";

function Book() {
  const navigate = useNavigate();
  const [meetings, setMeetings] = useState("");
  const [meetingsError, setMeetingsError] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const stepTwo = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (submitted) stepTwo.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [submitted]);

  // Prototype: nothing is sent or saved. Sending the form only reveals the time picker.
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!meetings) {
      setMeetingsError(true);
      return;
    }
    setSubmitted(true);
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 md:py-24">
      <p className="eyebrow text-highlight">Free strategy call · 15 minutes</p>
      <h1 className="display mt-5 text-5xl md:text-6xl">
        Let's talk about filling your calendar.
      </h1>

      <section aria-labelledby="step-1" className="mt-14">
        <h2 id="step-1" className="eyebrow border-b pb-4 text-numeral">
          Step 1 — About you
        </h2>
        <form onSubmit={handleSubmit} className="mt-8 grid gap-6 sm:grid-cols-2">
          {FIELDS.map((f) => (
            <div key={f.id} className={f.id === "sell" ? "sm:col-span-2" : undefined}>
              <Label htmlFor={f.id} className="text-base text-heading">
                {f.label}
              </Label>
              <Input
                id={f.id}
                name={f.id}
                type={f.type}
                autoComplete={f.autoComplete}
                placeholder={f.placeholder}
                maxLength={200}
                required
                className={`mt-2 ${inputClass}`}
              />
            </div>
          ))}
          <div className="sm:col-span-2">
            <Label htmlFor="meetings" className="text-base text-heading">
              Meetings you want per month
            </Label>
            <Select
              value={meetings}
              onValueChange={(v) => {
                setMeetings(v);
                setMeetingsError(false);
              }}
            >
              <SelectTrigger
                id="meetings"
                aria-invalid={meetingsError}
                className={`mt-2 ${inputClass}`}
              >
                <SelectValue placeholder="Choose a range" />
              </SelectTrigger>
              <SelectContent>
                {MEETING_OPTIONS.map((o) => (
                  <SelectItem key={o} value={o} className="py-2.5 text-base">
                    {o}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {meetingsError && (
              <p role="alert" className="mt-2 text-destructive">
                Please choose how many meetings you want.
              </p>
            )}
          </div>
          <div className="sm:col-span-2">
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center rounded-md bg-primary px-6 py-4 text-sm font-bold uppercase tracking-wide text-primary-foreground transition-[filter] hover:brightness-110 sm:w-auto"
            >
              {submitted ? "Details saved" : "Continue to pick a time"}
            </button>
          </div>
        </form>
      </section>

      {submitted && (
        <section ref={stepTwo} aria-labelledby="step-2" className="mt-16 scroll-mt-24">
          <h2 id="step-2" className="eyebrow border-b pb-4 text-numeral">
            Step 2 — Pick a time
          </h2>
          <div className="mt-8">
            <Scheduler onConfirm={() => navigate({ to: "/thank-you" })} />
          </div>
        </section>
      )}
    </div>
  );
}
