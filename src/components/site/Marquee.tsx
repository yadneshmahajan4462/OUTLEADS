import { Pause, Play } from "lucide-react";
import { useState } from "react";

const WORDS = ["Find the right people", "Reach out for you", "Meetings in your calendar"];

export function Marquee() {
  const [paused, setPaused] = useState(false);
  const run = [...WORDS, ...WORDS];

  return (
    <div className="tone-dark relative overflow-hidden border-y">
      <div
        aria-hidden
        className="marquee-track py-5"
        style={{ animationPlayState: paused ? "paused" : "running" }}
      >
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0">
            {run.map((word, i) => (
              <span
                key={i}
                className="flex items-center whitespace-nowrap text-xl font-semibold uppercase tracking-tight text-heading md:text-2xl"
              >
                <span className="px-6">{word}</span>
                <span className="text-highlight">·</span>
              </span>
            ))}
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setPaused((v) => !v)}
        aria-label={paused ? "Play scrolling text" : "Pause scrolling text"}
        className="absolute right-3 top-1/2 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded-md border bg-background text-muted-foreground hover:text-heading"
      >
        {paused ? <Play className="size-3.5" /> : <Pause className="size-3.5" />}
      </button>
    </div>
  );
}
